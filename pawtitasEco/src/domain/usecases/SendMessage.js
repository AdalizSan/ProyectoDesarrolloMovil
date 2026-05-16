export class SendMessage {
  constructor(messageRepository) {
    this.messageRepository = messageRepository;
  }

  execute(senderId, receiverId, content) {
    return this.messageRepository.save(senderId, receiverId, content);
  }

  getConversation(userId, otherUserId) {
    return this.messageRepository.getConversation(userId, otherUserId);
  }

  markAsRead(messageId) {
    return this.messageRepository.markAsRead(messageId);
  }
}
