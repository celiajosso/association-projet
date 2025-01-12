export interface input {
  title: string
  description: string
  values: {
    [key: string]: {
      type: string
      label: string
      value: string
      regex?: RegExp
      error?: boolean
      errorMessage?: string
    }
  }
}

export interface output {
  cancelled: boolean
  values: {
    [key: string]: string
  }
}

export class DialogService {
  static input: input
  static promiseResolve: (value: output | PromiseLike<output>) => void
  static showDialog: boolean = false

  static requestDialog(input: input): Promise<output> {
    this.input = input
    this.showDialog = true
    return new Promise(resolve => {
      DialogService.promiseResolve = resolve
    })
  }
}
