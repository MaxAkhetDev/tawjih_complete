# 💬 Système de Messagerie Simple avec Restrictions de Rôles - API Documentation

## Vue d'ensemble

Un système de messagerie basique avec **restrictions par rôles** :
- **Étudiants** : Peuvent uniquement envoyer des messages privés à leur conseiller
- **Conseillers/Admins** : Peuvent envoyer des messages privés et broadcast

## 🔐 Restrictions par Rôle

### 👨‍🎓 Étudiants
- ✅ Messages privés **uniquement à leur conseiller**
- ❌ Messages privés à d'autres utilisateurs
- ❌ Messages broadcast
- ✅ Lecture de tous leurs messages reçus

### 👩‍💼 Conseillers & Admins
- ✅ Messages privés à tous les utilisateurs
- ✅ Messages broadcast à plusieurs utilisateurs
- ✅ Lecture de tous leurs messages

## 🏗️ Structure Simple

### Modèle unique : Message
- `sender_id` : Expéditeur
- `receiver_id` : Destinataire (null pour broadcast)
- `content` : Contenu texte
- `type` : 'private' ou 'broadcast'
- `broadcast_recipients` : Array des IDs pour broadcast
- `is_read` / `read_at` : Statut de lecture

## 📍 Endpoints API

### 1. Lister tous les messages de l'utilisateur
```http
GET /api/v1/messages/?page=1&per_page=50
```

### 2. Envoyer un message privé
```http
POST /api/v1/messages/send-private
```

**Body :**
```json
{
  "receiver_id": 5,
  "content": "Bonjour ! J'espère que tout va bien."
}
```

**Réponses possibles :**

✅ **Succès (étudiant → conseiller) :**
```json
{
  "status": true,
  "message": "Message envoyé avec succès.",
  "data": {
    "id": 15,
    "content": "Bonjour ! J'espère que tout va bien.",
    "type": "private",
    "created_at": "2024-01-15T10:00:00Z",
    "sender": {
      "id": 1,
      "nom": "Alami",
      "prenom": "Ahmed"
    },
    "receiver": {
      "id": 5,
      "nom": "Benali",
      "prenom": "Fatima"
    }
  }
}
```

❌ **Erreur (étudiant → autre utilisateur) :**
```json
{
  "status": false,
  "message": "En tant qu'étudiant, vous ne pouvez envoyer des messages qu'à votre conseiller."
}
```

### 3. Envoyer un message broadcast
```http
POST /api/v1/messages/send-broadcast
```

**Body :**
```json
{
  "recipients": [2, 3, 4, 5],
  "content": "Réunion demain à 14h en salle de conférence."
}
```

❌ **Erreur (étudiant tentant un broadcast) :**
```json
{
  "status": false,
  "message": "Les étudiants ne peuvent pas envoyer de messages broadcast. Utilisez les messages privés à votre conseiller."
}
```

### 4. Obtenir les infos du conseiller (étudiants uniquement)
```http
GET /api/v1/messages/my-counselor
```

**Réponse :**
```json
{
  "status": true,
  "counselor": {
    "id": 5,
    "nom": "Benali",
    "prenom": "Fatima",
    "email": "fatima.benali@example.com",
    "profile_picture": "users/fatima.jpg",
    "role": "conseiller",
    "unread_messages_count": 2,
    "last_message": {
      "content": "N'hésitez pas si vous avez des questions.",
      "created_at": "2024-01-15T15:30:00Z",
      "is_sent_by_me": false
    },
    "can_message": true
  }
}
```

### 5. Voir la conversation avec un utilisateur
```http
GET /api/v1/messages/conversation/{userId}?page=1&per_page=50
```

**Note :** Les étudiants ne peuvent voir que les conversations avec leur conseiller.

### 6. Liste des contacts
```http
GET /api/v1/messages/contacts
```

**Pour un étudiant :**
```json
{
  "status": true,
  "contacts": [
    {
      "id": 5,
      "nom": "Benali",
      "prenom": "Fatima",
      "email": "fatima.benali@example.com",
      "profile_picture": "users/fatima.jpg",
      "role": "conseiller",
      "unread_count": 2,
      "last_message": {
        "content": "À bientôt !",
        "created_at": "2024-01-15T15:30:00Z",
        "is_sent_by_me": false
      }
    }
  ]
}
```

**Pour un conseiller/admin :**
```json
{
  "status": true,
  "contacts": [
    {
      "id": 2,
      "nom": "Alami",
      "prenom": "Ahmed",
      "role": "etudiant",
      "unread_count": 1,
      "last_message": {
        "content": "Merci pour vos conseils !",
        "created_at": "2024-01-15T14:20:00Z",
        "is_sent_by_me": false
      }
    },
    {
      "id": 3,
      "nom": "Hassani",
      "prenom": "Omar",
      "role": "etudiant",
      "unread_count": 0,
      "last_message": null
    }
  ]
}
```

### 7. Autres endpoints (inchangés)
- `POST /api/v1/messages/mark-read` - Marquer comme lu
- `GET /api/v1/messages/unread-count` - Compter non lus
- `DELETE /api/v1/messages/{id}` - Supprimer message

## 🚀 Cas d'usage avec restrictions

### 1. Étudiant contactant son conseiller ✅
```json
{
  "receiver_id": 5,
  "content": "Bonjour, j'aimerais prendre un rendez-vous pour discuter de mon orientation."
}
```

### 2. Étudiant tentant de contacter un autre étudiant ❌
```json
{
  "receiver_id": 3,
  "content": "Salut, tu peux m'aider avec le devoir ?"
}
```
**Réponse :** `403 Forbidden - En tant qu'étudiant, vous ne pouvez envoyer des messages qu'à votre conseiller.`

### 3. Conseiller envoyant un broadcast ✅
```json
{
  "recipients": [2, 3, 4],
  "content": "Rappel : Les inscriptions ferment vendredi."
}
```

### 4. Étudiant tentant un broadcast ❌
```json
{
  "recipients": [2, 3, 4],
  "content": "Qui veut réviser ensemble ?"
}
```
**Réponse :** `403 Forbidden - Les étudiants ne peuvent pas envoyer de messages broadcast.`

## 🔗 Relation Étudiant-Conseiller

Le système utilise la table `etudiants` avec le champ `conseiller_id` pour déterminer le conseiller assigné à chaque étudiant.

```sql
-- Relation dans la table etudiants
etudiants.conseiller_id -> users.id
```

## 🛠️ Test avec Fiddler

### Headers requis
```
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json
Accept: application/json
```

### Test selon le rôle

**En tant qu'étudiant :**
1. `GET /api/v1/messages/my-counselor` - Voir son conseiller
2. `POST /api/v1/messages/send-private` - Message au conseiller ✅
3. `POST /api/v1/messages/send-private` - Message à un autre ❌
4. `POST /api/v1/messages/send-broadcast` - Broadcast ❌

**En tant que conseiller :**
1. `POST /api/v1/messages/send-private` - Message à n'importe qui ✅
2. `POST /api/v1/messages/send-broadcast` - Broadcast ✅
3. `GET /api/v1/messages/contacts` - Tous les contacts

## ✅ Sécurité implémentée

- ✅ Vérification des rôles avec Spatie Permissions
- ✅ Validation de la relation étudiant-conseiller
- ✅ Restriction des destinataires pour les étudiants
- ✅ Blocage des broadcasts pour les étudiants
- ✅ Messages d'erreur explicites
- ✅ Validation des données d'entrée

Le système garantit que les étudiants ne peuvent communiquer qu'avec leur conseiller assigné ! 🔒
