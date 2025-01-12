import { Component, Input } from '@angular/core'
import { ApiHelperService } from '../services/api-helper.service'
import { Message, SonnerService } from '../services/sonner.service'
import { calculateAge } from '../../utils/date-utils'
import { TokenStorageService } from '../services/token-storage.service'
import { Router } from '@angular/router'

@Component({
  selector: 'app-add-user',
  imports: [],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.css',
})
export class AddUserComponent {
  @Input() username = ''
  @Input() password = ''
  @Input() confirmPassword = ''
  @Input() lastname = ''
  @Input() firstname = ''
  @Input() birth = ''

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

  setConfirmPassword(e: Event) {
    this.confirmPassword = (e.target! as HTMLInputElement).value
  }

  setLastname(e: Event) {
    this.lastname = (e.target! as HTMLInputElement).value
  }

  setFirstname(e: Event) {
    this.firstname = (e.target! as HTMLInputElement).value
  }

  setBirth(e: Event) {
    this.birth = (e.target! as HTMLInputElement).value
  }

  isPasswordValid(password: string): boolean {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{12,128}$/
    return regex.test(password)
  }

  signUp(): void {
    // condition 1 : this.password == this.confirmPassword
    if (this.password !== this.confirmPassword) {
      SonnerService.pushMessage(new Message('Passwords do not match', 'error'))
      return
    }

    // condition 2 : Validate password constraints
    if (!this.isPasswordValid(this.password)) {
      SonnerService.pushMessage(
        new Message(
          'Password must be between 12 and 128 characters and include at least one uppercase, one lowercase, one number, and one special character',
          'error',
        ),
      )
      return
    }

    // condition 3 : age >= 18
    const age = calculateAge(new Date(this.birth))
    if (age < 18) {
      SonnerService.pushMessage(
        new Message('You must be at least 18 years old to sign up', 'error'),
      )
      return
    }

    let message: string = ''

    // conditions 4 : all fields filled
    if (this.username == '') {
      message += 'username, '
    }
    if (this.password == '') {
      message += 'password, '
    }
    if (this.confirmPassword == '') {
      message += 'confirm password, '
    }
    if (this.lastname == '') {
      message += 'lastname, '
    }
    if (this.firstname == '') {
      message += 'firstname, '
    }
    if (this.birth == '') {
      message += 'birth date, '
    }

    if (message != '') {
      SonnerService.pushMessage(
        new Message(
          'You must fill in these fields to sign up: ' + message.slice(0, -2),
          'error',
        ),
      )
      return
    }

    this.api
      .get({ endpoint: '/users' })
      .then(users => {
        const usernames = users.map((user: any) => user.username)

        // condition : unique username
        if (usernames.includes(this.username)) {
          SonnerService.pushMessage(
            new Message('Username is already taken', 'error'),
          )
          return
        }

        this.api
          .post({
            endpoint: '/users',
            data: {
              username: this.username,
              password: this.password,
              confirmPassword: this.confirmPassword,
              lastname: this.lastname,
              firstname: this.firstname,
              birth: this.birth,
            },
          })
          .then(response => {
            this.api
              .post({
                endpoint: '/auth/login',
                data: { username: this.username, password: this.password },
              })
              .then(response => {
                this.tokenStorageService.save(response.access_token)
                this.router.navigate([`/home`])
                SonnerService.pushMessage(
                  new Message('Account successfully created !', 'success'),
                )
              })
              .catch(error => {
                SonnerService.pushMessage(
                  new Message(
                    'Account successfully created but failed to login',
                    'error',
                  ),
                )
              })
          })
          .catch(error => {
            SonnerService.pushMessage(new Message(error.message, 'error'))
          })
      })
      .catch(error => {
        SonnerService.pushMessage(new Message('Failed to fetch users', 'error'))
      })
  }
}
