import { Component, Input } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom, Observable } from 'rxjs';
import { TokenStorageService } from '../services/token-storage.service';
import { calculateAge } from '../../../utils/date-utils';
import { RouterLink } from '@angular/router';
import { ApiHelperService } from '../services/api-helper.service';


export class Profile {
  constructor(
    public id: number,
    public username: string,
    public lastname: string,
    public firstname: string,
    public birth: Date,
    public age?: number
  ) {} 
}

@Component({
  selector: 'app-user-profile',
  imports: [RouterLink],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent {
  tokenStorageService: any;
  constructor(
    private api: ApiHelperService,
    private tokenService: TokenStorageService
  ) {}

  userId: number | undefined;
  dataSource: Profile[] = []
  displayedColumns = ['Username', 'Lastname', 'Firstname', 'Age'];
  protected readonly Object = Object;
  protected readonly Profile = Profile;

  ngOnInit() {
    let user = this.tokenService.getUser();
    this.userId = user?.id; 
    
    this.api.get({
      endpoint: `/users/${this.userId}`,
    }).then((user: any) => {
      this.username = user.username || "";
      this.lastname = user.lastname || "";
      this.firstname = user.firstname || "";
      this.age = calculateAge(user.birth).toString();
    }).catch(error => {
      console.error('Error fetching user:', error);
    });
  }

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

  @Input() age = ""
  setAge(e:Event){
    this.age = (e.target! as HTMLInputElement).value
  }
}