import React, { useState } from 'react';
import { Contact, User } from './types';
import { USERS, CONTACTS } from './constants';
import ContactList from './components/ContactList';
import ChatWindow from './components/ChatWindow';
import UserSwitcher from './components/UserSwitcher';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User>(USERS[0]);
  const [activeContact, setActiveContact] = useState<Contact | null>(null);

  return (
    <div className="h-screen w-screen bg-gray-100 flex items-center justify-center p-0 md:p-4">
      <div className="absolute top-0 left-0 w-full h-[127px] bg-[#00a884]"></div>
      <div className="relative w-full h-full md:w-[98%] md:h-[98%] md:max-w-6xl flex shadow-xl z-10">
        <div className="w-full md:w-1/3 border-r border-gray-200 bg-white flex flex-col">
          <UserSwitcher
            users={USERS}
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
          />
          <ContactList
            contacts={CONTACTS.filter(c => c.id !== currentUser.id)}
            onSelectContact={setActiveContact}
            activeContactId={activeContact?.id}
            currentUser={currentUser}
          />
        </div>
        <div className="w-full md:w-2/3 bg-[#e5ddd5] flex flex-col">
          {activeContact ? (
            <ChatWindow
              contact={activeContact}
              currentUser={currentUser}
              key={activeContact.id} // Re-mount component when contact changes
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 bg-[#f0f2f5] p-12">
               <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17.09 4a4.9 4.9 0 0 0-4.09 2.13 4.9 4.9 0 0 0-4.09-2.13A4.91 4.91 0 0 0 2 9.78c0 4.22 3 12.22 6 12.22 1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 1.5 3 2.5"/></svg>
              <h2 className="mt-6 text-3xl font-light text-gray-600">Gemini Chat</h2>
              <p className="mt-2 text-sm max-w-sm">Select a contact to start messaging, or have a conversation with our powerful Gemini AI assistant.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;