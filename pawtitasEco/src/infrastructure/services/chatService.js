import { Message } from '../../domain/entities/Message';

let MOCK_MESSAGES = [
  new Message(1, 'cust1', 'vendor1', '¿Cuál es el tamaño correcto para mi perro?', new Date('2026-05-08 10:30:00'), true),
  new Message(2, 'vendor1', 'cust1', 'Para perros entre 10-20kg recomendamos talla M', new Date('2026-05-08 10:35:00'), true),
  new Message(3, 'cust1', 'vendor1', 'Perfecto, voy a llevar ese. ¿Tienen en stock?', new Date('2026-05-08 10:40:00'), true),
  new Message(4, 'vendor1', 'cust1', 'Sí, tenemos 75 unidades disponibles en este momento', new Date('2026-05-08 10:45:00'), true),
];

export class ChatService {
  sendMessage(senderId, receiverId, content) {
    const id = MOCK_MESSAGES.length + 1;
    const message = new Message(id, senderId, receiverId, content);
    MOCK_MESSAGES.push(message);
    return message;
  }

  getConversation(userId, otherUserId) {
    return MOCK_MESSAGES.filter(m => 
      (m.sender === userId && m.receiver === otherUserId) || 
      (m.sender === otherUserId && m.receiver === userId)
    ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  }

  markAsRead(messageId) {
    const message = MOCK_MESSAGES.find(m => m.id === messageId);
    if (message) {
      message.isRead = true;
    }
    return message;
  }

  getUnreadMessages(userId) {
    return MOCK_MESSAGES.filter(m => m.receiver === userId && !m.isRead);
  }
}
