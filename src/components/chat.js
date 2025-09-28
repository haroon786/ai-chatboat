import React, { useRef, useEffect } from 'react';
import Markdown from 'react-markdown';
import './chat.css';

const Chat = ({ message }) => {
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      // Use requestAnimationFrame for smoother scroll
      window.requestAnimationFrame(() => {
        chatEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
      });
    }
  }, [message]);

  return (
    <div className="chat-window">
      {message.map((msg, idx) => (
        <div
          key={idx}
          className={`chat-message ${msg.role === 'bot' ? 'bot' : 'user'}`}
        >
          <div className="chat-bubble">
            {/* Removed bot prefix for cleaner look */}
            <span className="chat-content"><Markdown>{msg.content}</Markdown></span>
          </div>
        </div>
      ))}
      <div ref={chatEndRef} />
    </div>
  );
};

export default Chat;
