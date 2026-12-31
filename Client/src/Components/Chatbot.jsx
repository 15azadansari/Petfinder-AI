import React, { useState } from 'react';
import { useAuthContext } from '../hooks/UseAuthContext'; // adjust path if needed

const Chatbot = () => {
  const { user } = useAuthContext();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! I am PawFinds Assistant. Ask me anything about pets or adoption!',
    },
  ]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const updatedMessages = [...messages, { role: 'user', content: trimmed }];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(user?.token ? { Authorization: `Bearer ${user.token}` } : {}),
        },
        body: JSON.stringify({
          message: trimmed,
          history: messages, // previous turns for context
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response');
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      console.error('Chatbot Error:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: err.message || 'Sorry, something went wrong. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1000 }}>
      {isOpen && (
        <div
          style={{
            width: 320,
            height: 420,
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
            display: 'flex',
            flexDirection: 'column',
            marginBottom: 10,
            overflow: 'hidden',
            border: '1px solid #eee',
          }}
        >
          <div
            style={{
              padding: '12px 16px',
              background: '#ff9800',
              color: '#fff',
              fontWeight: 600,
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <span>PawFinds AI Chat</span>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>

          <div
            style={{
              flex: 1,
              padding: 12,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  background: msg.role === 'user' ? '#ff9800' : '#f1f1f1',
                  color: msg.role === 'user' ? '#fff' : '#222',
                  padding: '8px 12px',
                  borderRadius: 10,
                  maxWidth: '85%',
                  fontSize: 14,
                }}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div style={{ fontSize: 13, color: '#777' }}>Thinking...</div>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              borderTop: '1px solid #eee',
              padding: 8,
              gap: 6,
            }}
          >
            <input
              type="text"
              value={input}
              placeholder="Ask anything..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              style={{
                flex: 1,
                padding: '8px 10px',
                borderRadius: 6,
                border: '1px solid #ccc',
              }}
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              style={{
                padding: '8px 12px',
                background: '#ff9800',
                color: '#fff',
                border: 'none',
                borderRadius: 6,
                cursor: 'pointer',
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        style={{
          float: 'right',
          padding: '12px 18px',
          borderRadius: 30,
          background: '#ff9800',
          color: '#fff',
          border: 'none',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          cursor: 'pointer',
          fontWeight: 600,
        }}
      >
        {isOpen ? 'Close Chat' : 'Chat with AI'}
      </button>
    </div>
  );
};

export default Chatbot;
