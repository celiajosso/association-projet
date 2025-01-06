import { Component, Input } from '@angular/core'
import { TokenStorageService } from '../services/token-storage.service'
import { Router, RouterLink } from '@angular/router'
import { ApiHelperService } from '../services/api-helper.service'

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
  styleUrl: './associations-list.component.css',
})
export class AssociationsListComponent {
  dataSource: Association[] = []
  displayedColumns = ['Name']
  @Input() name = ''
  protected readonly Object = Object
  protected readonly Association = Association

  constructor(
    private router: Router,
    private service: TokenStorageService,
    private api: ApiHelperService,
  ) {}

  get isLogged(): boolean {
    return this.service.isLogged()
  }

  setUsername(e: Event) {
    this.name = (e.target! as HTMLInputElement).value
  }

  ngOnInit() {
    this.api
      .get({ endpoint: '/associations' })
      .then(associations => {
        this.dataSource = associations
      })
      .catch(error => {
        console.error('Error fetching associations:', error)
      })
  }

  redirectToAssociation(userId: number): void {
    this.router.navigate([`/associations/${userId}`])
  }
}
