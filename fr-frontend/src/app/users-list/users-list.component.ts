import { Component, Input } from '@angular/core';
import { lastValueFrom, Observable } from 'rxjs';
import { calculateAge } from '../../../utils/date-utils';
import { TokenStorageService } from '../services/token-storage.service';
import { ApiHelperService } from '../services/api-helper.service';
import { Router } from '@angular/router';
import { User } from '../types/types';



@Component({
  selector: 'app-users-list',
  imports: [],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css'
})
export class UsersListComponent {
  constructor(
    private router: Router,
    private api: ApiHelperService,
    private service: TokenStorageService,
  ) {}

  dataSource: User[] = []
  displayedColumns = ['Username', 'Lastname', 'Firstname', 'Age'];
  protected readonly Object = Object;
  protected readonly User = User;

  @Input() username = ""
  setUsername(e:Event){
    this.username = (e.target! as HTMLInputElement).value
  }

  @Input() lastname = ""
  setLastname(e:Event){
    this.lastname = (e.target! as HTMLInputElement).value
  }

  @Input() firstname = ""
  setFirstname(e:Event){
    this.firstname = (e.target! as HTMLInputElement).value
  }

  ngOnInit() {
    this.api.get({ endpoint: '/users' }).then(users => {
      this.dataSource = users.map((user: any) => ({
      ...user,
      age: calculateAge(user.birth),
      }))      
    }).catch(error => {
      console.error('Error fetching users:', error);
    })
  }

  redirectToUser(userId: number): void {
    this.router.navigate([`/users/${userId}`]);
  }

  get isLogged(): boolean {
    return this.service.isLogged();
  }
  
}
