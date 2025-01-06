import {Component, Input} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {ApiHelperService} from '../services/api-helper.service';
import {ApiCustom} from '../services/api-custom';
import {calculateAge} from '../../utils/date-utils';
import {TokenStorageService} from '../services/token-storage.service';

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
  @Input() username = ""
  @Input() lastname = ""
  @Input() firstname = ""
  @Input() age = ""
  protected readonly Object = Object;
  protected readonly Profile = Profile;

  constructor(
    private route: ActivatedRoute,
    private api: ApiHelperService,
    private apiCustom: ApiCustom,
    private tokenService: TokenStorageService
  ) {
  }

  ngOnInit() {
    let currentuser = this.tokenService.getUser();
    this.currentUserId = currentuser?.id;

    this.userId = this.route.snapshot.paramMap.get('id') ?? undefined;

    this.apiCustom.getUserInfo(+this.userId!).then((u) => {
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
