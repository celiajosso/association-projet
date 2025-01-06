import { Component, Input } from '@angular/core'
import { Message, SonnerService } from '../services/sonner.service'
import { NgIcon, provideIcons } from '@ng-icons/core'

import {
  heroCheckCircle,
  heroExclamationCircle,
  heroExclamationTriangle,
  heroInformationCircle,
} from '@ng-icons/heroicons/outline'

@Component({
  selector: 'app-sonner-bubble',
  imports: [NgIcon],
  providers: [
    provideIcons({
      heroInformationCircle,
      heroExclamationCircle,
      heroExclamationTriangle,
      heroCheckCircle,
    }),
  ],
  styles: '',
  template: `
    <div
      class="flex flex-col gap-4 p-2 px-4 bg-complementary-950 rounded-xl shadow-md m-auto border border-complementary-800"
    >
      @if (message.type === 'info') {
        <h1 class="flex gap-1 items-center">
          <ng-icon size="1rem" name="heroInformationCircle"></ng-icon>
          {{ message.message }}
        </h1>
      } @else if (message.type === 'success') {
        <h1 class="flex gap-1 items-center">
          <ng-icon size="1rem" name="heroCheckCircle"></ng-icon>
          {{ message.message }}
        </h1>
      } @else if (message.type === 'warning') {
        <h1 class="flex gap-1 items-center">
          <ng-icon size="1rem" name="heroExclamationTriangle"></ng-icon>
          {{ message.message }}
        </h1>
      } @else if (message.type === 'error') {
        <h1 class="flex gap-1 items-center">
          <ng-icon size="1rem" name="heroExclamationCircle"></ng-icon>
          {{ message.message }}
        </h1>
      }
    </div>
  `,
})
export class SonnerBubbleComponent {
  @Input({ required: true }) message: Message = new Message('temp', 'info')

  constructor() {}
}

@Component({
  selector: 'app-sonner',
  imports: [SonnerBubbleComponent],
  templateUrl: './sonner.component.html',
  styleUrl: './sonner.component.css',
})
export class SonnerComponent {
  messages = SonnerService.messages

  constructor() {}
}
