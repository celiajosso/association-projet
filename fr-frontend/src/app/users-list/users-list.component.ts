import { Component, Input } from '@angular/core'
import { calculateAge } from '../../utils/date-utils'
import { TokenStorageService } from '../services/token-storage.service'
import { ApiHelperService } from '../services/api-helper.service'
import { Router } from '@angular/router'
import { User } from '../../utils/types'
import { Association } from '../associations-list/associations-list.component'
import { NgIcon, provideIcons } from '@ng-icons/core'
import { heroMagnifyingGlass } from '@ng-icons/heroicons/outline'

@Component({
  selector: 'app-users-list',
  imports: [NgIcon],
  providers: [provideIcons({ heroMagnifyingGlass })],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css',
})
export class UsersListComponent {
  dataSource: User[] = []
  displayedColumns = ['Username', 'Lastname', 'Firstname', 'Age']
  @Input() username = ''
  @Input() lastname = ''
  @Input() firstname = ''
  protected readonly Object = Object

  constructor(
    private router: Router,
    private api: ApiHelperService,
    private service: TokenStorageService,
  ) {}

  @Input() filter = ''

  filterFun = (user: User) => {
    return (
      user.firstname.toUpperCase().includes(this.filter.toUpperCase()) ||
      user.lastname.toUpperCase().includes(this.filter.toUpperCase()) ||
      user.username.toUpperCase().includes(this.filter.toUpperCase())
    )
  }

  search(e: Event) {
    this.filter = (e.target as HTMLInputElement).value
  }

  get isLogged(): boolean {
    return this.service.isLogged()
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

  ngOnInit() {
    this.api
      .get({ endpoint: '/users' })
      .then(users => {
        this.dataSource = users.map((user: any) => ({
          ...user,
          age: calculateAge(user.birth),
        }))
      })
      .catch(error => {
        console.error('Error fetching users:', error)
      })
  }

  redirectToUser(userId: number): void {
    this.router.navigate([`/users/${userId}`])
  }
}
