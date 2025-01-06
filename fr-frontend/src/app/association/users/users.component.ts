import {Component, Input} from '@angular/core';
import {TokenStorageService} from '../../services/token-storage.service';
import {ApiHelperService} from '../../services/api-helper.service';
import {ActivatedRoute, Router} from '@angular/router';
import {Role} from '../../../utils/types';
import {Message, SonnerService} from '../../services/sonner.service';
import {AddUserComponent} from '../add-user/add-user.component';

@Component({
  selector: 'app-users',
  imports: [AddUserComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  @Input() members: Role[] = []
  @Input() id: string | undefined
  displayedColumns = ['Username', 'Role'];

  @Input() role = ""

  constructor(
    private router: Router,
    private api: ApiHelperService,
    private service: TokenStorageService,
    private route: ActivatedRoute,
  ) {
  }

  setRole(e: Event) {
    this.role = (e.target! as HTMLInputElement).value
  }

  ngOnInit() {
    let id = this.route.parent!.snapshot.params["id"]
    this.id = id
    this.api.get({endpoint: `/associations/${id}/members`}).then(members => {
      this.members = members
    }).catch(error => {
      SonnerService.pushMessage(new Message(error, 'error'));
    })
  }

  deleteMember(id: number) {
    // possible que si le user courant est admin sur l'asso
    this.api.delete({
      endpoint: `/members/${id}`,
      headers: {"Authorization": `Bearer ${this.service.getToken()}`}
    }).then(async response => {
      SonnerService.pushMessage(new Message("Member Deleted", 'success'));
      let i = this.members.findIndex((v) => v.id == id)
      this.members.splice(i, 1)
    }).catch(error => {
      SonnerService.pushMessage(new Message(error.message, 'error'));
    })
  }

  newRole(value: Role) {
    // possible que si le user courant est admin sur l'asso
    this.members.push(value as Role)
  }

  redirectToUser(userId: number): void {
    this.router.navigate([`/users/${userId}`]);
  }

  // get isLogged(): boolean {
  //   return this.service.isLogged();
  // }
}
