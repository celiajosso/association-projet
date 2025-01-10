import { Component, Input } from '@angular/core'
import { TokenStorageService } from '../services/token-storage.service'
import { ActivatedRoute, Router, RouterLink } from '@angular/router'
import { ApiHelperService } from '../services/api-helper.service'
import { NgIcon, provideIcons } from '@ng-icons/core'
import { heroPencilSquare, heroTrash } from '@ng-icons/heroicons/outline'
import { Message, SonnerService } from '../services/sonner.service'
import { ApiCustom } from '../services/api-custom'

export class Association {
  constructor(
    public id: number,
    public name: string,
  ) {}
}

@Component({
  selector: 'app-associations-list',
  imports: [RouterLink, NgIcon],
  providers: [
    provideIcons({
      heroPencilSquare,
      heroTrash,
    }),
  ],
  templateUrl: './associations-list.component.html',
  styleUrl: './associations-list.component.css',
})
export class AssociationsListComponent {
  dataSource: Association[] = []
  adminAssociations: Set<number> = new Set()
  displayedColumns: String[] = ['Name']
  currentRole: String = ''
  showModifAsso: boolean = false
  idAssoToModify: number = 0
  assoName: String = ''
  @Input() name = ''
  setName(e: Event) {
    this.name = (e.target! as HTMLInputElement).value
  }

  constructor(
    private router: Router,
    private service: TokenStorageService,
    private api: ApiHelperService,
    private apiCustom: ApiCustom,
    private route: ActivatedRoute,
  ) {
    if (this.isLogged) {
      const userId = this.service.getUser()?.id!

      this.api
        .get({ endpoint: '/roles' })
        .then((response: any[]) => {
          const userRoles = response.filter(role => role.user.id === userId)
          const isAdmin = userRoles.some(role => role.name === 'administrator')
          this.displayedColumns = isAdmin ? ['Name', '', ''] : ['Name']
        })
        .catch(error => {
          SonnerService.pushMessage(new Message(error, 'error'))
        })
    }
  }

  get isLogged(): boolean {
    return this.service.isLogged()
  }

  setUsername(e: Event) {
    this.name = (e.target! as HTMLInputElement).value
  }

  ngOnInit() {
    const userId = this.service.getUser()?.id!

    this.api
      .get({ endpoint: '/roles' })
      .then((response: any[]) => {
        const userRoles = response.filter(role => role.user.id === userId)
        this.adminAssociations = new Set(
          userRoles
            .filter(role => role.name === 'administrator')
            .map(role => role.id),
        )
      })
      .catch(error => {
        console.error('Error fetching roles:', error)
      })

    this.api
      .get({ endpoint: '/associations' })
      .then(associations => {
        this.dataSource = associations
      })
      .catch(error => {
        console.error('Error fetching associations:', error)
      })
  }

  isAdminOfAssociation(associationId: number): boolean {
    return this.adminAssociations.has(associationId)
  }

  confirmModifyAsso() {
    this.api
      .get({
        endpoint: '/associations',
      })
      .then(async response => {
        const asso = response.find(
          (asso: any) => asso.id === this.idAssoToModify,
        )
        if (!asso) {
          SonnerService.pushMessage(new Message('Role not found', 'error'))
          return
        }

        this.api
          .put({
            endpoint: `/associations/${this.idAssoToModify}`,
            data: { name: this.name },
            headers: { Authorization: `Bearer ${this.service.getToken()}` },
          })
          .then(async () => {
            SonnerService.pushMessage(
              new Message('Association name changed', 'success'),
            )
            this.showModifAsso = false
          })
          .catch(error => {
            SonnerService.pushMessage(new Message(error.message, 'error'))
          })
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error.message, 'error'))
      })
  }

  modifyAsso(id: number) {
    const asso = this.dataSource.find(a => a.id === id)
    if (asso) {
      this.assoName = asso.name
    }
    this.showModifAsso = true
    this.idAssoToModify = id
  }

  cancelModifyAsso() {
    this.showModifAsso = false
  }

  deleteAsso(id: number) {
    // Supprimer l'association -> ça marche pas pour l'instant :(
    this.api
      .delete({
        endpoint: `/associations/${id}`,
        headers: { Authorization: `Bearer ${this.service.getToken()}` },
      })
      .then(() => {
        SonnerService.pushMessage(new Message('Association Deleted', 'success'))
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error.message, 'error'))
      })
  }

  redirectToAssociation(userId: number): void {
    this.router.navigate([`/associations/${userId}`])
  }
}
