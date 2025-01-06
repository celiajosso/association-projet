export class Message {
  constructor(
    public message: string,
    public type: string,
  ) {}
}

export class SonnerService {
  static messages: Message[] = []

  static pushMessage(message: Message) {
    this.messages.push(message)
    setTimeout(() => {
      this.messages.shift()
    }, 3000)
  }
}
