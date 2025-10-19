import { Message } from '../types';

const MESSAGES_KEY = 'whatsapp_clone_messages';
const TYPING_STATUS_KEY = 'whatsapp_clone_typing_status';
const TYPING_TIMEOUT = 3000; // 3 seconds

const getChatId = (userId1: string, userId2: string): string => {
  return [userId1, userId2].sort().join('--');
};

const getMessagesFromStorage = (): Record<string, Message[]> => {
  try {
    const messages = localStorage.getItem(MESSAGES_KEY);
    return messages ? JSON.parse(messages) : {};
  } catch (error) {
    console.error('Error reading messages from localStorage', error);
    return {};
  }
};

const saveMessagesToStorage = (allMessages: Record<string, Message[]>) => {
  try {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(allMessages));
  } catch (error) {
    console.error('Error saving messages to localStorage', error);
  }
};

const getTypingStatusFromStorage = (): Record<string, { userId: string, timestamp: number }> => {
    try {
        const statuses = localStorage.getItem(TYPING_STATUS_KEY);
        return statuses ? JSON.parse(statuses) : {};
    } catch (error) {
        console.error('Error reading typing status from localStorage', error);
        return {};
    }
};

const saveTypingStatusToStorage = (allStatuses: Record<string, { userId: string, timestamp: number }>) => {
    try {
        localStorage.setItem(TYPING_STATUS_KEY, JSON.stringify(allStatuses));
    } catch (error) {
        console.error('Error saving typing status to localStorage', error);
    }
};

const getMessages = (userId1: string, userId2: string): Message[] => {
  const allMessages = getMessagesFromStorage();
  const chatId = getChatId(userId1, userId2);
  return allMessages[chatId] || [];
};

const sendMessage = (
  senderId: string,
  receiverId: string,
  text: string
): Message => {
  const allMessages = getMessagesFromStorage();
  const chatId = getChatId(senderId, receiverId);
  
  const newMessage: Message = {
    id: `${Date.now()}-${Math.random()}`,
    chatId,
    senderId,
    text,
    timestamp: Date.now(),
    status: 'sent',
  };

  if (!allMessages[chatId]) {
    allMessages[chatId] = [];
  }
  allMessages[chatId].push(newMessage);
  
  saveMessagesToStorage(allMessages);
  
  return newMessage;
};

const getLastMessage = (userId1: string, userId2: string): Message | null => {
    const messages = getMessages(userId1, userId2);
    return messages.length > 0 ? messages[messages.length - 1] : null;
}

const markMessagesAsRead = (chatId: string, readerId: string): void => {
    const allMessages = getMessagesFromStorage();
    const chatMessages = allMessages[chatId];

    if (!chatMessages) {
        return;
    }

    let hasChanges = false;
    const updatedMessages = chatMessages.map(msg => {
        if (msg.senderId !== readerId && msg.status !== 'read') {
            hasChanges = true;
            return { ...msg, status: 'read' as const };
        }
        return msg;
    });

    if (hasChanges) {
        allMessages[chatId] = updatedMessages;
        saveMessagesToStorage(allMessages);
    }
};

const updateTypingStatus = (chatId: string, userId: string): void => {
    const allStatuses = getTypingStatusFromStorage();
    allStatuses[chatId] = { userId, timestamp: Date.now() };
    saveTypingStatusToStorage(allStatuses);
};

const getActiveTypingUserId = (chatId: string): string | null => {
    const allStatuses = getTypingStatusFromStorage();
    const status = allStatuses[chatId];
    if (status && (Date.now() - status.timestamp < TYPING_TIMEOUT)) {
        return status.userId;
    }
    return null;
};


export const chatService = {
  getMessages,
  sendMessage,
  getLastMessage,
  markMessagesAsRead,
  getChatId,
  updateTypingStatus,
  getActiveTypingUserId,
};