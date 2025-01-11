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

  showModifRole: boolean = false
  idUserRoleToModify: number = 0
  nameUserRoleToModify: String = ''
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

  setRole(e: Event) {
    this.role = (e.target! as HTMLInputElement).value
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

  deleteMember(id: number) {
    // possible que si le user courant est admin sur l'asso
    this.api
      .delete({
        endpoint: `/members/${id}`,
        headers: { Authorization: `Bearer ${this.service.getToken()}` },
      })
      .then(async response => {
        SonnerService.pushMessage(new Message('Member Deleted', 'success'))
        let i = this.members.findIndex(v => v.id == id)
        this.members.splice(i, 1)
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error.message, 'error'))
      })
  }

  newRole(value: Role) {
    // possible que si le user courant est admin sur l'asso
    this.members.push(value as Role)
  }

  redirectToUser(userId: number): void {
    this.router.navigate([`/users/${userId}`])
  }

  confirmModifyRole() {
    this.api
      .get({
        endpoint: '/roles',
      })
      .then(async response => {
        const role = response.find(
          (role: any) => role.id === this.idUserRoleToModify,
        )
        if (!role) {
          SonnerService.pushMessage(new Message('Role not found', 'error'))
          return
        }
        const idUser = role.user.id
        const assoId = this.route.parent!.snapshot.params['id']

        this.api
          .put({
            endpoint: `/roles/${idUser}/${assoId}`,
            data: { name: this.role },
            headers: { Authorization: `Bearer ${this.service.getToken()}` },
          })
          .then(async () => {
            SonnerService.pushMessage(
              new Message('User role changed', 'success'),
            )
            this.showModifRole = false
          })
          .catch(error => {
            SonnerService.pushMessage(new Message(error.message, 'error'))
          })
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error.message, 'error'))
      })
  }

  modifyRole(id: number) {
    this.showModifRole = true
    this.idUserRoleToModify = id

    this.api
      .get({ endpoint: `/roles/` })
      .then(roles => {
        const roleToModify = roles.find((role: any) => role.id === id)
        const userToModify = roleToModify.user.id

        this.api
          .get({ endpoint: `/users/${userToModify}` })
          .then(user => {
            this.nameUserRoleToModify = user.username
          })
          .catch(error => {
            console.error('Error fetching user:', error)
          })
      })
      .catch(error => {
        console.error('Error fetching users:', error)
      })
  }

  cancelModifyRole() {
    this.showModifRole = false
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
