import { Component, Input } from '@angular/core'
import { TokenStorageService } from '../services/token-storage.service'
import { ApiHelperService } from '../services/api-helper.service'
import { Message, SonnerService } from '../services/sonner.service'
import { calculateAge } from '../../utils/date-utils'
import { Router } from '@angular/router'

@Component({
  selector: 'app-modify-profile',
  templateUrl: './modify-profile.component.html',
  styleUrls: ['./modify-profile.component.css'],
})
export class ModifyProfileComponent {
  userId: number | undefined
  token: string | undefined
  originalUsername: string = ''
  @Input() username = ''
  @Input() lastname = ''
  @Input() firstname = ''
  @Input() birth = ''
  @Input() currentPassword = ''
  @Input() newPassword = ''
  @Input() confirmNewPassword = ''
  showDeleteConfirmation: boolean = false

  constructor(
    private router: Router,
    private api: ApiHelperService,
    private tokenStorageService: TokenStorageService,
  ) {}

  ngOnInit(): void {
    let user = this.tokenStorageService.getUser()
    this.userId = user?.id

    this.api
      .get({
        endpoint: `/users/${this.userId}`,
      })
      .then((user: any) => {
        this.username = user.username || ''
        this.originalUsername = user.username || ''
        this.lastname = user.lastname || ''
        this.firstname = user.firstname || ''
        this.birth = user.birth ? this.formatDate(user.birth) : ''
      })
      .catch(error => {
        SonnerService.pushMessage(
          new Message('Failed to fetch user data', 'error'),
        )
      })
  }

  setUsername(e: Event) {
    this.username = (e.target! as HTMLInputElement).value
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

  setCurrentPassword(e: Event) {
    this.currentPassword = (e.target! as HTMLInputElement).value
  }

  setNewPassword(e: Event) {
    this.newPassword = (e.target! as HTMLInputElement).value
  }

  setConfirmNewPassword(e: Event) {
    this.confirmNewPassword = (e.target! as HTMLInputElement).value
  }

  formatDate(date: string): string {
    const d = new Date(date)
    const year = d.getFullYear()
    const month = (d.getMonth() + 1).toString().padStart(2, '0')
    const day = d.getDate().toString().padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  isPasswordValid(password: string): boolean {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{12,128}$/
    return regex.test(password)
  }

  modifyPassword(): void {
    let message: string = ''

    // conditions 1 : all fields filled
    if (this.currentPassword == '') {
      message += 'current password, '
    }
    if (this.newPassword == '') {
      message += 'new password, '
    }
    if (this.confirmNewPassword == '') {
      message += 'confirm new password, '
    }

    if (message != '') {
      SonnerService.pushMessage(
        new Message(
          'You must fill in these fields to change your password: ' +
            message.slice(0, -2),
          'error',
        ),
      )
      return
    }

    // condition 3 : this.newPassword == this.confirmNewPassword
    if (this.newPassword !== this.confirmNewPassword) {
      SonnerService.pushMessage(new Message('Passwords do not match', 'error'))
      return
    }

    // condition 2 : Validate password constraints
    if (!this.isPasswordValid(this.newPassword)) {
      SonnerService.pushMessage(
        new Message(
          'Password must be between 12 and 128 characters and include at least one uppercase, one lowercase, one number, and one special character',
          'error',
        ),
      )
      return
    }

    this.api
      .put({
        endpoint: `/users/${this.userId}`,
        data: {
          password: this.newPassword,
        },
        headers: {
          Authorization: `Bearer ${this.tokenStorageService.getToken()}`,
        },
      })
      .then(response => {
        this.router.navigate(['/profile'])
        SonnerService.pushMessage(new Message('Password modified', 'success'))
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error.message, 'error'))
      })
  }

  deleteAccount(): void {
    this.showDeleteConfirmation = true // Show the confirmation modal
  }

  confirmDeleteAccount(): void {
    this.showDeleteConfirmation = false // Close the modal

    this.api
      .delete({
        endpoint: `/users/${this.userId}`,
        headers: {
          Authorization: `Bearer ${this.tokenStorageService.getToken()}`,
        },
      })
      .then(() => {
        this.tokenStorageService.clear()
        this.router.navigateByUrl('/login')
        SonnerService.pushMessage(
          new Message('Account deleted successfully', 'success'),
        )
      })
      .catch(error => {
        SonnerService.pushMessage(
          new Message('Failed to delete account', 'error'),
        )
      })
  }

  cancelDeleteAccount(): void {
    this.showDeleteConfirmation = false // Close the modal without deleting
  }

  modifyProfile(): void {
    this.api
      .get({
        endpoint: `/users/${this.userId}`,
      })
      .then((user: any) => {
        // Check if anything has changed
        if (
          user.username === this.username &&
          user.lastname === this.lastname &&
          user.firstname === this.firstname &&
          user.birth.split('T')[0] === this.birth
        ) {
          SonnerService.pushMessage(new Message('Nothing changed', 'error'))
          return
        }

        let message: string = ''

        // Ensure all fields are filled
        if (this.username === '') {
          message += 'username, '
        }
        if (this.lastname === '') {
          message += 'lastname, '
        }
        if (this.firstname === '') {
          message += 'firstname, '
        }
        if (this.birth === '') {
          message += 'birth date, '
        }

        if (message !== '') {
          SonnerService.pushMessage(
            new Message(
              'You must fill in these fields to modify your profile: ' +
                message.slice(0, -2),
              'error',
            ),
          )
          return
        }

        this.api
          .get({ endpoint: '/users' })
          .then(users => {
            const usernames = users.map((user: any) => user.username)

            if (
              usernames.includes(this.username) &&
              this.username !== this.originalUsername
            ) {
              SonnerService.pushMessage(
                new Message('Username is already taken', 'error'),
              )
              return
            }

            const age = calculateAge(new Date(this.birth))
            if (age < 18) {
              SonnerService.pushMessage(
                new Message('You must be at least 18 years', 'error'),
              )
              return
            }

            this.api
              .put({
                endpoint: `/users/${this.userId}`,
                data: {
                  username: this.username,
                  lastname: this.lastname,
                  firstname: this.firstname,
                  birth: this.birth,
                },
                headers: {
                  Authorization: `Bearer ${this.tokenStorageService.getToken()}`,
                },
              })
              .then(response => {
                this.router.navigate(['/profile'])
                SonnerService.pushMessage(
                  new Message('Profile modified', 'success'),
                )
              })
              .catch(error => {
                SonnerService.pushMessage(new Message(error.message, 'error'))
              })
          })
          .catch(error => {
            SonnerService.pushMessage(
              new Message('Failed to fetch users', 'error'),
            )
          })
      })
      .catch(error => {
        SonnerService.pushMessage(
          new Message('Failed to fetch user data', 'error'),
        )
      })
  }
}
