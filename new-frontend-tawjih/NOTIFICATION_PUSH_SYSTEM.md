# 🔔 Système de Notifications Push - Documentation

## 📋 **Vue d'ensemble**

Ce système permet d'afficher des **notifications du navigateur** en temps réel lorsque l'utilisateur reçoit de nouvelles notifications, même quand l'application est en arrière-plan.

## ⚡ **Fonctionnalités**

### **🌐 Notifications du navigateur**
- ✅ **Alertes en temps réel** même en arrière-plan
- ✅ **Son de notification** personnalisable
- ✅ **Icônes différenciées** selon le type
- ✅ **Clics pour redirection** automatique
- ✅ **Auto-fermeture** après 5 secondes

### **🔄 Surveillance automatique**
- ✅ **Vérification périodique** toutes les 30 secondes
- ✅ **Détection des nouvelles notifications**
- ✅ **Démarrage automatique** à la connexion
- ✅ **Arrêt automatique** à la déconnexion

### **🎨 Interface utilisateur**
- ✅ **Banner de permission** pour autoriser les notifications
- ✅ **Intégration transparente** dans le layout
- ✅ **Respect des préférences** utilisateur

## 🏗️ **Architecture**

### **Hooks personnalisés**

#### **`useBrowserNotifications`**
```typescript
const { permission, requestPermission, showNotification, isSupported } = useBrowserNotifications();
```
- Gère les permissions de notification
- Affiche les notifications du navigateur
- Vérifie le support du navigateur

#### **`useNotificationWatcher`**
```typescript
const { startWatching, stopWatching, isWatching } = useNotificationWatcher();
```
- Surveille les nouvelles notifications
- Déclenche les alertes automatiquement
- Gère le cycle de vie de la surveillance

### **Composants**

#### **`NotificationPermissionBanner`**
- Banner demandant l'autorisation des notifications
- Interface claire avec boutons d'action
- Auto-masquage une fois autorisé

#### **`NotificationManager`**
- Gestionnaire principal intégré dans le layout
- Démarre automatiquement la surveillance
- Affiche le banner si nécessaire

### **Configuration**

#### **`notificationConfig.ts`**
```typescript
export const NotificationConfig = {
  checkInterval: 30000,        // Vérification toutes les 30s
  displayDuration: 5000,       // Affichage 5s
  sounds: { ... },            // Sons par type
  icons: { ... },             // Icônes par type
  messages: { ... },          // Messages personnalisés
  getRedirectUrl: () => {},   // Redirections contextuelles
};
```

## 🔧 **Types de notifications supportés**

### **Types prédéfinis** :
```typescript
new_message              // Nouveau message
profile_completion_reminder  // Rappel profil
new_abonnement          // Nouvel abonnement
conseiller_assigned     // Conseiller assigné
candidature_status      // Statut candidature
document_request        // Document demandé
payment_reminder        // Rappel paiement
```

### **Personnalisation par type** :
- **Titre** personnalisé
- **Message** contextuel
- **Icône** dédiée
- **Son** spécifique
- **Redirection** appropriée

## 🎵 **Configuration des sons**

### **Sons par défaut** :
```typescript
sounds: {
  default: 'data:audio/wav;base64...',  // Son intégré
  newMessage: '/sounds/message.mp3',
  profileReminder: '/sounds/reminder.mp3',
  abonnement: '/sounds/success.mp3',
  conseiller: '/sounds/assign.mp3',
}
```

### **Ajout de nouveaux sons** :
1. Placer les fichiers audio dans `/public/sounds/`
2. Référencer dans `notificationConfig.ts`
3. Associer au type de notification

## 🎨 **Configuration des icônes**

### **Icônes par défaut** :
```typescript
icons: {
  default: '/favicon.ico',
  newMessage: '/icons/message.png',
  profileReminder: '/icons/profile.png',
  abonnement: '/icons/subscription.png',
  conseiller: '/icons/advisor.png',
}
```

### **Ajout de nouvelles icônes** :
1. Placer les images dans `/public/icons/`
2. Format recommandé : PNG 64x64 pixels
3. Référencer dans `notificationConfig.ts`

## 🔗 **Redirections contextuelles**

### **URL générées automatiquement** :
```typescript
// Selon le rôle et le type de notification
/student/notifications    // Général
/admin/messagerie        // Message pour admin
/employee/profil         // Profil pour employee
/secretaire/candidatures // Candidatures pour secrétaire
```

### **Logique de redirection** :
```typescript
getRedirectUrl(role: string, type: string, data?: any): string
```

## 🚀 **Utilisation**

### **1. Intégration automatique**
Le système est intégré dans `Layout.tsx` :
```tsx
import NotificationManager from '../ui/NotificationManager.tsx';

// Dans le JSX
<NotificationManager />
```

### **2. Permission utilisateur**
Un banner s'affiche automatiquement pour demander l'autorisation :
```tsx
<NotificationPermissionBanner />
```

### **3. Surveillance automatique**
La surveillance démarre automatiquement à la connexion :
```typescript
useNotificationWatcher(); // Dans NotificationManager
```

## ⚙️ **Configuration avancée**

### **Modifier l'intervalle de vérification** :
```typescript
// Dans notificationConfig.ts
checkInterval: 15000, // Vérifier toutes les 15 secondes
```

### **Changer la durée d'affichage** :
```typescript
// Dans notificationConfig.ts
displayDuration: 10000, // Afficher 10 secondes
```

### **Ajouter un nouveau type** :
```typescript
// Dans notificationConfig.ts
messages: {
  my_custom_type: {
    title: 'Mon type personnalisé',
    getBody: (data) => `Message: ${data.custom_message}`,
  },
}
```

## 🔍 **Debugging**

### **Logs disponibles** :
```javascript
// Console du navigateur
'Permission de notification refusée'
'Erreur lors de l\'affichage de la notification'
'Erreur lors de la vérification des notifications'
'Impossible de charger le son de notification'
```

### **Test des notifications** :
1. Ouvrir la console développeur
2. Vérifier les permissions : `Notification.permission`
3. Tester manuellement : `new Notification('Test', { body: 'Message test' })`

## 🌐 **Support navigateur**

### **Navigateurs supportés** :
- ✅ Chrome 22+
- ✅ Firefox 22+
- ✅ Safari 6+
- ✅ Edge 14+

### **Fonctionnalités** :
- ✅ Notifications de bureau
- ✅ Permissions API
- ✅ Audio API
- ✅ Background execution

## 🔐 **Sécurité et permissions**

### **Permissions requises** :
- **Notifications** : `Notification.permission`
- **Audio** : Auto-play policy
- **Background** : Service Worker (optionnel)

### **Gestion des refus** :
- Fallback gracieux sans erreur
- Logs informatifs
- Interface adaptée

## 🎉 **Résultat final**

Avec ce système, vos utilisateurs :
- 🔔 **Reçoivent des alertes** même en arrière-plan
- 🎵 **Entendent un son** à chaque notification
- 👆 **Cliquent pour être redirigés** automatiquement
- 🎨 **Voient des icônes** contextuelles
- ⚙️ **Bénéficient d'une configuration** flexible

Le système est **prêt à utiliser** et **facilement extensible** ! 🚀
