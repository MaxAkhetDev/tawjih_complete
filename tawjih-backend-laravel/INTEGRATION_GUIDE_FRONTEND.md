# 🚀 Guide d'Intégration - Système de Notifications Frontend

Ce guide explique comment intégrer le système de notifications TAWJIH dans votre application frontend React-TypeScript.

## 📋 Table des Matières

1. [Prérequis](#prérequis)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Intégration](#intégration)
5. [Composants React](#composants-react)
6. [Gestion des États](#gestion-des-états)
7. [Optimisation](#optimisation)
8. [Troubleshooting](#troubleshooting)

## 🔧 Prérequis

### Backend
- ✅ Laravel API avec système de notifications configuré
- ✅ Authentification Bearer Token (Sanctum)
- ✅ CORS configuré pour votre domaine frontend

### Frontend
- React 18+ avec TypeScript
- Aucune dépendance externe requise (utilise `fetch` natif)

## 📦 Installation

### 1. Copier les fichiers TypeScript

Copiez ces fichiers dans votre projet React :

```
src/
├── types/
│   └── notifications.ts
├── services/
│   └── notificationService.ts
├── hooks/
│   └── useNotifications.ts
└── components/
    └── NotificationCenter.tsx (à créer)
```

### 2. Types TypeScript (`src/types/notifications.ts`)

```typescript
// types/notifications.ts
export interface NotificationData {
  type: string;
  title: string;
  message: string;
  icon: string;
  color: string;
  data: Record<string, any>;
}

export interface Notification {
  id: string;
  type: string;
  notifiable_type: string;
  notifiable_id: number;
  data: NotificationData;
  read_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface NotificationResponse {
  notifications: Notification[];
  unread_count: number;
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    has_more_pages: boolean;
  };
}

export interface UnreadCountResponse {
  unread_count: number;
}

export interface ApiResponse<T = any> {
  success?: boolean;
  error?: string;
  message?: string;
  data?: T;
}

// Types spécifiques pour chaque notification
export interface NewMessageData {
  message_id: number;
  sender_id: number;
  sender_name: string;
  subject: string;
  action_url: string;
  created_at: string;
}

export interface NewAbonnementData {
  abonnement_id: number;
  etudiant_id: number;
  offre_id: number;
  montant: number;
  methode: string;
  action_url: string;
  created_at: string;
}

export type NotificationTypes = 'new_message' | 'new_abonnement' | 'profile_completion_reminder';
```

### 3. Service API (`src/services/notificationService.ts`)

```typescript
// services/notificationService.ts
import { 
  Notification, 
  NotificationResponse, 
  UnreadCountResponse,
  ApiResponse 
} from '../types/notifications';

class NotificationService {
  private baseURL: string;
  private authToken: string | null = null;

  constructor(baseURL: string = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1') {
    this.baseURL = baseURL;
  }

  setAuthToken(token: string): void {
    this.authToken = token;
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }

    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP Error: ${response.status}`);
    }
    return response.json();
  }

  // Récupérer toutes les notifications avec pagination
  async getAllNotifications(page: number = 1, perPage: number = 15): Promise<NotificationResponse> {
    const response = await fetch(`${this.baseURL}/notifications?page=${page}&per_page=${perPage}`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse<NotificationResponse>(response);
  }

  // Récupérer uniquement les notifications non-lues
  async getUnreadNotifications(): Promise<{ notifications: Notification[] }> {
    const response = await fetch(`${this.baseURL}/notifications/unread`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse<{ notifications: Notification[] }>(response);
  }

  // Obtenir le compteur de notifications non-lues
  async getUnreadCount(): Promise<UnreadCountResponse> {
    const response = await fetch(`${this.baseURL}/notifications/unread-count`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse<UnreadCountResponse>(response);
  }

  // Marquer une notification comme lue
  async markAsRead(notificationId: string): Promise<ApiResponse> {
    const response = await fetch(`${this.baseURL}/notifications/${notificationId}/read`, {
      method: 'PATCH',
      headers: this.getHeaders(),
    });

    return this.handleResponse<ApiResponse>(response);
  }

  // Marquer toutes les notifications comme lues
  async markAllAsRead(): Promise<ApiResponse> {
    const response = await fetch(`${this.baseURL}/notifications/mark-all-read`, {
      method: 'PATCH',
      headers: this.getHeaders(),
    });

    return this.handleResponse<ApiResponse>(response);
  }

  // Supprimer une notification
  async deleteNotification(notificationId: string): Promise<ApiResponse> {
    const response = await fetch(`${this.baseURL}/notifications/${notificationId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });

    return this.handleResponse<ApiResponse>(response);
  }
}

export const notificationService = new NotificationService();
export default NotificationService;
```

### 4. Hook React (`src/hooks/useNotifications.ts`)

```typescript
// hooks/useNotifications.ts
import { useState, useEffect, useCallback } from 'react';
import { Notification, NotificationResponse } from '../types/notifications';
import { notificationService } from '../services/notificationService';

interface UseNotificationsReturn {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  hasMorePages: boolean;
  currentPage: number;
  // Actions
  loadNotifications: (page?: number) => Promise<void>;
  loadMoreNotifications: () => Promise<void>;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (notificationId: string) => Promise<void>;
  refreshUnreadCount: () => Promise<void>;
}

export default function useNotifications(
  autoRefresh: boolean = true,
  refreshInterval: number = 30000
): UseNotificationsReturn {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMorePages, setHasMorePages] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const loadNotifications = useCallback(async (page: number = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      const response: NotificationResponse = await notificationService.getAllNotifications(page);
      
      if (page === 1) {
        setNotifications(response.notifications);
      } else {
        setNotifications(prev => [...prev, ...response.notifications]);
      }
      
      setUnreadCount(response.unread_count);
      setHasMorePages(response.pagination.has_more_pages);
      setCurrentPage(response.pagination.current_page);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement');
      console.error('Erreur chargement notifications:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMoreNotifications = useCallback(async () => {
    if (!hasMorePages || loading) return;
    await loadNotifications(currentPage + 1);
  }, [hasMorePages, loading, currentPage, loadNotifications]);

  const markAsRead = useCallback(async (notificationId: string) => {
    try {
      await notificationService.markAsRead(notificationId);
      
      setNotifications(prev => 
        prev.map(notif => 
          notif.id === notificationId 
            ? { ...notif, read_at: new Date().toISOString() }
            : notif
        )
      );
      
      setUnreadCount(prev => {
        const notification = notifications.find(n => n.id === notificationId);
        return notification && !notification.read_at ? Math.max(0, prev - 1) : prev;
      });
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du marquage');
    }
  }, [notifications]);

  const markAllAsRead = useCallback(async () => {
    try {
      await notificationService.markAllAsRead();
      
      const now = new Date().toISOString();
      setNotifications(prev => 
        prev.map(notif => ({ ...notif, read_at: now }))
      );
      setUnreadCount(0);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du marquage');
    }
  }, []);

  const deleteNotification = useCallback(async (notificationId: string) => {
    try {
      await notificationService.deleteNotification(notificationId);
      
      const notification = notifications.find(n => n.id === notificationId);
      setNotifications(prev => prev.filter(notif => notif.id !== notificationId));
      
      if (notification && !notification.read_at) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
    }
  }, [notifications]);

  const refreshUnreadCount = useCallback(async () => {
    try {
      const response = await notificationService.getUnreadCount();
      setUnreadCount(response.unread_count);
    } catch (err) {
      console.error('Erreur refresh count:', err);
    }
  }, []);

  // Chargement initial
  useEffect(() => {
    loadNotifications(1);
  }, [loadNotifications]);

  // Auto-refresh du compteur
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      refreshUnreadCount();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, refreshUnreadCount]);

  return {
    notifications,
    unreadCount,
    loading,
    error,
    hasMorePages,
    currentPage,
    loadNotifications,
    loadMoreNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    refreshUnreadCount,
  };
}
```

## ⚙️ Configuration

### 1. Variables d'environnement

Créez/modifiez votre fichier `.env` :

```bash
# .env
REACT_APP_API_URL=http://localhost:8000/api/v1
# ou en production :
# REACT_APP_API_URL=https://votre-api.com/api/v1
```

### 2. Configuration du service

Dans votre composant racine ou context d'authentification :

```typescript
// App.tsx ou AuthContext.tsx
import { notificationService } from './services/notificationService';

// Après connexion utilisateur
const handleLogin = async (token: string) => {
  // Configurer le token pour les notifications
  notificationService.setAuthToken(token);
  
  // Vos autres actions de connexion...
};
```

## 🎨 Composants React

### 1. Composant NotificationCenter

```typescript
// components/NotificationCenter.tsx
import React, { useState } from 'react';
import useNotifications from '../hooks/useNotifications';
import { Notification } from '../types/notifications';

interface NotificationCenterProps {
  className?: string;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    notifications,
    unreadCount,
    loading,
    error,
    hasMorePages,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    loadMoreNotifications
  } = useNotifications();

  const handleNotificationClick = async (notification: Notification) => {
    if (!notification.read_at) {
      await markAsRead(notification.id);
    }
    
    // Rediriger vers l'action si disponible
    if (notification.data.data?.action_url) {
      window.location.href = notification.data.data.action_url;
    }
  };

  return (
    <div className={`notification-center ${className}`}>
      {/* Bouton de notification avec badge */}
      <button 
        className="notification-bell"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`Notifications (${unreadCount} non lues)`}
      >
        🔔
        {unreadCount > 0 && (
          <span className="notification-badge" aria-hidden="true">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown des notifications */}
      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h3>Notifications</h3>
            {unreadCount > 0 && (
              <button 
                className="mark-all-read"
                onClick={markAllAsRead}
              >
                Tout marquer comme lu
              </button>
            )}
          </div>

          <div className="notification-list">
            {loading && <div className="loading">Chargement...</div>}
            
            {error && (
              <div className="error">
                Erreur: {error}
              </div>
            )}

            {notifications.length === 0 && !loading ? (
              <p className="no-notifications">Aucune notification</p>
            ) : (
              <>
                {notifications.map(notification => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onClick={() => handleNotificationClick(notification)}
                    onMarkAsRead={() => markAsRead(notification.id)}
                    onDelete={() => deleteNotification(notification.id)}
                  />
                ))}
                
                {hasMorePages && (
                  <button 
                    className="load-more"
                    onClick={loadMoreNotifications}
                    disabled={loading}
                  >
                    {loading ? 'Chargement...' : 'Charger plus'}
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Composant pour une notification individuelle
interface NotificationItemProps {
  notification: Notification;
  onClick: () => void;
  onMarkAsRead: () => void;
  onDelete: () => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onClick,
  onMarkAsRead,
  onDelete
}) => {
  const isUnread = !notification.read_at;
  const data = notification.data;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    if (diff < 60000) return 'À l\'instant';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} min`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} h`;
    
    return date.toLocaleDateString('fr-FR');
  };

  return (
    <div 
      className={`notification-item ${isUnread ? 'unread' : 'read'}`}
      onClick={onClick}
      style={{ borderLeftColor: data.color }}
    >
      <div className="notification-icon">
        {data.icon}
      </div>
      
      <div className="notification-content">
        <h4 className="notification-title">{data.title}</h4>
        <p className="notification-message">{data.message}</p>
        <span className="notification-time">
          {formatDate(notification.created_at)}
        </span>
      </div>

      <div className="notification-actions">
        {isUnread && (
          <button 
            className="mark-read-btn"
            onClick={(e) => {
              e.stopPropagation();
              onMarkAsRead();
            }}
            title="Marquer comme lu"
          >
            ✓
          </button>
        )}
        <button 
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          title="Supprimer"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default NotificationCenter;
```

### 2. CSS Styles

```css
/* styles/NotificationCenter.css */
.notification-center {
  position: relative;
  display: inline-block;
}

.notification-bell {
  position: relative;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: background-color 0.2s;
}

.notification-bell:hover {
  background-color: #f0f0f0;
}

.notification-badge {
  position: absolute;
  top: 0;
  right: 0;
  background-color: #e74c3c;
  color: white;
  border-radius: 50%;
  min-width: 20px;
  height: 20px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  padding: 0 4px;
}

.notification-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  width: 400px;
  max-height: 500px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 1000;
  overflow: hidden;
}

.notification-header {
  padding: 16px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f8f9fa;
}

.notification-header h3 {
  margin: 0;
  color: #333;
}

.mark-all-read {
  background: #007bff;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.notification-list {
  max-height: 400px;
  overflow-y: auto;
}

.notification-item {
  display: flex;
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  transition: background-color 0.2s;
  cursor: pointer;
  border-left: 4px solid transparent;
}

.notification-item:hover {
  background-color: #f8f9fa;
}

.notification-item.unread {
  background-color: #e3f2fd;
  font-weight: 600;
}

.notification-icon {
  font-size: 20px;
  margin-right: 12px;
  flex-shrink: 0;
}

.notification-content {
  flex: 1;
  min-width: 0;
}

.notification-title {
  margin: 0 0 4px 0;
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.notification-message {
  margin: 0 0 4px 0;
  font-size: 13px;
  color: #666;
  line-height: 1.4;
}

.notification-time {
  font-size: 11px;
  color: #999;
}

.notification-actions {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-left: 8px;
}

.mark-read-btn,
.delete-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 3px;
  font-size: 12px;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.mark-read-btn:hover,
.delete-btn:hover {
  opacity: 1;
}

.mark-read-btn {
  color: #28a745;
}

.delete-btn {
  color: #dc3545;
}

.loading, .error, .no-notifications {
  padding: 20px;
  text-align: center;
  color: #666;
}

.error {
  color: #e74c3c;
}

.load-more {
  width: 100%;
  padding: 12px;
  background: #f8f9fa;
  border: none;
  cursor: pointer;
  color: #007bff;
}

.load-more:hover {
  background: #e9ecef;
}

.load-more:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Responsive */
@media (max-width: 480px) {
  .notification-dropdown {
    width: 300px;
    right: -50px;
  }
  
  .notification-item {
    padding: 10px 12px;
  }
}
```

## 🔧 Utilisation dans votre App

### 1. Intégration basique

```typescript
// App.tsx
import NotificationCenter from './components/NotificationCenter';
import './styles/NotificationCenter.css';

function App() {
  return (
    <div className="app">
      <header>
        <h1>Mon App</h1>
        <NotificationCenter />
      </header>
      
      {/* Reste de votre app */}
    </div>
  );
}
```

### 2. Utilisation avec Context

```typescript
// contexts/NotificationContext.tsx
import React, { createContext, useContext } from 'react';
import useNotifications from '../hooks/useNotifications';

const NotificationContext = createContext(null);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const notificationData = useNotifications();
  
  return (
    <NotificationContext.Provider value={notificationData}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotificationContext = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotificationContext must be used within NotificationProvider');
  }
  return context;
};
```

### 3. Badge de notification simple

```typescript
// components/NotificationBadge.tsx
import React from 'react';
import { useNotificationContext } from '../contexts/NotificationContext';

const NotificationBadge: React.FC = () => {
  const { unreadCount } = useNotificationContext();
  
  if (unreadCount === 0) return null;
  
  return (
    <span className="badge">
      {unreadCount > 99 ? '99+' : unreadCount}
    </span>
  );
};
```

## 🚀 Optimisation et Bonnes Pratiques

### 1. Gestion des erreurs

```typescript
// utils/errorHandler.ts
export const handleNotificationError = (error: any) => {
  console.error('Notification error:', error);
  
  // Vous pouvez intégrer avec votre système de toast/alert
  if (error.message.includes('401')) {
    // Token expiré - rediriger vers login
    window.location.href = '/login';
  } else {
    // Afficher un message d'erreur générique
    alert('Erreur lors du chargement des notifications');
  }
};
```

### 2. Cache et Performance

```typescript
// Dans votre hook useNotifications, ajoutez :
const [cache, setCache] = useState<Map<number, Notification[]>>(new Map());

const loadNotifications = useCallback(async (page: number = 1) => {
  // Vérifier le cache d'abord
  if (cache.has(page)) {
    setNotifications(prev => page === 1 ? cache.get(page)! : [...prev, ...cache.get(page)!]);
    return;
  }
  
  // Charger depuis l'API et mettre en cache
  const response = await notificationService.getAllNotifications(page);
  cache.set(page, response.notifications);
  
  // Reste de votre logique...
}, [cache]);
```

### 3. Tests

```typescript
// __tests__/useNotifications.test.ts
import { renderHook, act } from '@testing-library/react';
import useNotifications from '../hooks/useNotifications';
import { notificationService } from '../services/notificationService';

// Mock du service
jest.mock('../services/notificationService');

describe('useNotifications', () => {
  it('should load notifications on mount', async () => {
    const mockNotifications = [/* vos données de test */];
    (notificationService.getAllNotifications as jest.Mock).mockResolvedValue({
      notifications: mockNotifications,
      unread_count: 2,
      pagination: { has_more_pages: false }
    });

    const { result } = renderHook(() => useNotifications(false));

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    expect(result.current.notifications).toEqual(mockNotifications);
    expect(result.current.unreadCount).toBe(2);
  });
});
```

## 🔍 Troubleshooting

### Problèmes courants

1. **CORS Error**
   ```
   Solution: Vérifiez la configuration CORS dans config/cors.php
   Ajoutez votre domaine frontend dans 'allowed_origins'
   ```

2. **Token non reconnu**
   ```
   Solution: Vérifiez que setAuthToken() est appelé après la connexion
   Format: "Bearer your-token-here"
   ```

3. **Notifications ne se chargent pas**
   ```
   Solution: Vérifiez la console pour les erreurs
   Testez l'endpoint directement avec Postman
   Vérifiez que l'utilisateur a des notifications en base
   ```

4. **Auto-refresh ne fonctionne pas**
   ```
   Solution: Vérifiez que autoRefresh=true dans useNotifications()
   Contrôlez l'intervalle (défaut: 30 secondes)
   ```

## 📚 Ressources Supplémentaires

- **API Endpoints**: Consultez `FRONTEND_NOTIFICATIONS_GUIDE.md`
- **Types de notifications**: 3 types disponibles (message, abonnement, profil)
- **Pagination**: Supportée nativement avec infinite scroll
- **Temps réel**: Polling automatique toutes les 30 secondes

## ✅ Checklist d'Intégration

- [ ] Copier les fichiers TypeScript dans votre projet
- [ ] Configurer les variables d'environnement
- [ ] Initialiser le token d'authentification
- [ ] Intégrer le composant NotificationCenter
- [ ] Ajouter les styles CSS
- [ ] Tester les endpoints en développement
- [ ] Configurer CORS pour la production
- [ ] Implémenter la gestion d'erreurs
- [ ] Ajouter les tests unitaires
- [ ] Optimiser les performances si nécessaire

---

🎉 **Félicitations !** Votre système de notifications est maintenant intégré et fonctionnel.

Pour toute question, consultez la documentation API ou contactez l'équipe backend.
