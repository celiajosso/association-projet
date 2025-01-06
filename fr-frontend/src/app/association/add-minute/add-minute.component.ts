import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Message, SonnerService } from '../../services/sonner.service';
import { TokenStorageService } from '../../services/token-storage.service';
import { HttpClient } from '@angular/common/http';
import { ApiHelperService } from '../../services/api-helper.service';
import { Minute } from '../../types/types';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-minute',
  imports: [],
  templateUrl: './add-minute.component.html',
  styleUrl: './add-minute.component.css',
})
export class AddMinuteComponent {
  currentRole: String = ""
  opened = false;
  constructor(
    private tokenStorageService: TokenStorageService,
    private api: ApiHelperService,
    private route : ActivatedRoute
  ) {
    this.getRoleLoggedUser()
  }

  @Output() newMinute = new EventEmitter<Minute>();

  @Input({ required: true }) association: string = '';

  @Input() name = '';
  isFormOk = false;
  setName(e: Event) {
    this.name = (e.target! as HTMLInputElement).value;
    this.isFormOk = this.name.length === 0 ? false : true;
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

  close() {
    this.opened = false;
  }
  open() {
    this.opened = true;
  }
  save() {
    let assoId = this.route.parent!.snapshot.params["id"]

    if (this.name.length === 0){
      SonnerService.pushMessage(new Message("Your minute must have a name",'error'));
      return;
    }

    this.api.get({ endpoint: `/associations/${assoId}/minutes`}).then(minutes => {
      const contents = minutes.map((association: any) => association.content);
      
      // condition : unique name
      if (contents.includes(this.name)) {
        SonnerService.pushMessage(new Message("Name already taken", 'error'));
        return;
      } 

    this.api
      .post({
        endpoint: '/minutes',
        data: { content: this.name, idAssociation: this.association },
        headers: {
          Authorization: `Bearer ${this.tokenStorageService.getToken()}`,
        },
      })
      .then(async (response) => {
        SonnerService.pushMessage(new Message('Minute Created', 'success'));
        response.voters = []
        this.newMinute.emit(response);
      })
      .catch((error) => {
        SonnerService.pushMessage(new Message(error.message, 'error'));
      });
    }).catch(error => {
      SonnerService.pushMessage(new Message(error.message,'error'));
    })
  }
}
