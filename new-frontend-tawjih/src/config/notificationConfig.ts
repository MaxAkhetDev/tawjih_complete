// Configuration pour les notifications du navigateur

export const NotificationConfig = {
  // Intervalles de vérification (en millisecondes)
  checkInterval: 30000, // 30 secondes
  
  // Durée d'affichage des notifications (en millisecondes)
  displayDuration: 5000, // 5 secondes
  
  // Sons de notification (vous pouvez ajouter vos propres fichiers audio)
  sounds: {
    default: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LNeSMFKozH8N2QQAoUXrTp66hVFApGn+DyvmwhBj2P0fHSeSwFJIHN89qLOQgXZrnt6KFODwtTquH1unAhBjiS2e/QfSoFJIzM9N2OPwkSYLfq8KVaFAlFn+LtunAhBz6P0PHTeSsFJYLM9N2OPgkSYbfq8KVaFAlGn+LtunAhBz6P0PHTeSsFKowH8N2QQAoUXrTp66hVFApGn+DyvmwhBj',
    newMessage: '/sounds/message.mp3',
    profileReminder: '/sounds/reminder.mp3',
    abonnement: '/sounds/success.mp3',
    conseiller: '/sounds/assign.mp3',
  },
  
  // Icônes de notification
  icons: {
    default: '/favicon.ico',
    newMessage: '/icons/message.png',
    profileReminder: '/icons/profile.png',
    abonnement: '/icons/subscription.png',
    conseiller: '/icons/advisor.png',
  },
  
  // Messages personnalisés selon le type de notification
  messages: {
    new_message: {
      title: 'Nouveau message',
      getBody: (data: any) => data?.message || 'Vous avez reçu un nouveau message.',
    },
    profile_completion_reminder: {
      title: 'Compléter votre profil',
      getBody: () => 'N\'oubliez pas de compléter votre profil.',
    },
    new_abonnement: {
      title: 'Nouvel abonnement',
      getBody: (data: any) => data?.message || 'Votre abonnement a été mis à jour.',
    },
    conseiller_assigned: {
      title: 'Conseiller assigné',
      getBody: (data: any) => 
        data?.conseiller_name 
          ? `${data.conseiller_name} vous a été assigné comme conseiller.`
          : 'Un conseiller vous a été assigné.',
    },
    candidature_status: {
      title: 'Statut de candidature',
      getBody: (data: any) => 
        data?.status && data?.universite
          ? `Votre candidature à ${data.universite} est ${data.status}.`
          : 'Le statut de votre candidature a été mis à jour.',
    },
    document_request: {
      title: 'Document demandé',
      getBody: (data: any) => 
        data?.document_type
          ? `Veuillez fournir le document: ${data.document_type}.`
          : 'Un document vous est demandé.',
    },
    payment_reminder: {
      title: 'Rappel de paiement',
      getBody: (data: any) => 
        data?.amount
          ? `Paiement de ${data.amount} en attente.`
          : 'Vous avez un paiement en attente.',
    },
  },
  
  // URLs de redirection selon le rôle et le type
  getRedirectUrl: (role: string, notificationType: string, data?: any): string => {
    const basePaths = {
      student: '/student',
      admin: '/admin',
      employee: '/employee',
      secretaire: '/secretaire',
    };
    
    const basePath = basePaths[role as keyof typeof basePaths] || '/student';
    
    switch (notificationType) {
      case 'new_message':
        return `${basePath}/messagerie${data?.message_id ? `?message=${data.message_id}` : ''}`;
      case 'profile_completion_reminder':
        return data?.action_url || `${basePath}/profil`;
      case 'new_abonnement':
      case 'payment_reminder':
        return role === 'student' ? `${basePath}/abonnements` : `${basePath}/paiements`;
      case 'candidature_status':
        return `${basePath}/candidatures`;
      case 'document_request':
        return `${basePath}/documents`;
      case 'conseiller_assigned':
        return `${basePath}/profil`;
      default:
        return `${basePath}/notifications`;
    }
  },
};

export default NotificationConfig;
