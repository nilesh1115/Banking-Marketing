'use client';

import { useState, useRef, useEffect } from 'react';

const Chatbot = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm Cogni, your banking assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);

  const quickActions = [
    { id: 1, text: 'Check Loan Eligibility' },
    { id: 2, text: 'Track Application' },
    { id: 3, text: 'Apply Now' },
    { id: 4, text: 'Account Balance' },
    { id: 5, text: 'Card Services' },
    { id: 6, text: 'Customer Support' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: inputMessage,
        sender: 'user',
        timestamp: new Date()
      };

      setMessages([...messages, newMessage]);
      setInputMessage('');

      // Simulate bot response
      setTimeout(() => {
        const botResponse = {
          id: messages.length + 2,
          text: "I understand you're asking about: '" + inputMessage + "'. Let me help you with that.",
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
  };

  const handleQuickAction = (action) => {
    const quickActionMessage = {
      id: messages.length + 1,
      text: action.text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages([...messages, quickActionMessage]);

    // Simulate bot response to quick action
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: `Great choice! Let me help you with ${action.text}.`,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[600px] w-[405px] bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden font-sans">
      {/* Navbar */}
      <div className="bg-[#000048] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-xl font-bold tracking-tight">Cogni</h1>
          <div className="ml-2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        </div>
        <button
          onClick={onClose}
          className="text-2xl font-light hover:bg-white/10 rounded-full w-8 h-8 flex items-center justify-center transition-colors duration-200"
          aria-label="Close chatbot"
        >
          ×
        </button>
      </div>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-white">
        <div className="space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.sender === 'bot'
                    ? 'bg-[#F2F4F8] text-gray-800 rounded-tl-sm'
                    : 'bg-[#000048] text-white rounded-tr-sm'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p className={`text-xs mt-1 ${message.sender === 'bot' ? 'text-gray-500' : 'text-blue-200'}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
        <div className="flex flex-wrap gap-2">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={() => handleQuickAction(action)}
              className="px-4 py-2 text-sm text-[#000048] border border-[#000048] rounded-full hover:bg-[#000048] hover:text-white transition-all duration-200 whitespace-nowrap"
            >
              {action.text}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="px-4 py-3 bg-white border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 text-sm border text-gray-500 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#000048]/20 focus:border-[#000048]"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim()}
            className="p-3 bg-[#000048] text-white rounded-full hover:bg-[#000048]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <svg
              className="w-5 h-5 transform rotate-45"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;