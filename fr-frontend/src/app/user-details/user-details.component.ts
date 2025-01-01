import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiHelperService } from '../services/api-helper.service';
import { calculateAge } from '../../../utils/date-utils';
import { RouterLink } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';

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
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  imports: [RouterLink],
  styleUrl: './user-details.component.css'
})
export class UserDetailsComponent {
  currentUserId: number | undefined;
  userId: string | undefined;

  dataSource: Profile[] = []
  displayedColumns = ['Username', 'Lastname', 'Firstname', 'Age'];
  protected readonly Object = Object;
  protected readonly Profile = Profile;

  constructor(
    private route: ActivatedRoute,
    private api: ApiHelperService,
    private tokenService: TokenStorageService
  ) {}

  ngOnInit() {
    let currentuser = this.tokenService.getUser();
    this.currentUserId = currentuser?.id; 

    this.userId = this.route.snapshot.paramMap.get('id') ?? undefined;
    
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
