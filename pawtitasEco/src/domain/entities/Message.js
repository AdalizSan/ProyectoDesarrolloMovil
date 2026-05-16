export class Message {
  constructor(id, sender, receiver, content, timestamp = new Date(), isRead = false) {
    this.id = id;
    this.sender = sender;
    this.receiver = receiver;
    this.content = content;
    this.timestamp = timestamp;
    this.isRead = isRead;
  }
}
