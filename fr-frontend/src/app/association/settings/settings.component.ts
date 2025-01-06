import {Component} from '@angular/core';
import {UsersComponent} from '../users/users.component';

@Component({
  selector: 'app-settings',
  imports: [UsersComponent,],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {

}
