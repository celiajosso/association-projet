import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Message, SonnerService } from '../../services/sonner.service';
import { TokenStorageService } from '../../services/token-storage.service';
import { HttpClient } from '@angular/common/http';
import { ApiHelperService } from '../../services/api-helper.service';
import { Minute } from '../../types/types';

@Component({
  selector: 'app-add-minute',
  imports: [],
  templateUrl: './add-minute.component.html',
  styleUrl: './add-minute.component.css',
})
export class AddMinuteComponent {
  opened = false;
  constructor(
    private tokenStorageService: TokenStorageService,
    private api: ApiHelperService
  ) {}

  @Output() newMinute = new EventEmitter<Minute>();

  @Input({ required: true }) association: string = '';

  @Input() name = '';
  isFormOk = false;
  setName(e: Event) {
    this.name = (e.target! as HTMLInputElement).value;
    this.isFormOk = this.name.length === 0 ? false : true;
  }

  close() {
    this.opened = false;
  }
  open() {
    this.opened = true;
  }
  save() {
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
  }
}
