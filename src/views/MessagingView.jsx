import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import {
  Search,
  Send,
  Image,
  Paperclip,
  Smile,
  Mic,
  Phone,
  Video,
  MoreVertical,
  CheckCheck,
  User,
  Users,
  Sparkles,
} from 'lucide-react';

export const MessagingView = () => {
  const { user } = useAuth();
  const {
    conversations,
    activeConvId,
    setActiveConvId,
    sendMessage,
    viewStudentProfile,
    allStudents,
    addToast,
  } = useApp();

  const [messageText, setMessageText] = useState('');
  const [searchConv, setSearchConv] = useState('');
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);

  const activeConversation = conversations.find((c) => c.id === activeConvId) || conversations[0];

  const filteredConversations = conversations.filter((c) =>
    c.name.toLowerCase().includes(searchConv.toLowerCase())
  );

  const handleSend = (e) => {
    e?.preventDefault();
    if (!messageText.trim()) return;
    sendMessage(activeConversation.id, messageText.trim());
    setMessageText('');
  };

  const handleSendSampleImage = () => {
    const sampleImgs = [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&auto=format&fit=crop&q=80',
    ];
    const picked = sampleImgs[Math.floor(Math.random() * sampleImgs.length)];
    sendMessage(activeConversation.id, 'Shared an item photo', { type: 'image', url: picked });
    addToast({ type: 'info', message: 'Photo attachment sent!' });
  };

  const handleVoiceNote = () => {
    if (!isRecordingVoice) {
      setIsRecordingVoice(true);
      setTimeout(() => {
        setIsRecordingVoice(false);
        sendMessage(activeConversation.id, '🎤 Voice Note (0:14)', { type: 'audio', duration: '0:14' });
        addToast({ type: 'success', message: 'Voice message delivered' });
      }, 1500);
    }
  };

  return (
    <div
      className="glass-panel"
      style={{
        height: 'calc(100vh - var(--nav-height) - 48px)',
        display: 'grid',
        gridTemplateColumns: '320px 1fr',
        background: 'var(--bg-secondary)',
        overflow: 'hidden',
      }}
    >
      {/* 1. Conversations Sidebar */}
      <div
        style={{
          borderRight: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          background: 'var(--bg-primary)',
        }}
      >
        {/* Header */}
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Campus Chat</h3>
            <span className="badge badge-blue">{conversations.length} active</span>
          </div>

          <div style={{ position: 'relative' }}>
            <Search size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={searchConv}
              onChange={(e) => setSearchConv(e.target.value)}
              placeholder="Search conversations..."
              style={{ width: '100%', paddingLeft: '32px', fontSize: '0.82rem', padding: '7px 10px 7px 32px' }}
            />
          </div>
        </div>

        {/* Conversation List */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {filteredConversations.map((conv) => {
            const isActive = conv.id === activeConvId;
            return (
              <div
                key={conv.id}
                onClick={() => setActiveConvId(conv.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  cursor: 'pointer',
                  background: isActive ? 'var(--bg-secondary)' : 'transparent',
                  borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
                  transition: 'background var(--transition-fast)',
                }}
              >
                <div style={{ position: 'relative' }}>
                  <img
                    src={conv.avatar}
                    alt={conv.name}
                    style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  {conv.isOnline && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        right: 0,
                        width: '11px',
                        height: '11px',
                        borderRadius: '50%',
                        background: '#10b981',
                        border: '2px solid var(--bg-primary)',
                      }}
                    />
                  )}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div
                      style={{
                        fontSize: '0.86rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {conv.name}
                    </div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {conv.lastTime}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      marginTop: '2px',
                    }}
                  >
                    {conv.lastMessage}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Active Chat Area */}
      {activeConversation ? (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* Chat Header */}
          <div
            style={{
              padding: '14px 20px',
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'var(--bg-secondary)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img
                src={activeConversation.avatar}
                alt={activeConversation.name}
                style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>
                  {activeConversation.name}
                </div>
                <div style={{ fontSize: '0.74rem', color: activeConversation.isOnline ? '#10b981' : 'var(--text-muted)' }}>
                  {activeConversation.isOnline ? 'Online now • Delta Campus Network' : 'Offline'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                onClick={() => addToast({ type: 'info', message: 'Voice calling will be available in the next upgrade' })}
                style={{ color: 'var(--text-secondary)', padding: '8px', borderRadius: '50%', background: 'var(--bg-tertiary)' }}
                title="Voice Call"
              >
                <Phone size={16} />
              </button>
              <button
                onClick={() => addToast({ type: 'info', message: 'Video conferencing will be available in the next upgrade' })}
                style={{ color: 'var(--text-secondary)', padding: '8px', borderRadius: '50%', background: 'var(--bg-tertiary)' }}
                title="Video Call"
              >
                <Video size={16} />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div
            style={{
              flex: 1,
              padding: '20px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              background: 'radial-gradient(circle at 50% 50%, rgba(58, 134, 255, 0.03) 0%, rgba(8, 12, 22, 0) 100%)',
            }}
          >
            <div style={{ textAlign: 'center', margin: '8px 0' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  background: 'var(--bg-tertiary)',
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-full)',
                }}
              >
                Encrypted Peer-to-Peer Campus Channel
              </span>
            </div>

            {activeConversation.messages.map((msg) => {
              const isMe = msg.isMe;
              return (
                <div
                  key={msg.id}
                  style={{
                    display: 'flex',
                    justifyContent: isMe ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div
                    style={{
                      maxWidth: '70%',
                      padding: '10px 14px',
                      borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      background: isMe ? 'var(--grad-primary)' : 'var(--bg-tertiary)',
                      color: isMe ? '#ffffff' : 'var(--text-primary)',
                      boxShadow: 'var(--shadow-sm)',
                    }}
                  >
                    {msg.senderName && !isMe && (
                      <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '2px' }}>
                        {msg.senderName}
                      </div>
                    )}

                    <div style={{ fontSize: '0.88rem', lineHeight: 1.4 }}>{msg.text}</div>

                    {msg.attachment?.type === 'image' && (
                      <img
                        src={msg.attachment.url}
                        alt="attachment"
                        style={{ marginTop: '8px', maxWidth: '100%', borderRadius: '8px' }}
                      />
                    )}

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: '4px',
                        fontSize: '0.68rem',
                        marginTop: '4px',
                        opacity: 0.8,
                      }}
                    >
                      <span>{msg.time}</span>
                      {isMe && <CheckCheck size={12} />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message Input Bar */}
          <form
            onSubmit={handleSend}
            style={{
              padding: '14px 20px',
              borderTop: '1px solid var(--border-color)',
              background: 'var(--bg-secondary)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <button
              type="button"
              onClick={handleSendSampleImage}
              style={{ color: 'var(--text-secondary)', padding: '6px' }}
              title="Attach Product Photo"
            >
              <Image size={19} />
            </button>

            <button
              type="button"
              onClick={handleVoiceNote}
              style={{
                color: isRecordingVoice ? '#ef4444' : 'var(--text-secondary)',
                padding: '6px',
                animation: isRecordingVoice ? 'skeletonPulse 0.5s infinite' : 'none',
              }}
              title="Record Voice Note"
            >
              <Mic size={19} />
            </button>

            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder={isRecordingVoice ? 'Recording voice note... (Release to send)' : 'Type a campus message...'}
              style={{ flex: 1, fontSize: '0.88rem' }}
            />

            <button
              type="submit"
              className="btn-primary"
              style={{ padding: '9px 18px', borderRadius: 'var(--radius-full)' }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
          Select a conversation from the left to start chatting
        </div>
      )}
    </div>
  );
};
