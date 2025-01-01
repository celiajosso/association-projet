import { Component } from '@angular/core';
import { TokenStorageService } from '../services/token-storage.service';
import { Router, RouterLinkActive } from '@angular/router';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  heroHome,
  heroArrowRightEndOnRectangle,
  heroArrowRightStartOnRectangle,
  heroUsers,
  heroChatBubbleLeft,
  heroUserCircle,
  heroUserPlus,
  heroChevronDoubleLeft,
  heroChevronDoubleRight
} from '@ng-icons/heroicons/outline';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, NgIcon, RouterLinkActive],
  providers: [provideIcons({ heroHome, heroUsers, heroArrowRightEndOnRectangle, heroArrowRightStartOnRectangle, heroChatBubbleLeft, heroUserCircle, heroUserPlus,  heroChevronDoubleLeft,
    heroChevronDoubleRight })],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
  year = (new Date()).getFullYear();

  constructor(private service: TokenStorageService, private router: Router) {}

  get isLogged(): boolean {
    return this.service.isLogged();
  }

  async logout() {
    this.service.clear();
    await this.router.navigateByUrl('/login');
  }

  collapsed = false

   collapse() {
    this.collapsed = !this.collapsed
  }
}

