import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Message, SonnerService } from '../../services/sonner.service';
import { TokenStorageService } from '../../services/token-storage.service';
import { HttpClient } from '@angular/common/http';
import { ApiHelperService } from '../../services/api-helper.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-user',
  imports: [],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css'
})
export class AddUserComponent {
  users: Array<{ id: number; username: string }> = [];
  usersInAsso: Array<number> = [];
  currentRole: String = ""
  opened = false
  constructor(private tokenStorageService: TokenStorageService, private api: ApiHelperService, private route: ActivatedRoute ) {
    this.fetchUsersInAssociation();
    this.getRoleLoggedUser()
  }

  @Output() newUser = new EventEmitter<Object>();

  @Input({required:true}) association:string = ""

  @Input() name = ""
  isFormNameOk = false
  setName(e: Event) {
    const username = (e.target! as HTMLInputElement).value;
    this.name = username;
    this.isFormNameOk = username.length > 0;

    const user = this.users.find((user) => user.username === username);
    if (user) {
      this.name = user.id.toString();
    } else {
      SonnerService.pushMessage(new Message("User not found", 'error'));
    }
  }

  @Input() role = ""
  isFormRoleOk = false
  setRole(e:Event){
    this.role = (e.target! as HTMLInputElement).value
    this.isFormRoleOk = this.role.length === 0 ? false : true
  }

  get isLogged(): boolean {
    return this.tokenStorageService.isLogged();
  }

  getRoleLoggedUser() {
    if (this.isLogged) {
      let userId = this.tokenStorageService.getUser()?.id;
      let assoId = this.route.parent!.snapshot.params["id"]
      this.api
      .get({
        endpoint: `/roles/${userId}/${assoId}`
      })
      .then((response) => {
        this.currentRole = response.name;
      })
      .catch(() => {
      });
    }
  }

  fetchUsersInAssociation() {
    let assoId = this.route.parent!.snapshot.params["id"]
    this.api
      .get({
        endpoint: `/associations/${assoId}/members`, 
      })
      .then((response: Array<{ id: number }>) => {
        this.usersInAsso = response.map(user => user.id);
        console.log("users in asso :", this.usersInAsso)
        this.fetchUsers();
      })
      .catch((error) => {
        SonnerService.pushMessage(new Message(error.message, 'error'));
      });
  }  

  fetchUsers() {
    this.api
      .get({
        endpoint: '/users'
      })
      .then((response: Array<{ id: number; username: string }>) => {
        this.users = response.filter(user => !this.usersInAsso.includes(user.id));
        console.log("users :", this.users)
      })
      .catch((error) => {
        SonnerService.pushMessage(new Message(error.message, 'error'));
      });
  }  

  close(){
    this.opened = false
  }
  open(){
    this.opened = true
  }

  save() {
    if (this.name.length === 0) {
      SonnerService.pushMessage(new Message("You must enter a user",'error'));
      return;
    }
    if (this.role.length === 0) {
      SonnerService.pushMessage(new Message("The member must have a role",'error'));
      return;
    }
    this.api
      .post({
        endpoint: '/roles',
        data: {
          name: this.role,
          idAssociation: this.association,
          idUser: this.name,
        },
        headers: {
          Authorization: `Bearer ${this.tokenStorageService.getToken()}`,
        },
      })
      .then(async (response) => {
        SonnerService.pushMessage(new Message("User added", 'success'));
        this.newUser.emit(response);
      })
      .catch((error) => {
        SonnerService.pushMessage(new Message(error.message, 'error'));
      });
  }
}
