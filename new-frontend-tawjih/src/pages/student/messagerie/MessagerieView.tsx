// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { MessageSquare, Send, Search, Paperclip, MoreVertical } from 'lucide-react';
import { fetchMessages, sendMessage, markMessageAsRead } from '../../../store/slices/messageSlice';

const MessageThread = ({ thread, isSelected, onClick }) => (
  <div 
    onClick={onClick}
    className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors ${
      isSelected ? 'bg-blue-50 border-r-2 border-r-blue-500' : ''
    }`}
  >
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <h3 className="text-sm font-medium text-gray-900">
            {thread[0].expediteurNom === 'Ahmed Bennani' ? thread[0].destinataireNom : thread[0].expediteurNom}
          </h3>
          {thread.some(m => !m.lu) && (
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
          )}
        </div>
        <p className="text-sm text-gray-600 truncate mt-1">
          {thread[0].sujet}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {new Date(thread[0].date).toLocaleDateString('fr-FR')}
        </p>
      </div>
      <div className="text-xs text-gray-400">
        {thread.length > 1 && `${thread.length} messages`}
      </div>
    </div>
  </div>
);

const MessageBubble = ({ message, isOwn }) => (
  <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-4`}>
    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
      isOwn 
        ? 'bg-primary text-white' 
        : 'bg-gray-100 text-gray-900'
    }`}>
      <p className="text-sm">{message.contenu}</p>
      <p className={`text-xs mt-1 ${
        isOwn ? 'text-blue-100' : 'text-gray-500'
      }`}>
        {new Date(message.date).toLocaleTimeString('fr-FR', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })}
      </p>
    </div>
  </div>
);

const MessagerieView = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.message);
  const [selectedThread, setSelectedThread] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    dispatch(fetchMessages());
  }, [dispatch]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedThread]);

  // Group messages by thread
  const threads = items.reduce((acc, message) => {
    const threadId = message.threadId;
    if (!acc[threadId]) {
      acc[threadId] = [];
    }
    acc[threadId].push(message);
    return acc;
  }, {});

  // Sort threads by latest message
  const sortedThreads = Object.values(threads).sort((a, b) => 
    new Date(b[0].date) - new Date(a[0].date)
  );

  // Filter threads based on search
  const filteredThreads = sortedThreads.filter(thread => 
    searchTerm === '' || 
    thread[0].sujet.toLowerCase().includes(searchTerm.toLowerCase()) ||
    thread[0].expediteurNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    thread[0].destinataireNom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleThreadSelect = (thread) => {
    setSelectedThread(thread);
    // Mark messages as read
    thread.forEach(message => {
      if (!message.lu && message.expediteurNom !== 'Ahmed Bennani') {
        dispatch(markMessageAsRead(message.id));
      }
    });
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedThread) return;

    const messageData = {
      expediteurId: '1',
      destinataireId: '2',
      expediteurNom: 'Ahmed Bennani',
      destinataireNom: 'Conseiller Premium',
      sujet: `Re: ${selectedThread[0].sujet}`,
      contenu: newMessage,
      threadId: selectedThread[0].threadId
    };

    try {
      await dispatch(sendMessage(messageData)).unwrap();
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-[800px] bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="flex h-full">
        {/* Sidebar */}
        <div className="w-80 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-lg font-semibold text-gray-900 flex items-center mb-3">
              <MessageSquare className="h-5 w-5 mr-2" />
              Messagerie
            </h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher une conversation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {filteredThreads.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <MessageSquare className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm">Aucune conversation</p>
              </div>
            ) : (
              filteredThreads.map((thread, index) => (
                <MessageThread
                  key={index}
                  thread={thread}
                  isSelected={selectedThread === thread}
                  onClick={() => handleThreadSelect(thread)}
                />
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedThread ? (
            <>
              {/* Header */}
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-medium text-gray-900">
                      {selectedThread[0].expediteurNom === 'Ahmed Bennani' 
                        ? selectedThread[0].destinataireNom 
                        : selectedThread[0].expediteurNom}
                    </h2>
                    <p className="text-sm text-gray-600">{selectedThread[0].sujet}</p>
                  </div>
                  <button className="p-2 hover:bg-gray-200 rounded-md transition-colors">
                    <MoreVertical className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4">
                {selectedThread
                  .sort((a, b) => new Date(a.date) - new Date(b.date))
                  .map((message) => (
                    <MessageBubble
                      key={message.id}
                      message={message}
                      isOwn={message.expediteurNom === 'Ahmed Bennani'}
                    />
                  ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-end space-x-2">
                  <button className="p-2 hover:bg-gray-200 rounded-md transition-colors">
                    <Paperclip className="h-4 w-4 text-gray-600" />
                  </button>
                  <div className="flex-1">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Tapez votre message..."
                      rows="2"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    />
                  </div>
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="p-2 bg-primary text-white rounded-md hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Sélectionnez une conversation
                </h3>
                <p className="text-gray-600">
                  Choisissez une conversation pour commencer à chatter
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagerieView;