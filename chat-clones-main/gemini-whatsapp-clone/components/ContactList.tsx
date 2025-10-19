import React, { useState, useEffect } from 'react';
import { Contact, Message, User } from '../types';
import { chatService } from '../services/chatService';

const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 w-5 h-5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;

interface ContactListProps {
  contacts: Contact[];
  onSelectContact: (contact: Contact) => void;
  activeContactId?: string;
  currentUser: User;
}

const ContactListItem: React.FC<{
    contact: Contact;
    onClick: () => void;
    isActive: boolean;
    lastMessage: Message | null;
}> = ({ contact, onClick, isActive, lastMessage }) => {
    const truncate = (text: string, length: number) => {
        return text.length > length ? text.substring(0, length) + '...' : text;
    };
    
    return (
        <li
          onClick={onClick}
          className={`flex items-center p-3 cursor-pointer transition-colors ${
            isActive ? 'bg-gray-200' : 'bg-white hover:bg-gray-100'
          }`}
        >
          <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full mr-4" />
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center">
              <p className="text-lg font-medium text-gray-800">{contact.name}</p>
              {lastMessage && (
                  <p className="text-xs text-gray-500">
                      {new Date(lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
              )}
            </div>
            <p className="text-sm text-gray-600 truncate">
                {lastMessage ? truncate(lastMessage.text, 30) : 'No messages yet'}
            </p>
          </div>
        </li>
    );
};

const ContactList: React.FC<ContactListProps> = ({ contacts, onSelectContact, activeContactId, currentUser }) => {
    const [lastMessages, setLastMessages] = useState<Record<string, Message | null>>({});
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchLastMessages = () => {
            const newLastMessages: Record<string, Message | null> = {};
            contacts.forEach(contact => {
                newLastMessages[contact.id] = chatService.getLastMessage(currentUser.id, contact.id);
            });
            setLastMessages(newLastMessages);
        };

        fetchLastMessages();
        const interval = setInterval(fetchLastMessages, 1000);

        return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [contacts, currentUser.id]);

    const filteredContacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort((a, b) => {
        const lastMsgA = lastMessages[a.id];
        const lastMsgB = lastMessages[b.id];
        if (!lastMsgA) return 1;
        if (!lastMsgB) return -1;
        return lastMsgB.timestamp - lastMsgA.timestamp;
    });

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
        <div className="p-2 bg-gray-50 border-b border-gray-200">
            <div className="relative">
                <input
                    type="text"
                    placeholder="Search or start new chat"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#00a884]/50"
                />
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <SearchIcon />
                </div>
            </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <ul>
            {filteredContacts.map((contact) => (
              <ContactListItem
                key={contact.id}
                contact={contact}
                onClick={() => onSelectContact(contact)}
                isActive={contact.id === activeContactId}
                lastMessage={lastMessages[contact.id] || null}
              />
            ))}
          </ul>
        </div>
    </div>
  );
};

export default ContactList;