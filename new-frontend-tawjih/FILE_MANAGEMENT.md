# Gestion des Fichiers - Frontend avec Laravel Backend

## Configuration

### Variables d'environnement
```env
# URL de base de l'API Laravel
VITE_API_URL=http://localhost:8000

# URL pour les fichiers statiques (optionnel)
VITE_STORAGE_URL=http://localhost:8000/storage
```

### Laravel Storage Configuration
Assurez-vous que Laravel est configuré correctement :

```bash
# Créer le lien symbolique storage
php artisan storage:link
```

## Utilisation

### 1. Utilitaires de fichiers (`src/utils/fileUtils.ts`)

#### `getFileUrl(filePath)`
Convertit un chemin de fichier backend en URL complète accessible depuis le frontend.

```typescript
import { getFileUrl } from '../../utils/fileUtils';

// Exemples d'utilisation
const photoUrl = getFileUrl('profiles/user-123.jpg');
// Résultat: "http://localhost:8000/storage/profiles/user-123.jpg"

const docUrl = getFileUrl('/storage/documents/certificat.pdf');
// Résultat: "http://localhost:8000/storage/documents/certificat.pdf"
```

#### `getProfilePictureUrl(profilePicture)`
Spécialement pour les photos de profil.

```typescript
const profileUrl = getProfilePictureUrl(user.profile_picture);
```

### 2. Composant FileDisplay

Composant réutilisable pour afficher des fichiers avec gestion d'erreurs :

```tsx
import FileDisplay from './FileDisplay';

// Photo de profil
<FileDisplay
  filePath={user.profile_picture}
  alt="Photo de profil"
  className="w-24 h-24 rounded-full object-cover"
  fallbackIcon="user"
/>

// Document
<FileDisplay
  filePath={document.file_path}
  alt="Document"
  className="w-full h-48 object-cover"
  fallbackIcon="file"
  showFileName={true}
  onClick={() => openDocument(document)}
/>
```

### 3. Upload de fichiers

#### Photos de profil
```typescript
const handleFileUpload = async (file: File) => {
  try {
    const result = await profileApi.uploadProfilePicture(file);
    // result.profile_picture_url contient l'URL complète
    setUserInfo(prev => ({
      ...prev,
      profile_picture: result.profile_picture_url
    }));
  } catch (error) {
    console.error('Erreur upload:', error);
  }
};
```

#### Documents généraux
```typescript
const uploadDocument = async (file: File, documentType: string) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', documentType);
  
  const response = await api.post('/api/v1/fichiers', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  
  return response.data;
};
```

## Types de fichiers supportés

### Images
- Extensions: jpg, jpeg, png, gif, webp, svg, bmp
- Affichage automatique avec `<img>`
- Fallback vers icône en cas d'erreur

### Documents
- Tous types de fichiers
- Icône de fichier si pas une image
- Download via endpoint API sécurisé

## Gestion des erreurs

### 1. Image non trouvée
```typescript
<img
  src={getFileUrl(filePath)}
  onError={(e) => {
    console.error('Fichier non trouvé:', filePath);
    // Afficher icône par défaut
  }}
/>
```

### 2. Utilisation du composant FileDisplay
Le composant gère automatiquement :
- Vérification de l'existence du fichier
- Fallback vers icône appropriée
- Logs d'erreur pour debug
- Loading lazy pour performance

## Exemples d'intégration

### 1. Dans UserProfile
```tsx
<FileDisplay
  filePath={userInfo.profile_picture}
  alt={`${userInfo.first_name} ${userInfo.last_name}`}
  className="w-24 h-24 rounded-full object-cover"
  fallbackIcon="user"
/>
```

### 2. Dans une liste de documents
```tsx
{documents.map(doc => (
  <FileDisplay
    key={doc.id}
    filePath={doc.file_path}
    alt={doc.name}
    className="w-32 h-32 object-cover border rounded"
    fallbackIcon="file"
    showFileName={true}
    onClick={() => downloadDocument(doc.id)}
  />
))}
```

### 3. Preview avec download
```tsx
const DocumentPreview = ({ document }) => {
  const fileUrl = getFileUrl(document.file_path);
  const isImage = isImageFile(document.file_path);
  
  return (
    <div className="border rounded p-4">
      <FileDisplay
        filePath={document.file_path}
        className="w-full h-48 object-cover"
        fallbackIcon="file"
        showFileName={true}
      />
      <div className="mt-2 flex justify-between">
        <span>{document.name}</span>
        <a
          href={getDownloadUrl(document.id, document.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          Télécharger
        </a>
      </div>
    </div>
  );
};
```

## Sécurité

### 1. URLs de download sécurisées
```typescript
// Utilise l'authentification Sanctum
const downloadUrl = getDownloadUrl(fileId, fileName);
// Génère: http://localhost:8000/api/v1/fichiers/123/download?filename=document.pdf
```

### 2. Validation côté backend
Assurez-vous que Laravel valide :
- Types de fichiers autorisés
- Taille maximale
- Permissions utilisateur
- Sanitisation des noms de fichiers

## Troubleshooting

### 1. Images ne s'affichent pas
- Vérifier que `php artisan storage:link` a été exécuté
- Vérifier les permissions du dossier `storage/app/public`
- Vérifier la configuration `FILESYSTEM_DISK` dans `.env`

### 2. URLs incorrectes
- Vérifier `VITE_API_URL` dans `.env`
- Vérifier que le backend retourne les bons chemins
- Utiliser les outils de développement pour inspecter les URLs générées

### 3. Erreurs CORS
- Configurer CORS dans Laravel pour accepter les requêtes du frontend
- Vérifier les headers dans `config/cors.php`
