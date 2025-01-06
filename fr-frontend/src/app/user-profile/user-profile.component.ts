import {Component, Input} from '@angular/core';
import {TokenStorageService} from '../services/token-storage.service';
import {calculateAge} from '../../utils/date-utils';
import {RouterLink} from '@angular/router';
import {ApiHelperService} from '../services/api-helper.service';
import {ApiCustom} from '../services/api-custom';


export class Profile {
  constructor(
    public id: number,
    public username: string,
    public lastname: string,
    public firstname: string,
    public birth: Date,
    public age?: number
  ) {
  }
}

@Component({
  selector: 'app-user-profile',
  imports: [RouterLink],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent {
  tokenStorageService: any;
  userId: number | undefined;
  dataSource: Profile[] = []
  displayedColumns = ['Username', 'Lastname', 'Firstname', 'Age'];
  @Input() username = ""
  @Input() lastname = ""
  @Input() firstname = ""
  @Input() age = ""
  protected readonly Object = Object;
  protected readonly Profile = Profile;

  constructor(
    private api: ApiHelperService,
    private tokenService: TokenStorageService,
    private apiCustom: ApiCustom
  ) {
  }

  ngOnInit() {
    let user = this.tokenService.getUser();
    this.userId = user?.id
    this.apiCustom.getUserInfo(this.userId!).then((u) => {
      this.username = u.username || "";
      this.lastname = u.lastname || "";
      this.firstname = u.firstname || "";
      this.age = calculateAge(u.birth).toString();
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

  setAge(e: Event) {
    this.age = (e.target! as HTMLInputElement).value
  }
}
