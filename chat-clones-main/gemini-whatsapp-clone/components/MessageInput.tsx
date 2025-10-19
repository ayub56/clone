import React, { useState } from 'react';

interface MessageInputProps {
  onSendMessage: (text: string) => void;
  onTyping: () => void;
}

const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0" strokeLinecap="round" strokeLinejoin="round" className="text-white h-6 w-6"><path d="M3.478 2.405a.75.75 0 0 0-.926.94l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.405Z" /></svg>
);

const EmojiIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
);

const AttachmentIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 rotate-45"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>
);


const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, onTyping }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSendMessage(text);
    setText('');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    if (e.target.value.trim()) {
        onTyping();
    }
  };

  return (
    <div className="p-3 bg-[#f0f2f5] border-t border-gray-200">
      <form onSubmit={handleSubmit} className="flex items-center space-x-3">
        <button type="button" className="p-2 rounded-full text-gray-500 hover:bg-gray-200 transition-colors">
            <EmojiIcon />
        </button>
        <button type="button" className="p-2 rounded-full text-gray-500 hover:bg-gray-200 transition-colors">
            <AttachmentIcon />
        </button>
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Type a message"
          className="flex-1 p-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#00a884]/80"
          autoComplete="off"
        />
        <button
          type="submit"
          className="w-12 h-12 flex items-center justify-center bg-[#00a884] rounded-full text-white hover:bg-[#00876b] transition-transform duration-200 ease-in-out hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00a884] disabled:bg-gray-400 disabled:hover:scale-100"
          disabled={!text.trim()}
        >
          <SendIcon />
        </button>
      </form>
    </div>
  );
};

export default MessageInput;