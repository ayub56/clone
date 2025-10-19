import React, { useState, useEffect, useRef } from 'react';
import { Contact, Message, User } from '../types';
import { chatService } from '../services/chatService';
import { geminiService } from '../services/geminiService';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import ChatHeader from './ChatHeader';

interface ChatWindowProps {
  contact: Contact;
  currentUser: User;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ contact, currentUser }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isContactTyping, setIsContactTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // State for search functionality
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<string[]>([]); // Array of message IDs
  const [currentResultIndex, setCurrentResultIndex] = useState(-1);
  const messageRefs = useRef<Map<string, HTMLDivElement | null>>(new Map());


  const scrollToBottom = () => {
    if (!searchQuery) { // Only auto-scroll to bottom if not searching
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const chatId = chatService.getChatId(currentUser.id, contact.id);

  useEffect(() => {
    const fetchData = () => {
      // Fetch messages
      const chatMessages = chatService.getMessages(currentUser.id, contact.id);
      setMessages(chatMessages);
      
      // Mark as read
      chatService.markMessagesAsRead(chatId, currentUser.id);

      // Check typing status
      const typingUserId = chatService.getActiveTypingUserId(chatId);
      setIsContactTyping(typingUserId === contact.id);
    };
    fetchData();

    const interval = setInterval(fetchData, 500);
    return () => clearInterval(interval);
  }, [currentUser.id, contact.id, chatId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages.length, searchQuery]); // Updated dependency to be more reliable

  useEffect(() => {
    if (currentResultIndex !== -1 && searchResults.length > 0) {
      const messageId = searchResults[currentResultIndex];
      const ref = messageRefs.current.get(messageId);
      ref?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [currentResultIndex, searchResults]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage = chatService.sendMessage(currentUser.id, contact.id, text);
    setMessages(prev => [...prev, userMessage]);
    
    if (contact.id === 'gemini') {
      setIsLoading(true);
      const geminiResponseText = await geminiService.getGeminiResponse(userMessage);
      setIsLoading(false);
      
      const geminiMessage = chatService.sendMessage(contact.id, currentUser.id, geminiResponseText);
      setMessages(prev => [...prev, geminiMessage]);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      setCurrentResultIndex(-1);
      return;
    }
    const results = messages
      .filter(msg => msg.text.toLowerCase().includes(query.toLowerCase()))
      .map(msg => msg.id);
    
    setSearchResults(results);
    setCurrentResultIndex(results.length > 0 ? 0 : -1);
  };
  
  const handleNavigateSearch = (direction: 'next' | 'prev') => {
    if (searchResults.length === 0) return;
    
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentResultIndex + 1) % searchResults.length;
    } else {
      nextIndex = (currentResultIndex - 1 + searchResults.length) % searchResults.length;
    }
    setCurrentResultIndex(nextIndex);
  };
  
  const handleCloseSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setCurrentResultIndex(-1);
  };

  const handleTyping = () => {
    chatService.updateTypingStatus(chatId, currentUser.id);
  };

  const highlightedMessageId = searchResults.length > 0 && currentResultIndex > -1
    ? searchResults[currentResultIndex]
    : null;

  return (
    <div className="flex flex-col h-full">
      <ChatHeader 
        contact={contact}
        onSearch={handleSearch}
        onNavigate={handleNavigateSearch}
        onCloseSearch={handleCloseSearch}
        searchResultCount={searchResults.length}
        currentSearchResultIndex={currentResultIndex}
        isContactTyping={isContactTyping}
      />
      <div className="flex-1 p-4 overflow-y-auto custom-scrollbar bg-[#EFEAE2]">
        <div className="flex flex-col space-y-2">
          {messages.map((msg) => (
            <MessageBubble 
              key={msg.id} 
              // Fix: Changed ref callback to have a block body to ensure it returns undefined.
              ref={(el) => { messageRefs.current.set(msg.id, el); }}
              message={msg} 
              isSender={msg.senderId === currentUser.id} 
              isHighlighted={msg.id === highlightedMessageId}
            />
          ))}
          {isLoading && (
            <div className="flex justify-start">
                 <div className="bg-white rounded-lg p-2 px-4 shadow max-w-sm rounded-r-xl rounded-t-xl">
                    <div className="flex items-center space-x-1">
                        <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></span>
                    </div>
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <MessageInput onSendMessage={handleSendMessage} onTyping={handleTyping} />
    </div>
  );
};

export default ChatWindow;