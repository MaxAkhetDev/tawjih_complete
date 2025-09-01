import { useState, useEffect, useCallback } from 'react';
import { messageApi, Message, Contact, Counselor } from '../services/modernMessageApi';
import { toast } from 'react-toastify';

interface UseMessagingReturn {
  // État des données
  messages: Message[];
  contacts: Contact[];
  counselor: Counselor | null;
  selectedContact: Contact | null;
  conversationMessages: Message[];
  unreadCount: number;
  
  // États de chargement
  isLoading: boolean;
  isLoadingContacts: boolean;
  isLoadingConversation: boolean;
  isSendingMessage: boolean;
  
  // Actions
  sendMessage: (content: string, receiverId?: number) => Promise<boolean>;
  sendBroadcast: (content: string, recipients: number[]) => Promise<boolean>;
  selectContact: (contact: Contact | null) => void;
  loadConversation: (userId: number) => Promise<void>;
  markMessageAsRead: (messageId: number) => Promise<void>;
  deleteMessage: (messageId: number) => Promise<void>;
  refreshContacts: () => Promise<void>;
  refreshUnreadCount: () => Promise<void>;
  
  // Utilitaires de rôle
  canSendBroadcast: boolean;
  canMessageAnyone: boolean;
  isStudent: boolean;
}

