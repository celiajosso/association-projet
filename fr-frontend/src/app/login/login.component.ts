import { Component, Input } from '@angular/core'
import { ApiHelperService } from '../services/api-helper.service'
import { TokenStorageService } from '../services/token-storage.service'
import { Message, SonnerService } from '../services/sonner.service'
import { Router } from '@angular/router'

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  @Input() username = ''
  @Input() password = ''

  constructor(
    private api: ApiHelperService,
    private tokenStorageService: TokenStorageService,
    private router: Router,
  ) {}

  setUsername(e: Event) {
    this.username = (e.target! as HTMLInputElement).value
  }

  setPassword(e: Event) {
    this.password = (e.target! as HTMLInputElement).value
  }

  login(): void {
    const username: string = (
      document.getElementById('username') as HTMLInputElement
    ).value
    const password: string = (
      document.getElementById('password') as HTMLInputElement
    ).value

    if (username == '' || password == '') {
      SonnerService.pushMessage(
        new Message('Please enter a username and a password.', 'error'),
      )
      return
    }

    this.api
      .post({ endpoint: '/auth/login', data: { username, password } })
      .then(response => {
        this.tokenStorageService.save(response.access_token)
        this.router.navigate([`/home`])
        SonnerService.pushMessage(new Message('Login Success', 'success'))
      })
      .catch(error => {
        SonnerService.pushMessage(
          new Message('Invalid username or password.', 'error'),
        )
      })
  }
}
