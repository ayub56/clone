export interface User {
  id: string;
  name: string;
  avatar: string;
}

export type Contact = User;

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: number;
  status: 'sent' | 'read';
}
