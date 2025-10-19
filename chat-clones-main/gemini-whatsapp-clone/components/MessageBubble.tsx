import React, { forwardRef } from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  isSender: boolean;
  isHighlighted: boolean;
}

const ReadReceiptIcon: React.FC<{ status: Message['status'] }> = ({ status }) => {
    if (status === 'sent') {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 inline-block"><path d="M20 6 9 17l-5-5"/></svg>
        );
    }
    if (status === 'read') {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 inline-block"><path d="M20 6 9 17l-5-5"/><path d="m15 6-9 9"/></svg>
        );
    }
    return null;
};


const MessageBubble = forwardRef<HTMLDivElement, MessageBubbleProps>(
  ({ message, isSender, isHighlighted }, ref) => {
    const bubbleClasses = isSender
      ? 'bg-[#d9fdd3] self-end rounded-l-xl rounded-t-xl'
      : 'bg-white self-start rounded-r-xl rounded-t-xl';
    
    const containerClasses = isSender ? 'justify-end' : 'justify-start';

    const formatTimestamp = (timestamp: number): string => {
      const messageDate = new Date(timestamp);
      const today = new Date();
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      const timeOptions: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit' };
      const timeString = messageDate.toLocaleTimeString([], timeOptions);

      if (messageDate.toDateString() === today.toDateString()) {
        return timeString;
      }
      
      if (messageDate.toDateString() === yesterday.toDateString()) {
        return `Yesterday ${timeString}`;
      }

      const dateOptions: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
      const dateString = messageDate.toLocaleDateString([], dateOptions);
      return `${dateString}, ${timeString}`;
    };

    const highlightClass = isHighlighted ? 'ring-2 ring-yellow-300' : '';

    return (
      <div className={`flex ${containerClasses} message-bubble-animate`} ref={ref}>
        <div className={`p-2 px-3 shadow-sm max-w-sm md:max-w-md transition-all duration-300 ${bubbleClasses} ${highlightClass}`}>
          <p className="text-gray-800 break-words" style={{whiteSpace: 'pre-wrap'}}>{message.text}</p>
          <div className="flex justify-end items-center mt-1">
             <p className="text-xs text-gray-400 whitespace-nowrap mr-1">
                {formatTimestamp(message.timestamp)}
             </p>
             {isSender && <ReadReceiptIcon status={message.status} />}
          </div>
        </div>
      </div>
    );
  }
);

export default MessageBubble;