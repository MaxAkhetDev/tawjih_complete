# 📡 **API NOTIFICATIONS - GUIDE COMPLET FRONTEND**

## 🎯 **Vue d'ensemble**

Ce guide détaille tous les endpoints disponibles pour gérer les notifications depuis le frontend via une API REST complète.

## 🔐 **Authentification**

Tous les endpoints nécessitent un token Sanctum dans l'en-tête :
```
Authorization: Bearer YOUR_TOKEN_HERE
```

## 📋 **Endpoints Disponibles**

### 1. **Lire les Notifications**

#### `GET /api/v1/notifications`
Récupérer les notifications de l'utilisateur connecté avec pagination.

**Paramètres de requête :**
```
?per_page=15          // Nombre par page (5-50)
?type=admin_action    // Filtrer par type
?read_status=unread   // 'read', 'unread', ou omis pour tous
```

**Réponse :**
```json
{
  "notifications": [
    {
      "id": "uuid",
      "type": "App\\Notifications\\CustomNotification",
      "data": {
        "type": "admin_action",
        "title": "Nouvelle offre créée",
        "message": "Une nouvelle offre a été ajoutée",
        "icon": "plus",
        "color": "blue",
        "data": {
          "sender_name": "John Doe",
          "timestamp": "2025-09-12 10:30:00"
        }
      },
      "read_at": null,
      "created_at": "2025-09-11T10:00:00Z"
    }
  ],
  "unread_count": 5,
  "pagination": {
    "current_page": 1,
    "last_page": 3,
    "per_page": 15,
    "total": 42,
    "has_more_pages": true
  }
}
```

#### `GET /api/v1/notifications/unread`
Récupérer seulement les notifications non lues.

#### `GET /api/v1/notifications/unread-count`
Obtenir le nombre de notifications non lues.

**Réponse :**
```json
{
  "unread_count": 7
}
```

### 2. **Marquer comme Lues**

#### `PATCH /api/v1/notifications/{id}/read`
Marquer une notification spécifique comme lue.

#### `PATCH /api/v1/notifications/mark-all-read`
Marquer toutes les notifications comme lues.

### 3. **Supprimer des Notifications**

#### `DELETE /api/v1/notifications/{id}`
Supprimer une notification spécifique.

### 4. **Créer et Envoyer des Notifications**

#### `POST /api/v1/notifications/send`
Envoyer une notification à des utilisateurs spécifiques.

**Corps de la requête :**
```json
{
  "type": "custom",
  "title": "Réunion importante",
  "message": "Réunion d'équipe demain à 14h",
  "recipients": [1, 2, 3],
  "data": {
    "meeting_id": 123,
    "location": "Salle de conférence"
  },
  "icon": "calendar",
  "color": "green"
}
```

**Champs obligatoires :**
- `type` : `admin_action`, `new_message`, `subscription`, `profile_reminder`, `custom`
- `title` : Titre de la notification (max 255 caractères)
- `message` : Message de la notification
- `recipients` : Array d'IDs d'utilisateurs

**Champs optionnels :**
- `data` : Données additionnelles (objet)
- `icon` : Icône (défaut selon le type)
- `color` : Couleur (défaut selon le type)

#### `POST /api/v1/notifications/send-to-role`
Envoyer une notification à tous les utilisateurs d'un rôle.

**Corps de la requête :**
```json
{
  "role": "admin",
  "type": "admin_action",
  "title": "Maintenance programmée",
  "message": "Maintenance du système ce soir de 22h à 2h",
  "data": {
    "maintenance_window": "22:00-02:00",
    "date": "2025-09-12"
  },
  "icon": "tools",
  "color": "orange",
  "include_self": false
}
```

**Champs supplémentaires :**
- `role` : Nom du rôle (`admin`, `employee`, `secretaire`, `etudiant`)
- `include_self` : Inclure l'expéditeur (défaut: false)

### 5. **Obtenir les Destinataires Disponibles**

#### `GET /api/v1/notifications/recipients`
Récupérer la liste des utilisateurs et rôles disponibles.

