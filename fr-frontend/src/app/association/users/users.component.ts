import { Component, Input } from '@angular/core'
import { TokenStorageService } from '../../services/token-storage.service'
import { ApiHelperService } from '../../services/api-helper.service'
import { ActivatedRoute, Router } from '@angular/router'
import { Role } from '../../../utils/types'
import { Message, SonnerService } from '../../services/sonner.service'
import { AddUserComponent } from '../add-user/add-user.component'
import { NgIcon, provideIcons } from '@ng-icons/core'
import { heroPencilSquare, heroTrash } from '@ng-icons/heroicons/outline'
import { ApiCustom } from '../../services/api-custom'
import { DialogService } from '../../services/dialog.service'

@Component({
  selector: 'app-users',
  imports: [AddUserComponent, NgIcon],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
  providers: [
    provideIcons({
      heroPencilSquare,
      heroTrash,
    }),
  ],
})
export class UsersComponent {
  @Input() members: Role[] = []
  @Input() id: string | undefined
  @Input() role = ''

  currentRole: String = ''
  username: String = ''
  displayedColumns: String[] = ['Username', 'Role']

  constructor(
    private router: Router,
    private api: ApiHelperService,
    private service: TokenStorageService,
    private route: ActivatedRoute,
    private apiCustom: ApiCustom,
  ) {
    if (this.isLogged) {
      let userId = this.service.getUser()?.id!
      let assoId = this.route.parent!.snapshot.params['id']
      this.api
        .get({
          endpoint: `/users/${userId}`,
        })
        .then(user => {
          this.username = user.username
          this.displayedColumns =
            this.currentRole === 'administrator'
              ? ['Username', 'Role', '', '']
              : ['Username', 'Role']
        })
        .catch(error => {
          SonnerService.pushMessage(new Message(error, 'error'))
        })
      apiCustom.getRoleLoggedUser(userId, assoId).then(roleName => {
        this.currentRole = roleName
      })
    }
  }

  get isLogged(): boolean {
    return this.service.isLogged()
  }

  ngOnInit() {
    let id = this.route.parent!.snapshot.params['id']
    this.id = id
    this.api
      .get({ endpoint: `/associations/${id}/members` })
      .then(members => {
        this.members = members
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error, 'error'))
      })
  }

  newRole(value: Role) {
    // possible que si le user courant est admin sur l'asso
    this.members.push(value as Role)
  }

  redirectToUser(userId: number): void {
    this.router.navigate([`/users/${userId}`])
  }

  modifyRole(role: Role) {
    const assoId = this.route.parent!.snapshot.params['id']

    DialogService.requestDialog({
      title: 'Modification',
      description: '',
      values: {
        name: { type: 'text', label: 'Role', value: role.name },
      },
    }).then(result => {
      if (!result.cancelled) {
        role.name = result.values['name']

        this.api
          .put({
            endpoint: `/roles/${role.user.id}/${assoId}`,
            data: { name: result.values['name'] },
            headers: { Authorization: `Bearer ${this.service.getToken()}` },
          })
          .then(async () => {
            SonnerService.pushMessage(
              new Message('User role changed', 'success'),
            )
          })
          .catch(error => {
            SonnerService.pushMessage(new Message(error.message, 'error'))
          })
      }
    })
  }

  deleteRole(id: number) {
    this.api
      .get({
        endpoint: '/roles',
      })
      .then(async response => {
        const idUser = response.find((role: any) => role.id === id).user.id

        const assoId = this.route.parent!.snapshot.params['id']

        this.api
          .delete({
            endpoint: `/roles/${idUser}/${assoId}`,
            headers: { Authorization: `Bearer ${this.service.getToken()}` },
          })
          .then(async response => {
            SonnerService.pushMessage(new Message('User Deleted', 'success'))

            const index = this.members.findIndex((v: any) => v.id === id)
            if (index !== -1) {
              this.members.splice(index, 1)
            }
          })
          .catch(error => {
            SonnerService.pushMessage(new Message(error.message, 'error'))
          })
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error.message, 'error'))
      })
  }
}
