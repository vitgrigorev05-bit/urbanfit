import { useState, useEffect, useRef } from 'react';
import { Send, Smile, Phone, Video, ArrowLeft, Calendar, MapPin, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { trainerAutoResponses } from '../data/mockData';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

export function ChatScreen({ trainer, onBack }) {
  const { chats, sendMessage } = useApp();
  const [messageText, setMessageText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  
  const trainerMessages = chats[trainer.id] || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [trainerMessages]);

  const generateAutoResponse = (clientMessage) => {
    const lowerMessage = clientMessage.toLowerCase();
    let responses = trainerAutoResponses.greeting;

    if (lowerMessage.includes('привет') || lowerMessage.includes('здравствуй')) {
      responses = trainerAutoResponses.greeting;
    } else if (lowerMessage.includes('время') || lowerMessage.includes('когда') || lowerMessage.includes('заброн')) {
      responses = trainerAutoResponses.scheduling;
    } else if (lowerMessage.includes('цена') || lowerMessage.includes('стоим') || lowerMessage.includes('руб')) {
      responses = trainerAutoResponses.pricing.map(r => 
        r.replace('{price}', trainer.price.toString())
      );
    } else if (lowerMessage.includes('цель') || lowerMessage.includes('хочу') || lowerMessage.includes('планирую')) {
      responses = trainerAutoResponses.motivation;
    } else if (lowerMessage.includes('подтвер') || lowerMessage.includes('да') || lowerMessage.includes('ок')) {
      responses = trainerAutoResponses.confirmation;
    } else if (lowerMessage.includes('погод') || lowerMessage.includes('дожд') || lowerMessage.includes('ветер')) {
      responses = trainerAutoResponses.weather;
    }

    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSend = () => {
    if (!messageText.trim()) return;

    sendMessage(trainer.id, messageText, 'client');
    setMessageText('');
    setIsTyping(true);

    // Имитация ответа тренера
    setTimeout(() => {
      const autoResponse = generateAutoResponse(messageText);
      sendMessage(trainer.id, autoResponse, 'trainer');
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const emojis = ['💪', '🔥', '👍', '👌', '💯', '🙏', '😊', '👋', '🎉', '⭐', '🏆', '💪🏻', '🥊', '🧘', '🏃', '🤸'];

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('ru-RU', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="chat-container">
      {/* Chat Header */}
      <div className="header" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button className="icon-btn" onClick={onBack}>
            <ArrowLeft size={20} />
          </button>
          <img 
            src={trainer.photo} 
            alt={trainer.name}
            style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border-color)' }}
          />
          <div>
            <div style={{ fontWeight: '600', fontSize: '15px' }}>{trainer.name}</div>
            <div style={{ fontSize: '12px', color: trainer.status === 'online' ? 'var(--success-color)' : 'var(--text-muted)' }}>
              {trainer.status === 'online' ? '● Онлайн' : '○ Оффлайн'}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="icon-btn">
            <Phone size={18} />
          </button>
          <button className="icon-btn">
            <Video size={18} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {trainerMessages.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">💬</div>
            <div className="empty-state-title">Начните чат с тренером</div>
            <div className="empty-state-text">
              Напишите первое сообщение и обсудите детали тренировки
            </div>
          </div>
        )}
        
        {trainerMessages.map(message => {
          if (message.isSystem) {
            return (
              <div key={message.id} className="message system">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Calendar size={16} />
                  <span style={{ fontWeight: '600' }}>Запланированная тренировка</span>
                </div>
                <div style={{ fontSize: '13px', lineHeight: '1.6' }}>
                  {message.text.split('\n').map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              </div>
            );
          }
          
          return (
            <div 
              key={message.id} 
              className={`message ${message.sender}`}
            >
              {message.text}
              <div className="message-time">{formatTime(message.timestamp)}</div>
            </div>
          );
        })}
        
        {isTyping && (
          <div className="message trainer">
            <div style={{ display: 'flex', gap: '4px', padding: '8px 0' }}>
              <span style={{ animation: 'bounce 0.6s infinite', color: 'var(--text-muted)' }}>●</span>
              <span style={{ animation: 'bounce 0.6s infinite 0.2s', color: 'var(--text-muted)' }}>●</span>
              <span style={{ animation: 'bounce 0.6s infinite 0.4s', color: 'var(--text-muted)' }}>●</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Emoji Picker */}
      <div className="emoji-picker">
        {emojis.map(emoji => (
          <button 
            key={emoji}
            className="emoji-btn"
            onClick={() => setMessageText(prev => prev + emoji)}
          >
            {emoji}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="chat-input-container">
        <button className="icon-btn" style={{ borderRadius: '50%', background: 'var(--bg-secondary)' }}>
          <Smile size={20} />
        </button>
        <input
          type="text"
          className="chat-input"
          placeholder="Напишите сообщение..."
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button 
          className="chat-send-btn"
          onClick={handleSend}
          disabled={!messageText.trim()}
          style={{ opacity: messageText.trim() ? 1 : 0.5 }}
        >
          <Send size={20} />
        </button>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
      `}</style>
    </div>
  );
}

export function ChatListItem({ trainer, lastMessage, unreadCount, onClick }) {
  const formatTime = (date) => {
    const now = new Date();
    const msgDate = new Date(date);
    const diff = now - msgDate;
    
    if (diff < 86400000) {
      return msgDate.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    } else if (diff < 604800000) {
      return msgDate.toLocaleDateString('ru-RU', { weekday: 'short' });
    } else {
      return msgDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
    }
  };

  return (
    <div className="card" onClick={onClick} style={{ cursor: 'pointer', padding: '12px 16px' }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <div style={{ position: 'relative' }}>
          <img 
            src={trainer.photo} 
            alt={trainer.name}
            style={{ width: '54px', height: '54px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border-color)' }}
          />
          <div 
            className={`trainer-status ${trainer.status}`}
            style={{ position: 'absolute', bottom: '2px', right: '2px', width: '12px', height: '12px', border: '2px solid var(--bg-card)' }}
          />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: '600', fontSize: '15px' }}>{trainer.name}</span>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {lastMessage ? formatTime(lastMessage.timestamp) : ''}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '240px' }}>
              {lastMessage && !lastMessage.isSystem ? lastMessage.text : lastMessage ? '📅 Тренировка запланирована' : 'Начните чат'}
            </span>
            {unreadCount > 0 && (
              <span style={{ 
                background: 'var(--primary-gradient)', 
                color: 'white', 
                fontSize: '11px', 
                padding: '2px 8px', 
                borderRadius: '10px',
                fontWeight: '600'
              }}>
                {unreadCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
