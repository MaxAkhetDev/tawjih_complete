# � Endpoints Notifications API - TAWJIH

## **Base URL**
```
http://votre-domaine.com/api/v1
```

## **Headers requis**
```http
Authorization: Bearer {token}
Content-Type: application/json
Accept: application/json
```

## **1. Récupérer toutes les notifications**
```http
GET /notifications
```
**Réponse :**
```json
{
  "notifications": [
    {
      "id": "uuid-string",
      "type": "App\\Notifications\\NewMessageNotification",
      "notifiable_type": "App\\Models\\User",
      "notifiable_id": 1,
      "data": {
        "type": "new_message",
        "title": "Nouveau Message",
        "message": "Vous avez reçu un nouveau message de John Doe",
        "icon": "💬",
        "color": "#2196f3",
        "data": {
          "message_id": 123,
          "sender_id": 456,
          "sender_name": "John Doe",
          "subject": "Demande d'information",
          "action_url": "/messages/123",
          "created_at": "2025-09-05T10:30:00.000Z"
        }
      },
      "read_at": null,
      "created_at": "2025-09-05T10:30:00.000000Z",
      "updated_at": "2025-09-05T10:30:00.000000Z"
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

## **2. Récupérer les notifications non-lues**
```http
GET /notifications/unread
```
**Réponse :**
```json
{
  "notifications": [...]
}
```

## **3. Compteur de notifications non-lues**
```http
GET /notifications/unread-count
```
**Réponse :**
```json
{
  "unread_count": 3
}
```

## **4. Marquer une notification comme lue**
```http
PATCH /notifications/{id}/read
```
**Réponse :**
```json
{
  "success": true
}
```

## **5. Marquer toutes les notifications comme lues**
```http
PATCH /notifications/mark-all-read
```
**Réponse :**
```json
{
  "success": true
}
```

## **6. Supprimer une notification**
```http
DELETE /notifications/{id}
```
**Réponse :**
```json
{
  "success": true
}
```

## **Types de notifications disponibles**

### **new_message** - Nouveau message
```json
{
  "type": "new_message",
  "title": "Nouveau Message",
  "message": "Vous avez reçu un nouveau message de John Doe",
  "icon": "💬",
  "color": "#2196f3",
  "data": {
    "message_id": 123,
    "sender_id": 456,
    "sender_name": "John Doe",
    "subject": "Demande d'information",
    "action_url": "/messages/123",
    "created_at": "2025-09-05T10:30:00.000Z"
  }
}
```

### **new_abonnement** - Nouvel abonnement
```json
{
  "type": "new_abonnement",
  "title": "Nouvel Abonnement",
  "message": "Un nouvel étudiant s'est abonné à une offre",
  "icon": "📝",
  "color": "#4caf50",
  "data": {
    "abonnement_id": 789,
    "etudiant_id": 123,
    "offre_id": 456,
    "montant": 1500,
    "methode": "carte_bancaire",
    "action_url": "/admin/abonnements",
    "created_at": "2025-09-05T10:30:00.000Z"
  }
}
```

### **admin_action** - Action administrative
```json
{
  "type": "admin_action",
  "title": "Document Validé",
  "message": "Marie Dubois (secretaire) a validé un document",
  "icon": "✅",
  "color": "#28a745",
  "data": {
    "action": "document_validated",
    "actor_id": 123,
    "actor_name": "Marie Dubois",
    "actor_role": "secretaire",
    "target_type": "Document",
    "target_id": 456,
    "action_url": "/admin/documents/456",
    "priority": "medium",
    "created_at": "2025-09-05T10:30:00.000Z"
  }
}
```

### **profile_completion_reminder** - Rappel profil
```json
{
  "type": "profile_completion_reminder",
  "title": "Complétez votre Profil",
  "message": "Votre profil est complété à 60%. Complétez-le pour accéder à plus de fonctionnalités.",
  "icon": "👤",
  "color": "#ff9800",
  "data": {
    "completion_percentage": 60,
    "action_url": "/profile/edit",
    "priority": "medium",
    "created_at": "2025-09-05T10:30:00.000Z"
  }
}
```
