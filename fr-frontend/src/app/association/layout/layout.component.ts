import { Component, Input, OnInit } from '@angular/core'
import { TokenStorageService } from '../../services/token-storage.service'
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router'
import { NgBoringAvatarsModule } from 'ng-boring-avatars'
import { ApiHelperService } from '../../services/api-helper.service'
import { NgIcon, provideIcons } from '@ng-icons/core'
import { heroCog6Tooth } from '@ng-icons/heroicons/outline'
import { Message, SonnerService } from '../../services/sonner.service'

@Component({
  selector: 'app-layout',
  imports: [NgBoringAvatarsModule, NgIcon, RouterLink, RouterOutlet],
  providers: [provideIcons({ heroCog6Tooth })],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css',
})
export class LayoutComponent implements OnInit {
  @Input() dataSource: { id: ''; name: '' } | undefined

  constructor(
    private service: TokenStorageService,
    private activatedRoute: ActivatedRoute,
    private api: ApiHelperService,
  ) {}

  ngOnInit() {
    let id = this.activatedRoute.snapshot.params['id']
    this.api
      .get({ endpoint: `/associations/${id}` })
      .then(association => {
        this.dataSource = association
      })
      .catch(error => {
        SonnerService.pushMessage(new Message(error, 'error'))
      })
  }
}
