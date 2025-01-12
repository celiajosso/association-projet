import { Component } from '@angular/core'
import { DialogService, type output } from '../services/dialog.service'

@Component({
  selector: 'app-dialog',
  imports: [],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.css',
})
export class DialogComponent {
  dialogService = DialogService
  protected readonly Object = Object

  confirm() {
    let ctx = this.dialogService
    let retour: output = { cancelled: false, values: {} }
    for (let key in ctx.input.values) {
      retour.values[key] = ctx.input.values[key].value
    }
    ctx.promiseResolve(retour)
    ctx.showDialog = false
  }

  modify(key: string, e: Event) {
    let newValue = (e.target as HTMLInputElement).value

    let regex = this.dialogService.input.values[key].regex

    if (!regex || regex.test(newValue)) {
      this.dialogService.input.values[key].value = newValue
      this.dialogService.input.values[key].error = false
    } else {
      this.dialogService.input.values[key].error = true
    }
  }

  cancel() {
    let ctx = this.dialogService
    let retour: output = { cancelled: true, values: {} }
    this.dialogService.promiseResolve(retour)
    ctx.showDialog = false
  }
}
