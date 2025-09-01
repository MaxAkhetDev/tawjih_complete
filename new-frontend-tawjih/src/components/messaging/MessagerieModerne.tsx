import React, { useState, useRef, useEffect } from 'react';
import { useMessaging } from '../../hooks/useMessaging';
import { Card } from '../ui/card';
import { Button } from '../ui/Button';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { 
  Send, 
  MessageCircle, 
  Users, 
  Search, 
  MoreVertical, 
  Trash2,
  User,
  Crown,
  CheckCheck,
  Check
} from 'lucide-react';
import { formatUserName, getUserInitial, getRoleDisplayName } from '../../utils/messagingHelpers';

interface MessageriModerneProps {
  userRole: string;
  userId: number;
}

export const MessagerieModerne: React.FC<MessageriModerneProps> = ({ userRole, userId }) => {
  const {
    contacts,
    counselor,
    selectedContact,
    conversationMessages,
    unreadCount,
    isLoadingContacts,
    isLoadingConversation,
    isSendingMessage,
    sendMessage,
    sendBroadcast,
    selectContact,
    markMessageAsRead,
    deleteMessage,
    canSendBroadcast,
    canMessageAnyone,
    isStudent
  } = useMessaging(userRole, userId);

  const [messageContent, setMessageContent] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [selectedRecipients, setSelectedRecipients] = useState<number[]>([]);
  const [broadcastContent, setBroadcastContent] = useState('');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  // Scroll automatique vers le bas
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationMessages]);

  // Filtrer les contacts selon le terme de recherche
  const filteredContacts = contacts.filter(contact =>
    formatUserName(contact).toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Déterminer si on doit afficher le rôle d'un contact
  const shouldShowRole = (contactRole: string) => {
    // Les employés/secrétaires/admins voient seulement le rôle "étudiant"
    // Les étudiants ne voient aucun rôle
    if (isStudent) {
      return false; // Les étudiants ne voient jamais les rôles
    }
    
    // Les non-étudiants voient seulement le rôle des étudiants
    return contactRole === 'etudiant';
  };

  // Gérer l'envoi de message
  const handleSendMessage = async () => {
    if (!messageContent.trim()) return;

    let success = false;
    
    if (selectedContact) {
      // Tous les utilisateurs → contact sélectionné
      success = await sendMessage(messageContent, selectedContact.id);
    } else if (isStudent && counselor) {
      // Fallback pour étudiant si aucun contact sélectionné mais conseiller disponible
      success = await sendMessage(messageContent, counselor.id);
    }

    if (success) {
      setMessageContent('');
      messageInputRef.current?.focus();
    }
  };

  // Gérer l'envoi de broadcast
  const handleSendBroadcast = async () => {
    if (!broadcastContent.trim() || selectedRecipients.length === 0) return;

    const success = await sendBroadcast(broadcastContent, selectedRecipients);
    
    if (success) {
      setBroadcastContent('');
      setSelectedRecipients([]);
      setShowBroadcastModal(false);
    }
  };

  // Gérer la sélection d'un contact
  const handleSelectContact = (contact: any) => {
    selectContact(contact);
    
    // Marquer les messages non lus comme lus
    conversationMessages
      .filter(msg => !msg.is_read && msg.sender_id !== userId)
      .forEach(msg => markMessageAsRead(msg.id));
  };

  // Obtenir l'icône de rôle
  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Crown className="w-4 h-4 text-yellow-500" />;
      case 'secretaire':
        return <Users className="w-4 h-4 text-blue-500" />;
      case 'employee':
        return <User className="w-4 h-4 text-green-500" />;
      default:
        return <User className="w-4 h-4 text-gray-500" />;
    }
  };

  // Obtenir la couleur du badge de rôle
  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-yellow-100 text-yellow-800';
      case 'secretaire':
        return 'bg-blue-100 text-blue-800';
      case 'employee':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar des contacts */}
      <div className="w-1/3 bg-white border-r border-gray-200 flex flex-col">
        {/* Header de la sidebar */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-orange-500" />
              Messagerie
              {unreadCount > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {unreadCount}
                </span>
              )}
            </h2>
            
            {canSendBroadcast && (
              <Button
                onClick={() => setShowBroadcastModal(true)}
                size="sm"
                className="bg-orange-500 hover:bg-orange-600"
              >
                <Users className="w-4 h-4 mr-1" />
                Diffusion
              </Button>
            )}
          </div>

          {/* Barre de recherche */}
          {canMessageAnyone && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder={
                  userRole === 'secretaire' || userRole === 'employee' 
                    ? "Rechercher un étudiant..." 
                    : "Rechercher un contact..."
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
          )}
        </div>

        {/* Liste des contacts */}
        <div className="flex-1 overflow-y-auto">
          {isLoadingContacts ? (
            <div className="p-4 text-center text-gray-500">
              Chargement des contacts...
            </div>
          ) : (
            <>
              {/* Header informatif selon le rôle */}
              {isStudent && (
                <div className="p-3 bg-orange-50 border-b border-orange-200">
                  <p className="text-sm text-orange-700 font-medium">
                    💬 Conseillers disponibles
                  </p>
                  <p className="text-xs text-orange-600 mt-1">
                    Votre conseiller responsable apparaît en premier
                  </p>
                </div>
              )}
              
              {(userRole === 'secretaire' || userRole === 'employee') && (
                <div className="p-3 bg-blue-50 border-b border-blue-200">
                  <p className="text-sm text-blue-700 font-medium">
                    📚 Étudiants disponibles pour consultation
                  </p>
                </div>
              )}
              
              {/* Liste unifiée des contacts */}
              {filteredContacts.map((contact) => {
                // Marquer visuellement le conseiller responsable pour les étudiants
                const isResponsibleCounselor = isStudent && counselor && contact.id === counselor.id;
                
                return (
                  <div
                    key={contact.id}
                    onClick={() => handleSelectContact(contact)}
                    className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                      selectedContact?.id === contact.id ? 'bg-orange-50 border-l-4 border-l-orange-500' : ''
                    } ${isResponsibleCounselor ? 'bg-gradient-to-r from-green-50 to-orange-50' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${
                        isResponsibleCounselor 
                          ? 'from-green-400 to-green-600' 
                          : 'from-blue-400 to-blue-600'
                      } rounded-full flex items-center justify-center text-white font-semibold`}>
                        {getUserInitial(contact)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-gray-900 truncate">
                            {formatUserName(contact)}
                          </h3>
                          {isResponsibleCounselor && (
                            <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full font-medium">
                              👑 Responsable
                            </span>
                          )}
                          {shouldShowRole(contact.role) && (
                            <>
                              {getRoleIcon(contact.role)}
                              <span className={`px-2 py-1 text-xs rounded-full ${getRoleBadgeColor(contact.role)}`}>
                                {getRoleDisplayName(contact.role)}
                              </span>
                            </>
                          )}
                        </div>
                        
                        {contact.last_message && (
                          <p className="text-sm text-gray-500 truncate">
                            {contact.last_message.is_sent_by_me ? 'Vous: ' : ''}
                            {contact.last_message.content}
                          </p>
                        )}
                        
                        {contact.unread_count > 0 && (
                          <span className="inline-block mt-1 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                            {contact.unread_count}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredContacts.length === 0 && (
                <div className="p-4 text-center text-gray-500">
                  Aucun contact trouvé
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Zone de conversation */}
      <div className="flex-1 flex flex-col">
        {selectedContact ? (
          <>
            {/* Header de la conversation - FIXE */}
            <div className="flex-shrink-0 p-4 bg-white border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {getUserInitial(selectedContact)}
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-gray-900 flex items-center gap-2">
                      {formatUserName(selectedContact)}
                      {shouldShowRole(selectedContact.role) && getRoleIcon(selectedContact.role)}
                      {/* Marquer le conseiller responsable pour les étudiants */}
                      {isStudent && counselor && selectedContact.id === counselor.id && (
                        <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full font-medium">
                          👑 Responsable
                        </span>
                      )}
                      {shouldShowRole(selectedContact.role) && (
                        <span className={`px-2 py-1 text-xs rounded-full ${getRoleBadgeColor(selectedContact.role)}`}>
                          {getRoleDisplayName(selectedContact.role)}
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {selectedContact.email}
                    </p>
                  </div>
                </div>
                
                <Button variant="ghost" size="sm">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Messages - SCROLLABLE */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
              {isLoadingConversation ? (
                <div className="text-center text-gray-500">
                  Chargement des messages...
                </div>
              ) : (
                <>
                  {conversationMessages.map((message) => {
                    const isMyMessage = message.sender_id === userId;
                    
                    return (
                      <div
                        key={message.id}
                        className={`flex ${isMyMessage ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            isMyMessage
                              ? 'bg-orange-500 text-white'
                              : 'bg-white border border-gray-200 text-gray-900'
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          
                          <div className={`flex items-center justify-between mt-1 text-xs ${
                            isMyMessage ? 'text-orange-100' : 'text-gray-500'
                          }`}>
                            <span>
                              {format(new Date(message.created_at), 'HH:mm', { locale: fr })}
                            </span>
                            
                            {isMyMessage && (
                              <div className="flex items-center gap-1">
                                {message.is_read ? (
                                  <CheckCheck className="w-3 h-3" />
                                ) : (
                                  <Check className="w-3 h-3" />
                                )}
                                
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteMessage(message.id)}
                                  className="p-0 h-auto text-orange-100 hover:text-white"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            {/* Zone de saisie - FIXE */}
            <div className="flex-shrink-0 p-4 bg-white border-t border-gray-200">
              <div className="flex gap-2">
                <textarea
                  ref={messageInputRef}
                  value={messageContent}
                  onChange={(e) => setMessageContent(e.target.value)}
                  placeholder="Tapez votre message..."
                  className="flex-1 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  rows={2}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
                
                <Button
                  onClick={handleSendMessage}
                  disabled={!messageContent.trim() || isSendingMessage}
                  className="bg-orange-500 hover:bg-orange-600 px-4"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {isStudent ? 'Contactez votre conseiller' : 'Sélectionnez un contact'}
              </h3>
              <p className="text-gray-500">
                {isStudent 
                  ? 'Cliquez sur votre conseiller pour commencer une conversation'
                  : 'Choisissez un contact pour démarrer la conversation'
                }
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Modal de diffusion */}
      {showBroadcastModal && canSendBroadcast && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-4">Message de diffusion</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Destinataires
                  </label>
                  <div className="max-h-40 overflow-y-auto border border-gray-300 rounded-lg">
                    {contacts.map((contact) => (
                      <label key={contact.id} className="flex items-center p-2 hover:bg-gray-50">
                        <input
                          type="checkbox"
                          checked={selectedRecipients.includes(contact.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedRecipients(prev => [...prev, contact.id]);
                            } else {
                              setSelectedRecipients(prev => prev.filter(id => id !== contact.id));
                            }
                          }}
                          className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                        />
                        <span className="ml-2 text-sm">
                          {formatUserName(contact)}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    value={broadcastContent}
                    onChange={(e) => setBroadcastContent(e.target.value)}
                    placeholder="Ce message sera envoyé individuellement à chaque destinataire sélectionné..."
                    className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    rows={4}
                  />
                </div>
              </div>
              
              <div className="flex gap-2 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowBroadcastModal(false)}
                  className="flex-1"
                >
                  Annuler
                </Button>
                <Button
                  onClick={handleSendBroadcast}
                  disabled={!broadcastContent.trim() || selectedRecipients.length === 0 || isSendingMessage}
                  className="flex-1 bg-orange-500 hover:bg-orange-600"
                >
                  {isSendingMessage ? 'Envoi...' : 'Envoyer'}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
