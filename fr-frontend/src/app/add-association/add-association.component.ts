import { Component, Input } from '@angular/core'
import { ApiHelperService } from '../services/api-helper.service'
import { TokenStorageService } from '../services/token-storage.service'
import { Message, SonnerService } from '../services/sonner.service'
import { Router } from '@angular/router'

@Component({
  selector: 'app-add-association',
  imports: [],
  templateUrl: './add-association.component.html',
  styleUrl: './add-association.component.css',
})
export class AddAssociationComponent {
  @Input() name = ''

  constructor(
    private router: Router,
    private api: ApiHelperService,
    private tokenStorageService: TokenStorageService,
  ) {}

  setName(e: Event) {
    this.name = (e.target! as HTMLInputElement).value
  }

  login(): void {
    if (this.name.length === 0) {
      SonnerService.pushMessage(
        new Message('Your association must have a name', 'error'),
      )
      return
    }

    this.api.get({ endpoint: '/associations' }).then(associations => {
      const names = associations.map((association: any) => association.name)

      // condition : unique name
      if (names.includes(this.name)) {
        SonnerService.pushMessage(new Message('Name already taken', 'error'))
        return
      }

      this.api
        .post({
          endpoint: '/associations',
          data: { name: this.name },
          headers: {
            Authorization: `Bearer ${this.tokenStorageService.getToken()}`,
          },
        })
        .then(response => {
          this.router.navigate(['/associations'])

          let user = this.tokenStorageService.getUser()
          let userId = user?.id
          let assoId = response.id

          this.api
            .post({
              endpoint: '/roles/',
              data: {
                name: 'administrator',
                idUser: userId,
                idAssociation: assoId,
              },
              headers: {
                Authorization: `Bearer ${this.tokenStorageService.getToken()}`,
              },
            })
            .then(response => {
              SonnerService.pushMessage(
                new Message(
                  'Association Created with you as administrator',
                  'success',
                ),
              )
            })
        })
        .catch(error => {
          SonnerService.pushMessage(new Message(error.message, 'error'))
        })
    })
  }
}
