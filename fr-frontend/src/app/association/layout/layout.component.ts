import { Component, Input, OnInit } from '@angular/core';
import { TokenStorageService } from '../../services/token-storage.service';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { NgBoringAvatarsModule } from 'ng-boring-avatars';
import { AddMinuteComponent } from "../add-minute/add-minute.component";
import { MinutesComponent } from "../minutes/minutes.component";
import { AddUserComponent } from "../add-user/add-user.component";
import { UsersComponent } from "../users/users.component";
import { ApiHelperService } from '../../services/api-helper.service';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroCog6Tooth } from '@ng-icons/heroicons/outline';
import { Member, Minute } from '../../types/types';
import { Message, SonnerService } from '../../services/sonner.service';


@Component({
  selector: 'app-layout',
  imports: [NgBoringAvatarsModule, NgIcon, RouterLinkActive, RouterLink,RouterOutlet ],
  providers:[provideIcons({ heroCog6Tooth})],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent  implements OnInit {
  constructor(private service: TokenStorageService, private activatedRoute: ActivatedRoute, private api: ApiHelperService) {}

  @Input() dataSource : {id:"",name:""} | undefined

  ngOnInit() {
    let id = this.activatedRoute.snapshot.params["id"]
    this.api.get({ endpoint: `/associations/${id}` }).then(association => {
      this.dataSource = association
    }).catch(error => {
      SonnerService.pushMessage(new Message(error,'error'));
    })

  }
}
