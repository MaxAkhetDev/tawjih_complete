# Guide du Système de Notifications

## Vue d'ensemble

Le système de notifications a été entièrement refondu pour s'aligner avec l'API backend Laravel et offrir une expérience utilisateur moderne et cohérente.

## Architecture

### 1. Structure API (Backend)

```php
// Structure des notifications Laravel
{
    "id": "uuid",
    "type": "App\\Notifications\\NewMessageNotification",
    "notifiable_type": "App\\Models\\User",
    "notifiable_id": 1,
    "data": {
        "type": "new_message|new_abonnement|profile_completion_reminder",
        "title": "Titre de la notification",
        "message": "Message descriptif",
        "data": {
            "message_id": "123",
            "sender_name": "John Doe",
            "action_url": "/student/profile"
        }
    },
    "read_at": null|"2024-01-01T00:00:00Z",
    "created_at": "2024-01-01T00:00:00Z"
}
```

### 2. Endpoints API

- `GET /api/v1/notifications` - Toutes les notifications
- `GET /api/v1/notifications/unread` - Notifications non lues
- `POST /api/v1/notifications/{id}/mark-as-read` - Marquer comme lue
- `POST /api/v1/notifications/mark-all-as-read` - Marquer toutes comme lues
- `DELETE /api/v1/notifications/{id}` - Supprimer

### 3. Types de Notifications

#### new_message
- **Utilisation**: Nouveau message reçu
- **Data**: `message_id`, `sender_name`
- **Action**: Redirection vers la messagerie

#### new_abonnement
- **Utilisation**: Nouvel abonnement créé
- **Data**: `abonnement_id`, `plan_name`
- **Action**: Redirection vers les abonnements

#### profile_completion_reminder
- **Utilisation**: Rappel de complétion du profil
- **Data**: `completion_percentage`, `action_url`
- **Action**: Redirection vers le profil

## Composants Frontend

### 1. Service API (`notificationApi.ts`)

```typescript
// Méthodes disponibles
notificationApi.getAll()           // Toutes les notifications
notificationApi.getUnread()        // Notifications non lues  
notificationApi.markAsRead(id)     // Marquer comme lue
notificationApi.markAllAsRead()    // Marquer toutes comme lues
notificationApi.delete(id)         // Supprimer
```

### 2. Hook personnalisé (`useNotifications.ts`)

```typescript
const {
  notifications,      // Liste des notifications
  unreadCount,       // Nombre de non lues
  loading,           // État de chargement
  error,             // Erreur éventuelle
  loadNotifications, // Charger toutes
  markAsRead,        // Marquer comme lue
  markAllAsRead,     // Marquer toutes
  deleteNotification // Supprimer
} = useNotifications();
```

### 3. Composants UI

#### NotificationBadge
- Affiche l'icône avec le compteur
- Gestion des états de chargement
- Animation pour les nouvelles notifications

#### NotificationDropdown
- Menu déroulant avec notifications récentes
- Actions rapides (lire, supprimer)
- Redirection vers la page complète

#### NotificationItem
- Affichage individuel d'une notification
- Icônes selon le type
- Actions contextuelles

## Utilisation

### 1. Intégration dans le Header

```tsx
import { NotificationDropdown } from '../ui/NotificationDropdown';

<NotificationDropdown 
  onViewAll={() => navigate('/notifications')}
/>
```

### 2. Page de notifications complète

```tsx
import { useNotifications } from '../hooks/useNotifications';
import { NotificationItem } from '../components/ui/NotificationItem';

const NotificationsList = () => {
  const { notifications, markAsRead, deleteNotification } = useNotifications();
  
  return (
    <div>
      {notifications.map(notification => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onMarkAsRead={markAsRead}
          onDelete={deleteNotification}
          onActionClick={(notif) => {
            // Gestion des actions spécifiques
            switch (notif.data.type) {
              case 'new_message':
                navigate('/messages');
                break;
              // ...autres types
            }
          }}
        />
      ))}
    </div>
  );
};
```

### 3. Configuration par rôle

```tsx
const handleActionClick = (notification) => {
  switch (notification.data.type) {
    case 'new_message':
      if (userRole === 'student') navigate('/student/messages');
      if (userRole === 'admin') navigate('/admin/messages');
      break;
    // ...autres types
  }
};
```

## Fonctionnalités

### 1. Temps réel
- Polling automatique toutes les 30 secondes
- Mise à jour du compteur en temps réel
- Cache local pour les performances

### 2. Gestion d'état
- État local synchronisé avec l'API
- Gestion optimiste des actions
- Gestion d'erreurs robuste

### 3. UX/UI
- Indicateurs visuels pour les notifications non lues
- Animations et transitions fluides
- Design responsive et accessible

### 4. Performance
- Chargement paresseux des notifications
- Cache des données récentes
- Optimisation des requêtes API

## Personnalisation

### 1. Styles

```css
/* Personnalisation du badge */
.notification-badge {
  /* Styles personnalisés */
}

/* Personnalisation du dropdown */
.notification-dropdown {
  /* Styles personnalisés */
}
```

### 2. Icônes selon le type

```typescript
const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'new_message': return '💬';
    case 'new_abonnement': return '🎯';
    case 'profile_completion_reminder': return '📝';
    default: return '🔔';
  }
};
```

### 3. Actions personnalisées

```typescript
const handleCustomAction = (notification: Notification) => {
  // Logique personnalisée selon le type
  // et le rôle de l'utilisateur
};
```

## Migration depuis l'ancien système

### 1. Remplacement des composants

```tsx
// Ancien
import { NotificationItem } from './OldNotificationItem';

// Nouveau
import { NotificationItem } from '../ui/NotificationItem';
```

### 2. Mise à jour des hooks

```tsx
// Ancien
const { notifications } = useSelector(state => state.notification);

// Nouveau
const { notifications } = useNotifications();
```

### 3. Adaptation des endpoints

```typescript
// Ancien
/api/notifications

// Nouveau  
/api/v1/notifications
```

## Débogage

### 1. Logs de développement

```typescript
// Le hook inclut des logs détaillés
console.log('Notifications chargées:', notifications);
console.log('Nombre non lues:', unreadCount);
```

### 2. Tests des endpoints

```bash
# Test de l'API
curl -X GET /api/v1/notifications \
  -H "Authorization: Bearer TOKEN"
```

### 3. Vérification des types

```typescript
// Validation des types de notifications
const isValidNotificationType = (type: string) => {
  return ['new_message', 'new_abonnement', 'profile_completion_reminder'].includes(type);
};
```

## Bonnes pratiques

1. **Toujours gérer les erreurs** dans les appels API
2. **Utiliser le hook `useNotifications`** pour la cohérence
3. **Personnaliser les actions** selon le rôle utilisateur
4. **Tester les notifications** sur tous les types d'appareils
5. **Optimiser les requêtes** avec le cache approprié

## Sécurité

- Validation des permissions côté backend
- Filtrage des notifications par utilisateur
- Sanitisation des données reçues
- Protection contre les injections XSS
