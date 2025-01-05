import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { NgBoringAvatarsModule } from 'ng-boring-avatars';
import { TokenStorageService } from '../../services/token-storage.service';
import { Minute } from '../../types/types';
import { ApiHelperService } from '../../services/api-helper.service';
import { Message, SonnerService } from '../../services/sonner.service';
import { ActivatedRoute } from '@angular/router';



@Component({
  selector: 'app-minute',
  imports: [NgBoringAvatarsModule],
  templateUrl: './minute.component.html',
  styleUrl: './minute.component.css'
})
export class MinuteComponent implements OnInit{
  currentRole: String = ""

  @Input() hasVoted : boolean = false;
  @Output() deleteMinute = new EventEmitter<number>();
  @Input({required:true}) minute : Minute = {date:"",id:0,content:"",voters:[]}

  ngOnInit(): void {
    let user = this.tokenService.getUser()
    if (user){
      console.log(this.minute.voters)
      this.hasVoted = this.minute.voters.findIndex((v) => v.id == user.id) >= 0
      console.log(this.minute.voters.findIndex((v) => v.id == user.id))
      this.getRoleLoggedUser()
    }
  }

  constructor(    
    private tokenService: TokenStorageService,
    private api: ApiHelperService,
    private route: ActivatedRoute
  ){
  }


  get isLogged(): boolean {
    return this.tokenService.isLogged();
  }

  getRoleLoggedUser() {
    if (this.isLogged) {
      let userId = this.tokenService.getUser()?.id;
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

  vote(){
    let user = this.tokenService.getUser()
    let minute = this.minute
    if (user){
      this.api.post({endpoint: `/minutes/${minute.id}/vote`, headers: {"Authorization":`Bearer ${this.tokenService.getToken()}`}}).then(async response => {
        SonnerService.pushMessage(new Message("Vote",'success'));
        this.minute.voters.push(user)
        this.hasVoted = true
      }).catch(error => {
        SonnerService.pushMessage(new Message(error.message,'error'));
      })
    }
  }

  unvote(){
    let user = this.tokenService.getUser()
    let minute = this.minute
    if (user){
      this.api.post({endpoint: `/minutes/${minute.id}/unvote`, headers: {"Authorization":`Bearer ${this.tokenService.getToken()}`}}).then(async response => {
        SonnerService.pushMessage(new Message("Unvote",'success'));
        let i = this.minute.voters.findIndex((v) => v.id == user.id)
        this.minute.voters.splice(i,1)
        this.hasVoted = false
      }).catch(error => {
        SonnerService.pushMessage(new Message(error.message,'error'));
      })
    }
  }

  delMinute(){
    this.deleteMinute.emit(this.minute.id)
  }
}
