import React, { useState } from 'react';
import { Contact } from '../types';

// Icons
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 w-5 h-5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 w-5 h-5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const ChevronUpIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 w-5 h-5"><polyline points="18 15 12 9 6 15"></polyline></svg>;
const ChevronDownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 w-5 h-5"><polyline points="6 9 12 15 18 9"></polyline></svg>;
const MoreIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 w-5 h-5"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>;


interface ChatHeaderProps {
  contact: Contact;
  onSearch: (query: string) => void;
  onNavigate: (direction: 'next' | 'prev') => void;
  onCloseSearch: () => void;
  searchResultCount: number;
  currentSearchResultIndex: number;
  isContactTyping?: boolean;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ 
    contact, 
    onSearch, 
    onNavigate, 
    onCloseSearch, 
    searchResultCount, 
    currentSearchResultIndex,
    isContactTyping
}) => {
  const [isSearching, setIsSearching] = useState(false);
  const [query, setQuery] = useState('');

  const handleSearchClick = () => {
    setIsSearching(true);
  };

  const handleCloseClick = () => {
    setIsSearching(false);
    setQuery('');
    onCloseSearch();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    onSearch(newQuery);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        if (searchResultCount > 0) {
            onNavigate(e.shiftKey ? 'prev' : 'next');
        }
    }
  };

  return (
    <div className="flex items-center p-3 bg-[#f0f2f5] border-b border-gray-200">
      <div className="flex items-center flex-1 min-w-0">
        <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full mr-4" />
        <div className={`transition-opacity duration-300 ${isSearching ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <p className="font-semibold text-gray-800 truncate">{contact.name}</p>
          {isContactTyping ? (
            <p className="text-xs text-[#00a884] font-semibold animate-pulse">typing...</p>
          ) : (
            <p className="text-xs text-gray-500">online</p>
          )}
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        {isSearching ? (
          <div className="flex items-center bg-white rounded-lg border px-2 shadow-sm">
            <input 
              type="text" 
              placeholder="Search..." 
              value={query}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              className="bg-transparent outline-none p-1 text-sm w-32 md:w-40" 
              autoFocus
            />
            {query && (
                <>
                    <span className="text-xs text-gray-500 whitespace-nowrap px-2">
                        {searchResultCount > 0 ? `${currentSearchResultIndex + 1} of ${searchResultCount}` : '0 results'}
                    </span>
                    <button onClick={() => onNavigate('prev')} disabled={searchResultCount === 0} className="p-1 disabled:opacity-50 rounded-full hover:bg-gray-100">
                        <ChevronUpIcon />
                    </button>
                    <button onClick={() => onNavigate('next')} disabled={searchResultCount === 0} className="p-1 disabled:opacity-50 rounded-full hover:bg-gray-100">
                        <ChevronDownIcon />
                    </button>
                </>
            )}
            <button onClick={handleCloseClick} className="p-1 rounded-full hover:bg-gray-100">
              <CloseIcon />
            </button>
          </div>
        ) : (
          <>
            <button onClick={handleSearchClick} className="p-2 rounded-full hover:bg-gray-200">
                <SearchIcon />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-200">
                <MoreIcon />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ChatHeader;