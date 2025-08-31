# Documentation - Gestion des Photos de Profil

## Vue d'ensemble

Le système de gestion des photos de profil permet aux utilisateurs d'uploader, mettre à jour et supprimer leurs photos de profil. Les fichiers sont stockés dans `storage/app/public/profile_pictures/` et sont accessibles via l'URL publique.

## Nouveaux Champs Utilisateur

Les champs suivants ont été ajoutés au modèle User :

- `phone` (renommé de `tel`) - Numéro de téléphone
- `address` - Adresse (nullable)
- `profile_picture` - Chemin vers la photo de profil (nullable)
- `status` - Statut du compte (`active`, `inactive`, `pending`) - défaut: `active`
- `position` - Poste/fonction (nullable)
- `last_login` - Dernière connexion (nullable, mis à jour automatiquement)

## API Endpoints

### 1. Upload de Photo de Profil

**POST** `/api/v1/users/{id}/profile-picture`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Body:**
```
profile_picture: (file) - Image JPEG, PNG, JPG, GIF (max 2MB)
```

**Réponse:**
```json
{
  "message": "Profile picture uploaded successfully",
  "profile_picture_url": "http://localhost:8000/storage/profile_pictures/1_abc123.jpg",
  "user": {
    "id": "1",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St",
    "role": "etudiant",
    "created_at": "2025-08-29T10:00:00.000000Z",
    "profile_picture": "http://localhost:8000/storage/profile_pictures/1_abc123.jpg",
    "status": "active",
    "position": null,
    "last_login": "2025-08-29T10:00:00.000000Z"
  }
}
```

### 2. Suppression de Photo de Profil

**DELETE** `/api/v1/users/{id}/profile-picture`

**Headers:**
```
Authorization: Bearer {token}
```

**Réponse:**
```json
{
  "message": "Profile picture deleted successfully",
  "user": { ... }
}
```

### 3. Récupération du Profil

**GET** `/api/v1/profile`

**Headers:**
```
Authorization: Bearer {token}
```

**Réponse:**
```json
{
  "id": "1",
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "address": "123 Main St",
  "role": "etudiant",
  "created_at": "2025-08-29T10:00:00.000000Z",
  "profile_picture": "http://localhost:8000/storage/profile_pictures/1_abc123.jpg",
  "status": "active",
  "position": null,
  "last_login": "2025-08-29T10:00:00.000000Z"
}
```

### 4. Mise à jour du Profil (avec photo optionnelle)

**PUT** `/api/v1/profile`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Body:**
```
first_name: (string, optional)
last_name: (string, optional)
email: (string, optional)
phone: (string, optional)
address: (string, optional)
profile_picture: (file, optional) - Image JPEG, PNG, JPG, GIF (max 2MB)
position: (string, optional)
password: (string, optional)
password_confirmation: (string, required if password is provided)
```

### 5. Enregistrement avec Photo

**POST** `/api/v1/register`

**Headers:**
```
Content-Type: multipart/form-data
```

**Body:**
```
first_name: (string, required)
last_name: (string, required)
email: (string, required)
password: (string, required)
password_confirmation: (string, required)
phone: (string, required)
role: (string, required) - admin|employee|secretaire|etudiant
address: (string, optional)
profile_picture: (file, optional) - Image JPEG, PNG, JPG, GIF (max 2MB)
status: (string, optional) - active|inactive|pending
position: (string, optional)
```

## Gestion des Fichiers

### Structure des Dossiers
```
storage/
  app/
    public/
      profile_pictures/
        1_abc123.jpg
        2_def456.png
        ...
```

### URLs Publiques
Les photos sont accessibles via : `{APP_URL}/storage/profile_pictures/{filename}`

### Nettoyage Automatique
- Lors de l'upload d'une nouvelle photo, l'ancienne est automatiquement supprimée
- Lors de la suppression d'un utilisateur, sa photo devrait être supprimée (à implémenter si nécessaire)

## Validation

- **Types de fichiers acceptés :** JPEG, PNG, JPG, GIF
- **Taille maximum :** 2MB
- **Nommage automatique :** `{user_id}_{random_string}.{extension}`

## Sécurité

- Validation des types MIME
- Limitation de la taille des fichiers
- Génération de noms uniques pour éviter les conflits
- Authentification requise pour toutes les opérations

## Interface TypeScript

```typescript
export interface ProfileData {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  address?: string;
  role: string;
  created_at: string;
  profile_picture?: string; // URL complète vers l'image
  status?: 'active' | 'inactive' | 'pending';
  position?: string;
  last_login?: string;
}
```

## Exemple d'utilisation Frontend

```javascript
// Upload de photo de profil
const formData = new FormData();
formData.append('profile_picture', fileInput.files[0]);

fetch('/api/v1/users/1/profile-picture', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
  },
  body: formData
})
.then(response => response.json())
.then(data => {
  console.log('Photo uploadée:', data.profile_picture_url);
});
```
