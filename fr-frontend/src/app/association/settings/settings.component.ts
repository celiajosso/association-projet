import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiHelperService } from '../../services/api-helper.service';
import { Member, Minute } from '../../types/types';
import { AddUserComponent } from '../add-user/add-user.component';
import { UsersComponent } from '../users/users.component';
import { Message, SonnerService } from '../../services/sonner.service';

@Component({
  selector: 'app-settings',
  imports: [AddUserComponent, UsersComponent,],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {
  @Input() id : string | undefined
  @Input() members : Member[] = []


  newUser(value:Object) {
    this.members.push(value as Member)
  }

  constructor (private activatedRoute: ActivatedRoute,private api: ApiHelperService){}

  ngOnInit() {
    let id = this.activatedRoute.parent!.snapshot.params["id"]
    this.id = id
    this.api.get({ endpoint: `/associations/${id}/members` }).then(members => {
      this.members = members
      console.log(JSON.stringify(members))
    }).catch(error => {
      SonnerService.pushMessage(new Message(error,'error'));
    })
  }
}
