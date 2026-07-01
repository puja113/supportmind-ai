import React from 'react'
import { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/chat', {
        message: userMessage
      });

      const data = res.data;
      setMessages(prev => [...prev, {
        role: 'bot',
        text: data.message,
        sources: data.sources,
        ticketId: data.ticketId,
        priority: data.priority
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'bot',
        text: '❌ Something went wrong. Please try again.'
      }]);
    }

    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  return (
    <div className="max-w-2xl mx-auto h-screen flex flex-col bg-gray-100">

      {/* Header */}
      <div className="bg-indigo-600 px-5 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center text-2xl">
            🤖
          </div>
          <div>
            <h2 className="text-white font-semibold text-base">ShopEasy Support</h2>
            <p className="text-indigo-200 text-xs">AI Agent • Online</p>
          </div>
        </div>
        <a href="/admin" className="text-white text-sm bg-white/20 px-3 py-1.5 rounded-lg">
          Admin →
        </a>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] px-4 py-3 text-sm leading-relaxed shadow-sm
                ${msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-2xl rounded-br-sm'
                  : 'bg-white text-gray-800 rounded-2xl rounded-bl-sm'}`}
            >
              <p>{msg.text}</p>

              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-2 pt-2 border-t border-gray-200 text-[11px] text-gray-500">
                  📄 Source: {msg.sources.join(', ')}
                </div>
              )}

              {msg.ticketId && (
                <div className="mt-2 inline-block bg-yellow-100 text-yellow-800 text-[11px] px-2 py-1 rounded-md">
                  🎫 {msg.ticketId} • {msg.priority}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm">
              <p className="text-gray-400 text-sm">🤖 Thinking...</p>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="bg-white p-4 flex gap-2 border-t border-gray-200">
        <input
          className="flex-1 px-4 py-3 rounded-full border border-gray-200 outline-none text-sm"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
        />
        <button
          className="w-11 h-11 bg-indigo-600 text-white rounded-full text-lg disabled:opacity-50"
          onClick={sendMessage}
          disabled={loading}
        >
          {loading ? '...' : '➤'}
        </button>
      </div>
    </div>
  );
};

export default Chat
