import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { NavComponent } from './nav/nav.component'
import { SonnerComponent } from './sonner/sonner.component'
import { DialogComponent } from './dialog/dialog.component'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavComponent, SonnerComponent, DialogComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'fr-frontend'
}
