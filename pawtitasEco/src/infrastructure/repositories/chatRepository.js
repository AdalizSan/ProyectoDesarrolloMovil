import { ChatService } from '../services/chatService';

export class ChatRepository {
  constructor() {
    this.service = new ChatService();
  }

  save(senderId, receiverId, content) {
    return this.service.sendMessage(senderId, receiverId, content);
  }

  getConversation(userId, otherUserId) {
    return this.service.getConversation(userId, otherUserId);
  }

  markAsRead(messageId) {
    return this.service.markAsRead(messageId);
  }

  getUnreadMessages(userId) {
    return this.service.getUnreadMessages(userId);
  }
}
