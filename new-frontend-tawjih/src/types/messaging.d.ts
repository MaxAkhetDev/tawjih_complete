// Types globaux pour le système de messagerie
declare global {
  interface Window {
    // Extension possible pour WebSocket de messagerie temps réel
    messagingSocket?: WebSocket;
  }
}

// Types d'état Redux pour la messagerie (si nécessaire)
export interface MessageState {
  conversations: Record<number, Message[]>;
  contacts: Contact[];
  unreadCount: number;
  isLoading: boolean;
}

// Types d'événements pour la messagerie temps réel (futur)
export interface MessageEvent {
  type: 'new_message' | 'message_read' | 'user_online' | 'user_offline';
  data: any;
}

export {};