**Réponse :**
```json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "roles": ["admin"]
    }
  ],
  "roles": [
    {
      "name": "admin",
      "users_count": 3
    },
    {
      "name": "employee",
      "users_count": 8
    }
  ]
}
```

## 🎨 **Types de Notifications**

| Type | Icône par défaut | Couleur par défaut | Usage |
|------|------------------|-------------------|-------|
| `admin_action` | `settings` | `blue` | Actions administratives |
| `new_message` | `message` | `green` | Nouveaux messages |
| `subscription` | `credit-card` | `purple` | Abonnements |
| `profile_reminder` | `user` | `orange` | Rappels de profil |
| `custom` | `bell` | `gray` | Notifications personnalisées |

## 💡 **Exemples d'Utilisation Frontend**

### TypeScript/React Hook pour Envoyer une Notification

```typescript
const sendNotification = async (notificationData: {
  type: string;
  title: string;
  message: string;
  recipients: number[];
  data?: any;
  icon?: string;
  color?: string;
}) => {
  try {
    const response = await fetch('/api/v1/notifications/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(notificationData)
    });
    
    const result = await response.json();
    
    if (response.ok) {
      console.log(`Notification envoyée à ${result.sent_count} utilisateur(s)`);
      return result;
    } else {
      throw new Error(result.error || 'Erreur lors de l\'envoi');
    }
  } catch (error) {
    console.error('Erreur:', error);
    throw error;
  }
};
```

### Envoyer à un Rôle Spécifique

```typescript
const notifyAllAdmins = async (title: string, message: string) => {
  return sendNotificationToRole({
    role: 'admin',
    type: 'admin_action',
    title,
    message,
    icon: 'alert-circle',
    color: 'red'
  });
};
```

### Composant React pour Créer une Notification

```tsx
const NotificationSender = () => {
  const [recipients, setRecipients] = useState([]);
  const [formData, setFormData] = useState({
    type: 'custom',
    title: '',
    message: '',
    selectedUsers: [],
    icon: 'bell',
    color: 'blue'
  });

  const handleSend = async () => {
    try {
      await sendNotification({
        type: formData.type,
        title: formData.title,
        message: formData.message,
        recipients: formData.selectedUsers,
        icon: formData.icon,
        color: formData.color
      });
      
      alert('Notification envoyée avec succès !');
    } catch (error) {
      alert('Erreur lors de l\'envoi');
    }
  };

  return (
    <div className="notification-sender">
      <input 
        placeholder="Titre"
        value={formData.title}
        onChange={(e) => setFormData({...formData, title: e.target.value})}
      />
      <textarea 
        placeholder="Message"
        value={formData.message}
        onChange={(e) => setFormData({...formData, message: e.target.value})}
      />
      <button onClick={handleSend}>Envoyer</button>
    </div>
  );
};
```

## 🔧 **Gestion d'Erreurs**

### Codes de Réponse Courants

- `200` : Succès
- `404` : Notification/Utilisateur non trouvé
- `422` : Données de validation invalides
- `401` : Non authentifié
- `500` : Erreur serveur

### Exemple de Gestion d'Erreur

```typescript
try {
  const response = await fetch('/api/v1/notifications/send', {
    method: 'POST',
    headers: headers,
    body: JSON.stringify(data)
  });
  
  const result = await response.json();
  
  if (!response.ok) {
    switch (response.status) {
      case 422:
        console.error('Données invalides:', result.errors);
        break;
      case 404:
        console.error('Utilisateurs non trouvés');
        break;
      default:
        console.error('Erreur:', result.error);
    }
    return;
  }
  
  console.log('Succès:', result);
} catch (error) {
  console.error('Erreur réseau:', error);
}
```

## ✅ **Checklist d'Implémentation**

- [ ] Configuration de l'authentification Sanctum
- [ ] Implémentation des hooks de récupération des notifications
- [ ] Interface de création de notifications
- [ ] Sélecteur d'utilisateurs/rôles
- [ ] Gestion des notifications en temps réel (optionnel avec WebSockets)
- [ ] Gestion des erreurs et feedback utilisateur
- [ ] Tests des différents types de notifications

Cette API complète vous permet de gérer entièrement les notifications depuis votre frontend React/TypeScript via des appels REST standard.
