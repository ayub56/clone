
import { User, Contact } from './types';

export const USERS: User[] = [
  { id: 'user1', name: 'You', avatar: 'https://i.pravatar.cc/150?u=user1' },
  { id: 'user2', name: 'Bob', avatar: 'https://i.pravatar.cc/150?u=user2' },
];

export const CONTACTS: Contact[] = [
  ...USERS,
  {
    id: 'gemini',
    name: 'Gemini',
    avatar: 'https://i.imgur.com/3f5n3sD.png',
  },
];
