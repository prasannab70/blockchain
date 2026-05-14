import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useAuth, API } from '../context/AuthContext';
import { io } from 'socket.io-client';

const ROLE_COLORS = {
  admin:       'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  coordinator: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  ngo:         'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300',
  hospital:    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  worker:      'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  volunteer:   'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
};

function formatTime(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function TeamChat() {
  const { user, token } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Fetch chat history
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/chat/${user.zone}`);
        setMessages(res.data.messages || []);
      } catch (err) {
        console.error('Failed to load chat history:', err.message);
      } finally {
        setLoading(false);
      }
    };
    if (user?.zone) fetchHistory();
  }, [user?.zone]);

  // Scroll to bottom when messages change
  useEffect(() => { scrollToBottom(); }, [messages, scrollToBottom]);

  // Connect socket for real-time chat
  useEffect(() => {
    if (!token || !user?.zone) return;

    const socket = io('/', { auth: { token }, transports: ['websocket', 'polling'] });
    socketRef.current = socket;

    socket.on('connect', () => {
      setConnected(true);
      socket.emit('join_room', { zone: user.zone });
    });

    socket.on('disconnect', () => setConnected(false));

    socket.on('receive_message', (msg) => {
      setMessages(prev => {
        // Avoid duplicates
        if (prev.some(m => m._id === msg._id)) return prev;
        return [...prev, msg];
      });
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [token, user?.zone]);

  // Send message via socket
  const sendMessage = () => {
    if (!input.trim() || !socketRef.current) return;
    socketRef.current.emit('send_message', {
      message: input.trim(),
      zone: user.zone,
    });
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 8rem)' }}>
      {/* Header */}
      <div className="mb-4">
        <h1 className="page-header">💬 Team Chat</h1>
        <p className="page-subheader">
          Zone: {user?.zone} ·{' '}
          <span className={connected ? 'text-green-500' : 'text-orange-500'}>
            {connected ? '🟢 Connected' : '🔴 Disconnected'}
          </span>
        </p>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto rounded-2xl bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-700 p-4 space-y-3">
        {loading ? (
          <div className="flex justify-center py-16"><span className="spinner spinner-lg border-brand-500" /></div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-2">
            <span className="text-5xl">💬</span>
            <p className="text-sm">No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isOwn = msg.senderId === user._id;
            const roleCls = ROLE_COLORS[msg.senderRole] || ROLE_COLORS.worker;

            return (
              <div key={msg._id || idx} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] ${isOwn ? 'order-1' : ''}`}>
                  {/* Name + role badge */}
                  {!isOwn && (
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{msg.senderName}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${roleCls}`}>{msg.senderRole}</span>
                    </div>
                  )}
                  {/* Message bubble */}
                  <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    isOwn
                      ? 'bg-brand-500 text-white rounded-br-md'
                      : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 rounded-bl-md'
                  }`}>
                    {msg.message}
                  </div>
                  {/* Timestamp */}
                  <div className={`text-[10px] text-gray-400 mt-0.5 ${isOwn ? 'text-right' : ''}`}>
                    {msg.timestamp ? formatTime(msg.timestamp) : ''}
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="mt-3 flex gap-2">
        <input
          id="chat-input"
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1"
          autoComplete="off"
        />
        <button
          id="chat-send"
          onClick={sendMessage}
          disabled={!input.trim() || !connected}
          className="btn-primary px-6"
        >
          Send
        </button>
      </div>
    </div>
  );
}
