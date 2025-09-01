# 🐛 Correction du système de broadcast - Rôles et permissions

## ❌ **Problèmes identifiés et corrigés** :

### **1. Rôles incorrects** :
- **Erreur** : Le code utilisait un rôle fictif "conseiller" qui n'existe pas
- **Correction** : Utilisation des vrais rôles : `secretaire` et `employee`

### **2. Permissions de broadcast incorrectes** :
- **Avant** : `canSendBroadcast = userRole === 'conseiller' || userRole === 'admin' || userRole === 'employee' || userRole === 'secretaire'`
- **Après** : `canSendBroadcast = !isStudent` (tous sauf étudiants)

### **3. Mapping des rôles** :
- **Corrigé** : `MessagerieSecretaire.tsx` passe maintenant `userRole="secretaire"` au lieu de `"conseiller"`
- **Corrigé** : Fonctions d'icônes et couleurs pour supporter `secretaire` au lieu de `conseiller`
- **Corrigé** : `getRoleDisplayName()` retourne "Secrétaire" pour le rôle `secretaire`

---

## ✅ **Changements apportés** :

### **Hook useMessaging.ts** :
```typescript
// AVANT
const canSendBroadcast = userRole === 'conseiller' || userRole === 'admin' || userRole === 'employee' || userRole === 'secretaire';

// APRÈS
const canSendBroadcast = !isStudent; // Simplifié selon le contrôleur Laravel
```

### **MessagerieModerne.tsx** :
```typescript
// AVANT
case 'conseiller':
  return <Users className="w-4 h-4 text-blue-500" />;

// APRÈS  
case 'secretaire':
  return <Users className="w-4 h-4 text-blue-500" />;
```

### **MessagerieSecretaire.tsx** :
```typescript
// AVANT
<MessagerieModerne userRole="conseiller" userId={user.id} />

// APRÈS
<MessagerieModerne userRole="secretaire" userId={user.id} />
```

### **messagingHelpers.ts** :
```typescript
// AVANT
'conseiller': 'Conseiller',

// APRÈS
'secretaire': 'Secrétaire',
```

---

## 🧪 **Tests recommandés** :

### **1. Test avec un utilisateur secrétaire** :
- [ ] Se connecter en tant que secrétaire
- [ ] Vérifier que le bouton "Diffusion" apparaît
- [ ] Cliquer sur "Diffusion" → Modal doit s'ouvrir
- [ ] Sélectionner des étudiants destinataires
- [ ] Écrire un message et envoyer
- [ ] Vérifier les logs console pour voir les étapes

### **2. Test avec un utilisateur employé** :
- [ ] Se connecter en tant qu'employé  
- [ ] Répéter les mêmes tests que pour secrétaire

### **3. Test avec un étudiant** :
- [ ] Se connecter en tant qu'étudiant
- [ ] Vérifier que le bouton "Diffusion" n'apparaît PAS

### **4. Test avec un admin** :
- [ ] Se connecter en tant qu'admin
- [ ] Vérifier que le bouton "Diffusion" apparaît
- [ ] Tester l'envoi de broadcast

---

## 🔍 **Logs de débogage ajoutés** :

La fonction `sendBroadcast` affiche maintenant :
- ✅ Paramètres reçus (contenu, destinataires, permissions)
- ✅ Vérification des permissions par rôle
- ✅ Réponse de l'API
- ✅ Messages d'erreur détaillés

Pour déboguer :
1. Ouvrir la console du navigateur (F12)
2. Tenter d'envoyer un broadcast
3. Analyser les logs avec préfixes 🚀📤📥✅❌

---

## 🎯 **Points d'attention** :

### **Contrôleur Laravel vs Frontend** :
- Le contrôleur vérifie `!$user->hasRole('etudiant')` pour le broadcast
- Le frontend vérifie maintenant `!isStudent` (équivalent)

### **Structure des rôles** :
- **admin** : Administrateur système
- **secretaire** : Secrétaire/conseiller 
- **employee** : Employé/conseiller
- **etudiant** : Étudiant (ne peut pas faire de broadcast)

### **Prochaines étapes si ça ne marche toujours pas** :
1. Vérifier que l'utilisateur connecté a bien le bon rôle
2. Contrôler la réponse de l'API `/api/v1/messages/send-broadcast`
3. Vérifier les logs Laravel pour erreurs côté backend
4. Tester avec Postman l'endpoint broadcast directement
