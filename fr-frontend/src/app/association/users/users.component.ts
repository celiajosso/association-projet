import {Component, Input} from '@angular/core';
import {TokenStorageService} from '../../services/token-storage.service';
import {ApiHelperService} from '../../services/api-helper.service';
import {ActivatedRoute, Router} from '@angular/router';
import {Member} from '../../../utils/types';

export class User {
  constructor(
    public id: number,
    public name: string,
  ) {
  }
}

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  @Input() members: Member[] = []
  displayedColumns = ['Username', 'Role'];
  @Input() role = ""
  protected readonly Object = Object;
  protected readonly User = User;

  constructor(
    private router: Router,
    private api: ApiHelperService,
    private service: TokenStorageService,
    private route: ActivatedRoute,
  ) {
  }

  get isLogged(): boolean {
    return this.service.isLogged();
  }

  setRole(e: Event) {
    this.role = (e.target! as HTMLInputElement).value
  }

  redirectToUser(userId: number): void {
    this.router.navigate([`/users/${userId}`]);
  }

}
