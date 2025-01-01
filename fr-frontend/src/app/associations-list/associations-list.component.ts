import { Component, Input } from '@angular/core';
import { lastValueFrom, Observable } from 'rxjs';
import { TokenStorageService } from '../services/token-storage.service';
import { Router, RouterLink } from '@angular/router';
import { ApiHelperService } from '../services/api-helper.service';

export class Association {
  constructor(
    public id: number,
    public name: string,
  ) {}
}

@Component({
  selector: 'app-associations-list',
  imports: [RouterLink],
  providers: [],
  templateUrl: './associations-list.component.html',
  styleUrl: './associations-list.component.css'
})
export class AssociationsListComponent {
  constructor(
    private router: Router,
    private service: TokenStorageService,
    private api: ApiHelperService
  ) {}

  dataSource: Association[] = []
  displayedColumns = ['Name'];
  protected readonly Object = Object;
  protected readonly Association = Association;

  @Input() name = ""
  setUsername(e:Event){
    this.name = (e.target! as HTMLInputElement).value
  }

  ngOnInit() {
    this.api.get({ endpoint: '/associations' }).then(associations => {
      this.dataSource = associations
    }).catch(error => {
      console.error('Error fetching associations:', error);
    })
  }

  redirectToAssociation(userId: number): void {
    this.router.navigate([`/associations/${userId}`]);
  }

  get isLogged(): boolean {
    return this.service.isLogged();
  }
}
