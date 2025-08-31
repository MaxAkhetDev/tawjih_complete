# Debug des Images de Profil - Guide de Résolution

## 🔍 **Problème Identifié**

L'image de profil ne s'affiche pas dans le Header mais fonctionne dans le profil utilisateur.

### **Erreur Console**
```
FileDisplay.tsx:40 Erreur de chargement du fichier: profile_pictures/24_HvX2b2Zm3q.png 
URL: http://localhost:8000/storage/profile_pictures/24_HvX2b2Zm3q.png
```

## 🔧 **Corrections Appliquées**

### **1. Uniformisation des champs utilisateur**
- ✅ **Avant** : `user?.first_name` et `user?.last_name` (incorrect)
- ✅ **Après** : `user?.prenom` et `user?.nom` (correct)

### **2. Ajout de debugging avancé**
```typescript
// Dans fileUtils.ts
console.log('🔍 FileUtils Debug:', {
  originalPath: filePath,
  baseUrl: baseUrl,
  finalUrl: url,
  envVars: {
    VITE_STORAGE_URL: import.meta.env.VITE_STORAGE_URL,
    VITE_API_URL: import.meta.env.VITE_API_URL
  }
});
```

### **3. Fonction de test d'URLs multiples**
```typescript
export const getWorkingFileUrl = async (filePath: string | null | undefined): Promise<string | null> => {
  const possibleUrls = [
    getFileUrl(filePath),
    `http://localhost:8000/storage/${filePath}`,
    `http://127.0.0.1:8000/storage/${filePath}`,
    `http://localhost:8000/public/storage/${filePath}`,
    `http://localhost:8000/${filePath}`,
  ];
  
  // Teste chaque URL pour trouver celle qui fonctionne
}
```

## 🕵️ **Instructions de Debug**

### **Étape 1: Vérifier les variables d'environnement**
Ouvrir la console et vérifier :
```javascript
console.log('VITE_STORAGE_URL:', import.meta.env.VITE_STORAGE_URL);
console.log('VITE_API_URL:', import.meta.env.VITE_API_URL);
```

### **Étape 2: Vérifier les données utilisateur**
Dans la console, rechercher :
```
🔍 Header Debug - User profile picture: profile_pictures/24_HvX2b2Zm3q.png
🔍 Header Debug - Full user object: { ... }
```

### **Étape 3: Analyser les URLs générées**
Rechercher dans la console :
```
🔍 FileUtils Debug: {
  originalPath: "profile_pictures/24_HvX2b2Zm3q.png",
  baseUrl: "http://localhost:8000",
  finalUrl: "http://localhost:8000/storage/profile_pictures/24_HvX2b2Zm3q.png"
}
```

## 🛠️ **Solutions Possibles**

### **Solution 1: Vérifier le serveur Laravel**
```bash
# S'assurer que le serveur Laravel fonctionne
php artisan serve

# Vérifier que le lien symbolique storage existe
php artisan storage:link
```

### **Solution 2: Tester manuellement l'URL**
Ouvrir dans le navigateur :
```
http://localhost:8000/storage/profile_pictures/24_HvX2b2Zm3q.png
```

### **Solution 3: Vérifier les permissions**
```bash
# Dans le projet Laravel
chmod -R 755 storage/
chmod -R 755 public/storage/
```

### **Solution 4: Variables d'environnement**
Créer/vérifier le fichier `.env` :
```env
VITE_API_URL=http://localhost:8000
VITE_STORAGE_URL=http://localhost:8000
```

## 🎯 **Différences Header vs Profil**

### **Header (problématique)**
- Utilise le composant `FileDisplay`
- Chargé dans la navigation globale
- Possible problème de timing/cache

### **Profil (fonctionne)**
- Même composant `FileDisplay`
- Chargé dans une page dédiée
- Données potentiellement différentes

## 📋 **Checklist de Vérification**

- ✅ **Champs utilisateur** : `prenom/nom` au lieu de `first_name/last_name`
- ✅ **Debug logs** : Activés dans fileUtils et FileDisplay
- ✅ **Fonction test** : `getWorkingFileUrl()` pour tester multiple URLs
- ⏳ **Variables env** : À vérifier dans la console
- ⏳ **Serveur Laravel** : À vérifier (artisan serve + storage:link)
- ⏳ **URL manuelle** : À tester dans le navigateur

## 🔄 **Prochaines Étapes**

1. **Recharger l'application** et vérifier les logs de debug
2. **Tester l'URL manuellement** dans le navigateur
3. **Vérifier le serveur Laravel** et les permissions
4. **Ajuster les variables d'environnement** si nécessaire

Le problème devrait maintenant être plus facile à identifier grâce aux logs de debug ! 🧡
