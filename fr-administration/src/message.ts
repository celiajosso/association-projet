export class Message {
  private message;

  constructor(m: string) {
    this.message = m;
  }

  render(m: string) {
    return { message: m };
  }
}
