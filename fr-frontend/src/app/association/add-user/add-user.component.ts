import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Message, SonnerService } from '../../services/sonner.service';
import { TokenStorageService } from '../../services/token-storage.service';
import { HttpClient } from '@angular/common/http';
import { ApiHelperService } from '../../services/api-helper.service';

@Component({
  selector: 'app-add-user',
  imports: [],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css'
})
export class AddUserComponent {
  users: Array<{ id: number; username: string }> = [];
  opened = false
  constructor(private tokenStorageService: TokenStorageService, private api: ApiHelperService ) {
    this.fetchUsers();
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

  fetchUsers() {
    this.api
      .get({
        endpoint: '/users',
        headers: {
          Authorization: `Bearer ${this.tokenStorageService.getToken()}`,
        },
      })
      .then((response: Array<{ id: number; username: string }>) => {
        this.users = response;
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
