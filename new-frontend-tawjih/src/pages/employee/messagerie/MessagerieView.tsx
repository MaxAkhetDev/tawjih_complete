// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { MessageSquare, Send, Search, User } from 'lucide-react';
import { fetchMessages, sendMessage, markMessageAsRead } from '../../../store/slices/messageSlice';

const StudentContact = ({ student, unreadCount, isSelected, onClick }) => (
  <div 
    onClick={onClick}
    className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors ${
      isSelected ? 'bg-blue-50 border-r-2 border-r-blue-500' : ''
    }`}
  >
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <User className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-900">
            {student.prenom} {student.nom}
          </h3>
          <p className="text-xs text-gray-500">{student.email}</p>
        </div>
      </div>
      {unreadCount > 0 && (
        <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {unreadCount}
        </span>
      )}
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
  const { items: messages } = useSelector(state => state.message);
  const { items: etudiants } = useSelector(state => state.etudiant);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    dispatch(fetchMessages());
  }, [dispatch]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedStudent]);

  // Get student conversations with unread counts
  const studentConversations = etudiants.map(student => {
    const studentMessages = messages.filter(m => 
      m.expediteurId === student.id || m.destinataireId === student.id
    );
    const unreadCount = studentMessages.filter(m => !m.lu && m.expediteurId === student.id).length;
    
    return {
      ...student,
      messages: studentMessages,
      unreadCount,
      lastMessage: studentMessages.sort((a, b) => new Date(b.date) - new Date(a.date))[0]
    };
  }).filter(s => s.messages.length > 0);

  // Filter students based on search
  const filteredStudents = studentConversations.filter(student => 
    searchTerm === '' || 
    student.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStudentSelect = (student) => {
    setSelectedStudent(student);
    // Mark messages as read
    student.messages.forEach(message => {
      if (!message.lu && message.expediteurId === student.id) {
        dispatch(markMessageAsRead(message.id));
      }
    });
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedStudent) return;

    const messageData = {
      expediteurId: '2', // Employee ID
      destinataireId: selectedStudent.id,
      expediteurNom: 'Conseiller Premium',
      destinataireNom: `${selectedStudent.prenom} ${selectedStudent.nom}`,
      sujet: 'Réponse de votre conseiller',
      contenu: newMessage,
      threadId: `thread_${selectedStudent.id}`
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

  const selectedStudentMessages = selectedStudent 
    ? selectedStudent.messages.sort((a, b) => new Date(a.date) - new Date(b.date))
    : [];

  return (
    <div className="h-[800px] bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="flex h-full">
        {/* Sidebar */}
        <div className="w-80 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-lg font-semibold text-gray-900 flex items-center mb-3">
              <MessageSquare className="h-5 w-5 mr-2" />
              Messagerie étudiants
            </h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un étudiant..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {filteredStudents.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <MessageSquare className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm">Aucune conversation</p>
              </div>
            ) : (
              filteredStudents
                .sort((a, b) => (b.lastMessage ? new Date(b.lastMessage.date) : 0) - (a.lastMessage ? new Date(a.lastMessage.date) : 0))
                .map((student) => (
                  <StudentContact
                    key={student.id}
                    student={student}
                    unreadCount={student.unreadCount}
                    isSelected={selectedStudent?.id === student.id}
                    onClick={() => handleStudentSelect(student)}
                  />
                ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedStudent ? (
            <>
              {/* Header */}
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-medium text-gray-900">
                      {selectedStudent.prenom} {selectedStudent.nom}
                    </h2>
                    <p className="text-sm text-gray-600">{selectedStudent.email}</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4">
                {selectedStudentMessages.map((message) => (
                  <MessageBubble
                    key={message.id}
                    message={message}
                    isOwn={message.expediteurNom === 'Conseiller Premium'}
                  />
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-end space-x-2">
                  <div className="flex-1">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Tapez votre réponse..."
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
                  Sélectionnez un étudiant
                </h3>
                <p className="text-gray-600">
                  Choisissez un étudiant pour commencer la conversation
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