export const useMessaging = (userRole?: string, userId?: number): UseMessagingReturn => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [counselor, setCounselor] = useState<Counselor | null>(null);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [conversationMessages, setConversationMessages] = useState<Message[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingContacts, setIsLoadingContacts] = useState(false);
  const [isLoadingConversation, setIsLoadingConversation] = useState(false);
  const [isSendingMessage, setIsSendingMessage] = useState(false);

  // Déterminer les permissions basées sur le rôle
  const isStudent = userRole === 'etudiant';
  const canSendBroadcast = !isStudent; // Tous les rôles sauf étudiant peuvent faire du broadcast
  const canMessageAnyone = true; // Tous les rôles peuvent maintenant écrire à quelqu'un

  // Charger tous les messages
  const loadMessages = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await messageApi.getAllMessages(1, 50);
      if (response.status) {
        setMessages(response.data.data);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des messages:', error);
      toast.error('Erreur lors du chargement des messages');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Charger les contacts
  const loadContacts = useCallback(async () => {
    try {
      setIsLoadingContacts(true);
      
      if (isStudent) {
        // Pour les étudiants : charger tous les conseillers + admins avec ordre de priorité
        const [availableResponse, contactsResponse] = await Promise.all([
          messageApi.getAvailableUsers(), // Tous les conseillers et admins disponibles
          messageApi.getContacts() // Contacts existants avec messages
        ]);
        
        if (availableResponse.status) {
          const allUsers = availableResponse.users;
          const existingContacts = contactsResponse.status ? contactsResponse.contacts : [];
          
          // Créer une map des contacts existants pour récupérer les infos de messages
          const contactsMap = new Map(existingContacts.map(contact => [contact.id, contact]));
          
          // Enrichir tous les utilisateurs avec les infos de messages s'ils existent
          // Pour les utilisateurs qui ne sont pas dans existingContacts, on récupère les conversations
          const enrichedUsers = await Promise.all(allUsers.map(async (user) => {
            const existingContact = contactsMap.get(user.id);
            
            if (existingContact) {
              // Si le contact existe déjà, utiliser ses données
              return {
                ...user,
                unread_count: existingContact.unread_count || 0,
                last_message: existingContact.last_message || null,
                can_message: true
              };
            } else {
              // Si le contact n'existe pas, récupérer la conversation pour voir s'il y a des messages
              try {
                const conversationResponse = await messageApi.getConversation(user.id, 1, 1);
                if (conversationResponse.status && conversationResponse.data.data.length > 0) {
                  const messages = conversationResponse.data.data;
                  // Compter les messages non lus de cet utilisateur (si userId est défini)
                  const unreadMessages = userId ? messages.filter(msg => 
                    !msg.is_read && msg.sender_id === user.id && msg.receiver_id === userId
                  ) : [];
                  
                  const lastMessage = messages[0]; // Le plus récent
                  
                  return {
                    ...user,
                    unread_count: unreadMessages.length,
                    last_message: lastMessage ? {
                      content: lastMessage.content,
                      created_at: lastMessage.created_at,
                      is_sent_by_me: userId ? lastMessage.sender_id === userId : false
                    } : null,
                    can_message: true
                  };
                } else {
                  // Aucune conversation existante
                  return {
                    ...user,
                    unread_count: 0,
                    last_message: null,
                    can_message: true
                  };
                }
              } catch (error) {
                console.error(`Erreur lors de la récupération de la conversation avec ${user.id}:`, error);
                return {
                  ...user,
                  unread_count: 0,
                  last_message: null,
                  can_message: true
                };
              }
            }
          }));
          
          // Récupérer le conseiller responsable
          const counselorResponse = await messageApi.getMyCounselor();
          const responsibleCounselorId = counselorResponse.status && counselorResponse.conseiller 
            ? counselorResponse.conseiller.id 
            : null;
          
          // Trier par ordre de priorité :
          // 1. Conseiller responsable
          // 2. Admins
          // 3. Autres conseillers avec messages non lus
          // 4. Autres conseillers (alphabétique)
          const sortedUsers = enrichedUsers.sort((a, b) => {
            // 1. Conseiller responsable en premier
            if (a.id === responsibleCounselorId) return -1;
            if (b.id === responsibleCounselorId) return 1;
            
            // 2. Admins en priorité après le conseiller responsable
            if (a.role === 'admin' && b.role !== 'admin') return -1;
            if (b.role === 'admin' && a.role !== 'admin') return 1;
            
            // 3. Messages non lus en priorité
            if (a.unread_count > 0 && b.unread_count === 0) return -1;
            if (b.unread_count > 0 && a.unread_count === 0) return 1;
            
            // 4. Ordre alphabétique
            const nameA = `${a.first_name} ${a.last_name}`.toLowerCase();
            const nameB = `${b.first_name} ${b.last_name}`.toLowerCase();
            return nameA.localeCompare(nameB);
          });
          
          setContacts(sortedUsers);
        }
      } else if (userRole === 'secretaire' || userRole === 'employee') {
        // Pour les secrétaires et employés, utiliser available-users pour voir les étudiants
        const response = await messageApi.getAvailableUsers();
        if (response.status) {
          // Transformer les utilisateurs disponibles en format contacts
          const availableContacts = response.users.map(user => ({
            ...user,
            unread_count: 0, // À implémenter si nécessaire
            last_message: null,
            can_message: true
          }));
          setContacts(availableContacts);
        }
      } else if (userRole === 'admin') {
        // Pour les admins : voir tous les utilisateurs disponibles (étudiants + staff)
        const [availableResponse, contactsResponse] = await Promise.all([
          messageApi.getAvailableUsers(), // Tous les utilisateurs disponibles
          messageApi.getContacts() // Contacts existants avec messages
        ]);
        
        if (availableResponse.status) {
          const allUsers = availableResponse.users;
          const existingContacts = contactsResponse.status ? contactsResponse.contacts : [];
          
          // Créer une map des contacts existants pour récupérer les infos de messages
          const contactsMap = new Map(existingContacts.map(contact => [contact.id, contact]));
          
          // Enrichir tous les utilisateurs avec les infos de messages s'ils existent
          const enrichedUsers = allUsers.map(user => {
            const existingContact = contactsMap.get(user.id);
            return {
              ...user,
              unread_count: existingContact?.unread_count || 0,
              last_message: existingContact?.last_message || null,
              can_message: true
            };
          });
          
          // Trier par priorité : étudiants d'abord, puis staff avec messages non lus, puis alphabétique
          const sortedUsers = enrichedUsers.sort((a, b) => {
            // 1. Étudiants en priorité
            if (a.role === 'etudiant' && b.role !== 'etudiant') return -1;
            if (b.role === 'etudiant' && a.role !== 'etudiant') return 1;
            
            // 2. Messages non lus en priorité
            if (a.unread_count > 0 && b.unread_count === 0) return -1;
            if (b.unread_count > 0 && a.unread_count === 0) return 1;
            
            // 3. Ordre alphabétique
            const nameA = `${a.first_name} ${a.last_name}`.toLowerCase();
            const nameB = `${b.first_name} ${b.last_name}`.toLowerCase();
            return nameA.localeCompare(nameB);
          });
          
          setContacts(sortedUsers);
        }
      } else {
        // Pour les autres rôles, utiliser l'endpoint contacts normal
        const response = await messageApi.getContacts();
        if (response.status) {
          setContacts(response.contacts);
        }
      }
    } catch (error) {
      console.error('Erreur lors du chargement des contacts:', error);
      toast.error('Erreur lors du chargement des contacts');
    } finally {
      setIsLoadingContacts(false);
    }
  }, [userRole, isStudent]);

  // Charger le conseiller (pour les étudiants)
  const loadCounselor = useCallback(async () => {
    if (!isStudent) return;
    
    try {
      const response = await messageApi.getMyCounselor();
      if (response.status && response.conseiller) {
        setCounselor(response.conseiller);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du conseiller:', error);
      toast.error('Erreur lors du chargement des informations du conseiller');
    }
  }, [isStudent]);

  // Charger la conversation avec un utilisateur
  const loadConversation = useCallback(async (contactUserId: number) => {
    try {
      setIsLoadingConversation(true);
      const response = await messageApi.getConversation(contactUserId, 1, 50);
      if (response.status) {
        // Trier les messages par date de création (plus anciens d'abord, plus récents en bas)
        const sortedMessages = [...response.data.data].sort((a, b) => 
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        );
        setConversationMessages(sortedMessages);
        
        // Marquer automatiquement les messages non lus comme lus après un délai
        if (userId) {
          const unreadMessages = response.data.data.filter(
            msg => !msg.is_read && msg.sender_id === contactUserId && msg.receiver_id === userId
          );
          
          if (unreadMessages.length > 0) {
            const unreadMessageIds = unreadMessages.map(msg => msg.id);
            setTimeout(async () => {
              try {
                await messageApi.markAsRead(unreadMessageIds);
                // Mettre à jour localement
                setConversationMessages(prev => 
                  prev.map(msg => 
                    unreadMessageIds.includes(msg.id) ? { ...msg, is_read: true } : msg
                  )
                );
                // Rafraîchir le compteur global
                const countResponse = await messageApi.getUnreadCount();
                if (countResponse.status) {
                  setUnreadCount(countResponse.unread_count);
                }
              } catch (error) {
                console.error('Erreur lors du marquage automatique:', error);
              }
            }, 1000); // Délai de 1 seconde pour simuler la "lecture"
          }
        }
      }
    } catch (error) {
      console.error('Erreur lors du chargement de la conversation:', error);
      toast.error('Erreur lors du chargement de la conversation');
    } finally {
      setIsLoadingConversation(false);
    }
  }, [userId]);

  // Charger le nombre de messages non lus
  const loadUnreadCount = useCallback(async () => {
    try {
      const response = await messageApi.getUnreadCount();
      if (response.status) {
        setUnreadCount(response.unread_count);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du nombre de messages non lus:', error);
    }
  }, []);

  // Envoyer un message privé
  const sendMessage = useCallback(async (content: string, receiverId?: number): Promise<boolean> => {
    try {
      setIsSendingMessage(true);
      
      // Pour les étudiants, utiliser l'ID du conseiller si pas de receiverId spécifié
      const finalReceiverId = receiverId || (isStudent && counselor ? counselor.id : undefined);
      
      if (!finalReceiverId) {
        toast.error('Destinataire requis');
        return false;
      }

      const response = await messageApi.sendPrivateMessage({
        receiver_id: finalReceiverId,
        content
      });

      if (response.status) {
        toast.success('Message envoyé avec succès');
        
        // Rafraîchir la conversation si elle est ouverte
        if (selectedContact && selectedContact.id === finalReceiverId) {
          await loadConversation(finalReceiverId);
        }
        
        // Rafraîchir les contacts pour mettre à jour les compteurs
        await loadContacts();
        
        return true;
      } else {
        toast.error('Erreur lors de l\'envoi du message');
        return false;
      }
    } catch (error) {
      console.error('Erreur lors de l\'envoi du message:', error);
      toast.error('Erreur lors de l\'envoi du message');
      return false;
    } finally {
      setIsSendingMessage(false);
    }
  }, [isStudent, counselor, selectedContact, loadConversation, loadContacts]);

  // Envoyer un message broadcast (en réalité : messages privés multiples)
  const sendBroadcast = useCallback(async (content: string, recipients: number[]): Promise<boolean> => {
    console.log('🚀 sendBroadcast appelé avec:', { content, recipients, canSendBroadcast, userRole });
    
    if (!canSendBroadcast) {
      console.error('❌ Permissions insuffisantes pour broadcast:', { userRole, canSendBroadcast });
      toast.error('Vous n\'avez pas les permissions pour envoyer des messages de diffusion');
      return false;
    }

    if (recipients.length === 0) {
      toast.error('Aucun destinataire sélectionné');
      return false;
    }

    try {
      setIsSendingMessage(true);
      console.log('📤 Envoi de messages privés multiples...');
      
      let successCount = 0;
      let errorCount = 0;
      
      // Envoyer le message à chaque destinataire individuellement
      for (const recipientId of recipients) {
        try {
          console.log(`📧 Envoi à destinataire ${recipientId}...`);
          
          const response = await messageApi.sendPrivateMessage({
            receiver_id: recipientId,
            content
          });

          if (response.status) {
            successCount++;
            console.log(`✅ Message envoyé avec succès à ${recipientId}`);
          } else {
            errorCount++;
            console.error(`❌ Échec envoi à ${recipientId}:`, response);
          }
        } catch (error) {
          errorCount++;
          console.error(`❌ Erreur envoi à ${recipientId}:`, error);
        }
      }

      console.log(`📊 Résultats: ${successCount} succès, ${errorCount} erreurs`);

      if (successCount > 0) {
        if (errorCount === 0) {
          toast.success(`Message envoyé avec succès à ${successCount} destinataire(s)`);
        } else {
          toast.success(`Message envoyé à ${successCount} destinataire(s), ${errorCount} échec(s)`);
        }
        
        // Rafraîchir les contacts pour mettre à jour les conversations
        await loadContacts();
        return true;
      } else {
        toast.error('Échec de l\'envoi à tous les destinataires');
        return false;
      }
    } catch (error) {
      console.error('❌ Erreur générale lors de l\'envoi des messages:', error);
      toast.error('Erreur lors de l\'envoi des messages');
      return false;
    } finally {
      setIsSendingMessage(false);
    }
  }, [canSendBroadcast, loadContacts, userRole]);

  // Marquer un message comme lu
  const markMessageAsRead = useCallback(async (messageId: number) => {
    try {
      const response = await messageApi.markAsRead([messageId]);
      if (response.status) {
        // Mettre à jour localement
        setConversationMessages(prev => 
          prev.map(msg => 
            msg.id === messageId ? { ...msg, is_read: true } : msg
          )
        );
        await loadUnreadCount();
      }
    } catch (error) {
      console.error('Erreur lors du marquage comme lu:', error);
    }
  }, [loadUnreadCount]);

  // Supprimer un message
  const deleteMessage = useCallback(async (messageId: number) => {
    try {
      const response = await messageApi.deleteMessage(messageId);
      if (response.status) {
        toast.success('Message supprimé');
        
        // Retirer le message de la conversation locale
        setConversationMessages(prev => 
          prev.filter(msg => msg.id !== messageId)
        );
        
        // Rafraîchir les contacts
        await loadContacts();
      } else {
        toast.error('Erreur lors de la suppression');
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      toast.error('Erreur lors de la suppression');
    }
  }, [loadContacts]);

  // Sélectionner un contact
  const selectContact = useCallback(async (contact: Contact | null) => {
    setSelectedContact(contact);
    if (contact) {
      await loadConversation(contact.id);
    } else {
      setConversationMessages([]);
    }
  }, [loadConversation]);

  // Fonctions de rafraîchissement
  const refreshContacts = useCallback(() => loadContacts(), [loadContacts]);
  const refreshUnreadCount = useCallback(() => loadUnreadCount(), [loadUnreadCount]);

  // Charger les données initiales
  useEffect(() => {
    loadMessages();
    loadContacts();
    loadCounselor();
    loadUnreadCount();
  }, [loadMessages, loadContacts, loadCounselor, loadUnreadCount]);

  return {
    // État des données
    messages,
    contacts,
    counselor,
    selectedContact,
    conversationMessages,
    unreadCount,
    
    // États de chargement
    isLoading,
    isLoadingContacts,
    isLoadingConversation,
    isSendingMessage,
    
    // Actions
    sendMessage,
    sendBroadcast,
    selectContact,
    loadConversation,
    markMessageAsRead,
    deleteMessage,
    refreshContacts,
    refreshUnreadCount,
    
    // Utilitaires de rôle
    canSendBroadcast,
    canMessageAnyone,
    isStudent
  };
};
