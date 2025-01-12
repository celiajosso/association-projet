import { Component, Input, OnInit } from '@angular/core'
import { TokenStorageService } from '../../services/token-storage.service'
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterOutlet,
} from '@angular/router'
import { NgBoringAvatarsModule } from 'ng-boring-avatars'
import { ApiHelperService } from '../../services/api-helper.service'
import { NgIcon, provideIcons } from '@ng-icons/core'
import {
  heroCog6Tooth,
  heroPencilSquare,
  heroTrash,
} from '@ng-icons/heroicons/outline'
import { Message, SonnerService } from '../../services/sonner.service'
import { Role } from '../../../utils/types'

@Component({
  selector: 'app-layout',
  imports: [NgBoringAvatarsModule, NgIcon, RouterLink, RouterOutlet],
  providers: [provideIcons({ heroCog6Tooth, heroPencilSquare, heroTrash })],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css',
})
export class LayoutComponent implements OnInit {
  @Input() dataSource: { id: string; name: string } | undefined

  showModifAsso: boolean = false
  showDeleteAsso: boolean = false
  isAdmin: boolean = false
  @Input() name: string = ''

  constructor(
    private service: TokenStorageService,
    private activatedRoute: ActivatedRoute,
    private api: ApiHelperService,
    private router: Router,
  ) {}

  ngOnInit() {
    let id = this.activatedRoute.snapshot.params['id']
    const userId = this.service.getUser()?.id!
    this.api
      .get({ endpoint: `/associations/${id}` })
      .then(association => {
        this.dataSource = association
        this.api
          .get({ endpoint: `/roles/${userId}/${id}` })
          .then((role: Role) => {
            this.isAdmin = role.name == 'administrator'
          })
          .catch(error => {
            // SonnerService.pushMessage(new Message(error, 'error'))
          })
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error, 'error'))
      })
  }

  confirmModifyAsso() {
    this.api
      .put({
        endpoint: `/associations/${this.dataSource?.id}`,
        data: { name: this.name },
        headers: { Authorization: `Bearer ${this.service.getToken()}` },
      })
      .then(async () => {
        SonnerService.pushMessage(
          new Message('Association name changed', 'success'),
        )
        this.showModifAsso = false
        this.dataSource!.name = this.name
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error.message, 'error'))
      })
  }

  modifyAsso() {
    this.showModifAsso = true
  }

  cancelModifyAsso() {
    this.showModifAsso = false
  }

  confirmDeleteAsso() {
    this.api
      .delete({
        endpoint: `/associations/${this.dataSource!.id}`,
        headers: { Authorization: `Bearer ${this.service.getToken()}` },
      })
      .then(() => {
        SonnerService.pushMessage(new Message('Association Deleted', 'success'))
        this.router.navigate(['/associations'])
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error.message, 'error'))
      })
  }

  deleteAsso() {
    this.showDeleteAsso = true
  }

  cancelDeleteAsso() {
    this.showDeleteAsso = false
  }

  setName(e: Event) {
    this.name = (e.target! as HTMLInputElement).value
  }
}
