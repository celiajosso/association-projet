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
  opened = false
  constructor(private tokenStorageService: TokenStorageService, private api: ApiHelperService ) {}

  @Output() newUser = new EventEmitter<Object>();

  @Input({required:true}) association:string = ""

  @Input() name = ""
  isFormNameOk = false
  setName(e:Event){
    this.name = (e.target! as HTMLInputElement).value
    this.isFormNameOk = this.name.length === 0 ? false : true
  }

  @Input() role = ""
  isFormRoleOk = false
  setRole(e:Event){
    this.role = (e.target! as HTMLInputElement).value
    this.isFormNameOk = this.role.length === 0 ? false : true
  }


  close(){
    this.opened = false
  }
  open(){
    this.opened = true
  }
  save(){
    // mettre le bon id user
    this.api.post({endpoint: '/roles', data: { name:this.role, idAssociation:this.association, idUser:this.name }, headers: {"Authorization":`Bearer ${this.tokenStorageService.getToken()}`}}).then(async response => {
      SonnerService.pushMessage(new Message("User added",'success'));
      this.newUser.emit(response);
    }).catch(error => {
      SonnerService.pushMessage(new Message(error.message,'error'));
    })
  }
}
