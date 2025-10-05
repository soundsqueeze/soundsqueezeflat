import React, { useState } from 'react';
import './App.css';
import Layout from './Layout';
import Header from './Header';

function MessagesNotifications() {
  // eslint-disable-next-line no-unused-vars
  const [selectedChat, setSelectedChat] = useState('tour-manager');
  const [messageInput, setMessageInput] = useState('');

  const recentChats = [
    {
      id: 'tour-manager',
      name: 'Tour Manager',
      lastMessage: 'Venue confirmation received...',
      isActive: true
    },
    {
      id: 'sound-engineer',
      name: 'Sound Engineer',
      lastMessage: 'Equipment list updated.',
      isActive: false
    },
    {
      id: 'venue-coordinator',
      name: 'Venue Coordinator',
      lastMessage: 'Schedule for tomorrow...',
      isActive: false
    }
  ];

  const chatMessages = [
    {
      id: 1,
      sender: 'tour-manager',
      message: 'Venue confirmation received for Madison Square Garden. All technical requirements have been approved.',
      timestamp: '10:30 AM',
      isIncoming: true
    },
    {
      id: 2,
      sender: 'user',
      message: 'Great! Have they confirmed the sound check timing?',
      timestamp: '10:32 AM',
      isIncoming: false
    },
    {
      id: 3,
      sender: 'tour-manager',
      message: 'Yes, sound check is scheduled for 4 PM. I\'ve attached the full schedule below.',
      timestamp: '10:35 AM',
      isIncoming: true,
      attachment: {
        name: 'MSG_Schedule.pdf',
        type: 'document'
      }
    }
  ];


  const handleChatSelect = (chatId) => {
    setSelectedChat(chatId);
    console.log('Chat selected:', chatId);
  };

  const handleStartNewChat = () => {
    console.log('Start new chat clicked');
    alert('Starting new chat');
  };

  const handleMessageInputChange = (e) => {
    setMessageInput(e.target.value);
  };

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      console.log('Sending message:', messageInput);
      alert(`Sending message: ${messageInput}`);
      setMessageInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handlePhoneCall = () => {
    console.log('Phone call clicked');
    alert('Starting phone call');
  };

  const handleVideoCall = () => {
    console.log('Video call clicked');
    alert('Starting video call');
  };

  const handleChatMenu = () => {
    console.log('Chat menu clicked');
    alert('Opening chat menu');
  };

  const handleAttachment = () => {
    console.log('Attachment clicked');
    alert('Opening file attachment');
  };

  return (
    <Layout>
      <Header title="Messages & Notifications" />

        {/* Messages Layout */}
        <div className="messages-layout">
          {/* Left Panel - Recent Messages */}
          <div className="recent-messages-panel">
            <div className="panel-header">
              <h3 className="panel-title">Recent Messages</h3>
              <button className="start-new-chat-btn" onClick={handleStartNewChat}>
                <span className="btn-icon">+</span>
                Start New Chat
              </button>
            </div>

            <div className="chat-list">
              {recentChats.map((chat) => (
                <div
                  key={chat.id}
                  className={`chat-item ${chat.isActive ? 'active' : ''}`}
                  onClick={() => handleChatSelect(chat.id)}
                >
                  <div className="chat-avatar">
                    <span className="avatar-icon">👤</span>
                  </div>
                  <div className="chat-info">
                    <h4 className="chat-name">{chat.name}</h4>
                    <p className="chat-preview">{chat.lastMessage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel - Active Chat */}
          <div className="active-chat-panel">
            {/* Chat Header */}
            <div className="chat-header">
              <div className="chat-user-info">
                <div className="chat-avatar">
                  <span className="avatar-icon">👤</span>
                </div>
                <div className="user-details">
                  <h4 className="user-name">Tour Manager</h4>
                  <p className="user-status">Online</p>
                </div>
              </div>
              <div className="chat-actions">
                <button className="action-btn" onClick={handlePhoneCall}>
                  <span className="action-icon">📞</span>
                </button>
                <button className="action-btn" onClick={handleVideoCall}>
                  <span className="action-icon">📹</span>
                </button>
                <button className="action-btn" onClick={handleChatMenu}>
                  <span className="action-icon">⋮</span>
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="chat-messages">
              {chatMessages.map((msg) => (
                <div key={msg.id} className={`message ${msg.isIncoming ? 'incoming' : 'outgoing'}`}>
                  {msg.isIncoming && (
                    <div className="message-avatar">
                      <span className="avatar-icon">👤</span>
                    </div>
                  )}
                  <div className="message-content">
                    <div className="message-bubble">
                      <p className="message-text">{msg.message}</p>
                      {msg.attachment && (
                        <div className="message-attachment">
                          <span className="attachment-icon">📄</span>
                          <span className="attachment-name">{msg.attachment.name}</span>
                        </div>
                      )}
                    </div>
                    <span className="message-time">{msg.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="message-input-container">
              <button className="attachment-btn" onClick={handleAttachment}>
                <span className="attachment-icon">📎</span>
              </button>
              <input
                type="text"
                placeholder="Type your message..."
                value={messageInput}
                onChange={handleMessageInputChange}
                onKeyPress={handleKeyPress}
                className="message-input"
              />
              <button className="send-btn" onClick={handleSendMessage}>
                <span className="send-icon">✈️</span>
              </button>
            </div>
          </div>
        </div>
    </Layout>
  );
}

export default MessagesNotifications;
