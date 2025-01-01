import { Component, Input } from '@angular/core';
import { lastValueFrom, Observable } from 'rxjs';
import { TokenStorageService } from '../../services/token-storage.service';
import { ApiHelperService } from '../../services/api-helper.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Message, SonnerService } from '../../services/sonner.service';
import { Member } from '../../types/types';

export class User {
  constructor(
    public id: number,
    public name: string,
  ) {}
}

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  constructor(
    private router: Router,
    private api: ApiHelperService,
    private service: TokenStorageService,
    private route: ActivatedRoute,
  ) {}

  @Input() members: Member[] = []
  displayedColumns = ['Username', 'Role'];
  protected readonly Object = Object;
  protected readonly User = User;

  @Input() role = ""
  setRole(e:Event){
    this.role = (e.target! as HTMLInputElement).value
  }

  redirectToUser(userId: number): void {
    this.router.navigate([`/users/${userId}`]);
  }

  get isLogged(): boolean {
    return this.service.isLogged();
  }
  
}
