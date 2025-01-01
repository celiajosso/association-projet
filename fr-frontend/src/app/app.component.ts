import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavComponent } from './nav/nav.component';
import { SonnerComponent } from './sonner/sonner.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavComponent, SonnerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'fr-frontend';
}
