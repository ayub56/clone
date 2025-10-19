
import { GoogleGenAI, Chat } from '@google/genai';
import { Message } from '../types';

// This is a simple in-memory cache for chat sessions.
// A more robust solution might use sessionStorage or a state management library.
const chatSessions: Record<string, Chat> = {};

const getChatSession = (chatId: string): Chat => {
  if (!chatSessions[chatId]) {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSessions[chatId] = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: 'You are a helpful and friendly assistant, like in a messaging app. Keep your answers concise.',
      },
    });
  }
  return chatSessions[chatId];
};

const getGeminiResponse = async (
  userMessage: Message
): Promise<string> => {
  try {
    const chat = getChatSession(userMessage.chatId);
    const result = await chat.sendMessage({ message: userMessage.text });
    return result.text;
  } catch (error) {
    console.error('Error fetching response from Gemini:', error);
    return "Sorry, I'm having trouble connecting right now. Please try again later.";
  }
};

export const geminiService = {
  getGeminiResponse,
};
