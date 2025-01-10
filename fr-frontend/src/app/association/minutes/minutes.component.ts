import { Component, Input } from '@angular/core'
import { MinuteComponent } from '../minute/minute.component'
import { Message, SonnerService } from '../../services/sonner.service'
import { TokenStorageService } from '../../services/token-storage.service'
import { ApiHelperService } from '../../services/api-helper.service'
import { Minute } from '../../../utils/types'
import { ActivatedRoute } from '@angular/router'
import { AddMinuteComponent } from '../add-minute/add-minute.component'
import { ApiCustom } from '../../services/api-custom'

@Component({
  selector: 'app-minutes',
  imports: [MinuteComponent, AddMinuteComponent],
  templateUrl: './minutes.component.html',
  styleUrl: './minutes.component.css',
})
export class MinutesComponent {
  @Input() minutes: Minute[] = []
  @Input() id: string | undefined

  constructor(
    private activatedRoute: ActivatedRoute,
    private tokenStorageService: TokenStorageService,
    private api: ApiHelperService,
  ) {}

  ngOnInit() {
    let id = this.activatedRoute.parent!.snapshot.params['id']
    this.id = id
    console.log(id)
    this.api
      .get({ endpoint: `/associations/${id}/minutes` })
      .then(minutes => {
        this.minutes = minutes
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error, 'error'))
      })
  }

  deleteMinute(id: number) {
    // possible que si le user courant est admin sur l'asso
    this.api
      .delete({
        endpoint: `/minutes/${id}`,
        headers: {
          Authorization: `Bearer ${this.tokenStorageService.getToken()}`,
        },
      })
      .then(async response => {
        SonnerService.pushMessage(new Message('Minute Deleted', 'success'))
        let i = this.minutes.findIndex(v => v.id == id)
        this.minutes.splice(i, 1)
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error.message, 'error'))
      })
  }

  newMinute(value: Object) {
    // possible que si le user courant est admin sur l'asso
    this.minutes.push(value as Minute)
  }
}
