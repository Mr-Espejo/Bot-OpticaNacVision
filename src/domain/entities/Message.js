export class Message {
  constructor({ from, body, isGroup }) {
    this.from = from;
    this.body = body;
    this.isGroup = isGroup;
    this.timestamp = new Date();
  }
}
