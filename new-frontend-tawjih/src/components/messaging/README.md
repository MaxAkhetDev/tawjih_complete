# Système de Messagerie Moderne

## Vue d'ensemble

Le nouveau système de messagerie a été entièrement refactorisé pour respecter les restrictions de rôles définies par l'API backend Laravel. Il offre une interface moderne et intuitive avec des fonctionnalités avancées.

## Architecture

### Services API (`modernMessageApi.ts`)
- **Endpoints complets** : Tous les endpoints backend sont implémentés
- **Types TypeScript** : Interfaces complètes pour tous les objets
- **Gestion d'erreurs** : Responses standardisées

### Hook personnalisé (`useMessaging.ts`)
- **Gestion d'état centralisée** : État global de la messagerie
- **Permissions par rôle** : Logique de restriction intégrée
- **Actions optimisées** : Fonctions pour toutes les opérations

### Interface utilisateur (`MessagerieModerne.tsx`)
- **Design responsive** : Interface adaptée à tous les écrans
- **Thème orange** : Cohérent avec le design system
- **UX moderne** : Bulles de messages, notifications en temps réel

## Restrictions de rôles

### Étudiants (`etudiant`)
- ✅ **Peuvent** : Envoyer des messages à leur conseiller uniquement
- ❌ **Ne peuvent pas** : Envoyer des messages de diffusion
- ❌ **Ne peuvent pas** : Contacter d'autres utilisateurs

### Conseillers (`conseiller`) et Employés (`employee`)
- ✅ **Peuvent** : Envoyer des messages à tous les utilisateurs
- ✅ **Peuvent** : Envoyer des messages de diffusion
- ✅ **Peuvent** : Gérer toutes les conversations

### Administrateurs (`admin`)
- ✅ **Peuvent** : Toutes les fonctionnalités de messagerie
- ✅ **Peuvent** : Gérer et supprimer les messages
- ✅ **Peuvent** : Diffusion massive

## Fonctionnalités principales

### Interface étudiante
- **Conseiller dédié** : Affichage automatique du conseiller assigné
- **Restriction native** : Impossible d'envoyer à d'autres utilisateurs
- **Interface simplifiée** : Focus sur la conversation avec le conseiller

### Interface conseiller/admin
- **Liste des contacts** : Tous les utilisateurs disponibles
- **Recherche** : Filtrage par nom, prénom ou email
- **Messages de diffusion** : Sélection multiple de destinataires
- **Gestion avancée** : Suppression, marquage comme lu

### Fonctionnalités communes
- **Notifications temps réel** : Badge de messages non lus
- **Historique complet** : Pagination des conversations
- **Indicateurs de lecture** : Statut lu/non lu
- **Interface responsive** : Optimisée mobile et desktop

## Endpoints API utilisés

```typescript
// Messages privés
POST /api/v1/messages/send-private
GET /api/v1/messages/conversation/{userId}

// Messages de diffusion (conseillers/admins uniquement)
POST /api/v1/messages/send-broadcast

// Gestion des contacts
GET /api/v1/messages/contacts
GET /api/v1/messages/my-counselor (étudiants uniquement)

// Utilitaires
GET /api/v1/messages/unread-count
POST /api/v1/messages/mark-read
DELETE /api/v1/messages/{id}
```

## Composants créés

### Services
- `src/services/modernMessageApi.ts` - Service API complet
- `src/hooks/useMessaging.ts` - Hook de gestion d'état

### Composants UI
- `src/components/messaging/MessagerieModerne.tsx` - Interface principale
- `src/components/messaging/MessageNotificationBadge.tsx` - Badge de notifications

### Pages par rôle
- `src/pages/student/MessagerieEtudiant.tsx` - Interface étudiante
- `src/pages/employee/MessagerieEmployee.tsx` - Interface employé
- `src/pages/secretaire/MessagerieSecretaire.tsx` - Interface secrétaire
- `src/pages/admin/MessagerieAdmin.tsx` - Interface admin

## Routes configurées

```typescript
// Étudiants
/messagerie → MessagerieEtudiant

// Employés
/employee/messagerie → MessagerieEmployee

// Secrétaires/Conseillers
/secretaire/messagerie → MessagerieSecretaire

// Administrateurs
/admin/messagerie → MessagerieAdmin
```

## Design Pattern

### Responsive Design
- **Sidebar** : 1/3 de l'écran sur desktop, pleine largeur sur mobile
- **Conversation** : 2/3 de l'écran avec scroll automatique
- **Bulles de messages** : Alignement droite/gauche selon l'expéditeur

### Indicateurs visuels
- **Rôles** : Icônes et badges colorés par rôle
- **Statuts** : Indicateurs de lecture avec coches
- **Notifications** : Badges rouges pour les messages non lus

### Couleurs par rôle
- **Admin** : Jaune (Crown icon)
- **Conseiller** : Bleu (Users icon)
- **Employé** : Vert (User icon)
- **Étudiant** : Gris (User icon)

## Sécurité

### Validation côté client
- **Vérification des rôles** : Permissions vérifiées avant affichage
- **Restriction des actions** : Boutons masqués selon les droits
- **Validation des données** : Contenu et destinataires validés

### Intégration backend
- **Authentification** : Token inclus dans toutes les requêtes
- **Autorisation** : Respect des restrictions backend
- **Gestion d'erreurs** : Messages d'erreur informatifs

## Utilisation

### Pour intégrer dans une nouvelle page :
```tsx
import { MessagerieModerne } from '../components/messaging/MessagerieModerne';

<MessagerieModerne 
  userRole="etudiant" // ou "employee", "conseiller", "admin"
  userId={currentUser.id}
/>
```

### Pour afficher les notifications :
```tsx
import { MessageNotificationBadge } from '../components/messaging/MessageNotificationBadge';

<MessageNotificationBadge className="text-orange-500" />
```

## Évolutions futures

### Fonctionnalités prévues
- **Messagerie en temps réel** : WebSockets pour les notifications live
- **Pièces jointes** : Support des fichiers dans les messages
- **Réactions** : Émojis et réactions aux messages
- **Groupes** : Conversations de groupe pour les équipes

### Améliorations techniques
- **Cache intelligent** : Optimisation des requêtes répétées
- **Pagination infinie** : Chargement progressif des anciens messages
- **Mode hors ligne** : Synchronisation des messages en différé
