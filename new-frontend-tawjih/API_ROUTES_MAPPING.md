# API Routes Mapping - Frontend to Backend

## Routes d'authentification

### Publiques
- `POST /api/v1/register` - Inscription utilisateur (AuthController::register)
- `POST /api/v1/login` - Connexion utilisateur (AuthController::login)

### Authentifiées
- `GET /api/v1/user` - Profil utilisateur actuel (AuthController::me)
- `POST /api/v1/logout` - Déconnexion (AuthController::logout)

## Routes de profil utilisateur

### Profil actuel
- `GET /api/v1/profile` - Récupérer le profil (UserController::profile)
- `PUT /api/v1/profile` - Mettre à jour le profil (UserController::updateProfile)

### Gestion des utilisateurs (Admin)
- `GET /api/v1/users` - Liste des utilisateurs (UserController::index)
- `GET /api/v1/users/{id}` - Détails d'un utilisateur (UserController::show)
- `POST /api/v1/users` - Créer un utilisateur (UserController::store)
- `PUT /api/v1/users/{id}` - Mettre à jour un utilisateur (UserController::update)
- `DELETE /api/v1/users/{id}` - Supprimer un utilisateur (UserController::destroy)

### Photos de profil
- `POST /api/v1/users/{id}/profile-picture` - Upload photo de profil (UserController::uploadProfilePicture)
- `DELETE /api/v1/users/{id}/profile-picture` - Supprimer photo de profil (UserController::deleteProfilePicture)

## Changement de mot de passe

**Note importante**: Il n'y a pas d'endpoint dédié pour le changement de mot de passe dans les routes fournies. 
Cette fonctionnalité doit probablement être gérée via l'endpoint `PUT /api/v1/profile` en incluant les champs:
- `current_password` 
- `password`
- `password_confirmation`

## Étudiants et conseillers

### Gestion des étudiants
- `GET /api/v1/etudiants` - Liste des étudiants (EtudiantController::index)
- `POST /api/v1/etudiants` - Créer un étudiant (EtudiantController::store)
- `GET /api/v1/etudiants/{id}` - Détails d'un étudiant (EtudiantController::show)
- `PUT /api/v1/etudiants/{id}` - Mettre à jour un étudiant (EtudiantController::update)
- `DELETE /api/v1/etudiants/{id}` - Supprimer un étudiant (EtudiantController::destroy)

### Gestion des conseillers
- `GET /api/v1/conseillers` - Liste des conseillers (UserController::getConseillers)
- `GET /api/v1/conseillers/{id}/etudiants` - Étudiants d'un conseiller (EtudiantController::etudiantsDuConseiller)
- `GET /api/v1/etudiants/{id}/conseiller` - Conseiller d'un étudiant (EtudiantController::conseillerDeEtudiant)
- `POST /api/v1/etudiants/{id}/assign-conseiller` - Assigner un conseiller (EtudiantController::assignConseiller)

## Routes spécialisées

### Baccalauréat
- `GET /api/v1/baccalaureats/by-etudiant/{etudiant_id}` - Baccalauréat par étudiant
- `PUT /api/v1/bacnote/by-etudiant/{etudiant_id}` - Mettre à jour notes bac

### Informations complémentaires
- `POST /api/v1/peremere` - Créer infos parents/mère
- `PUT /api/v1/peremere` - Mettre à jour infos parents/mère
- `GET /api/v1/peremere/{id}` - Récupérer infos parents/mère

- `POST /api/v1/supinfo` - Créer infos supplémentaires
- `GET /api/v1/supinfo/{id}` - Récupérer infos supplémentaires par étudiant

### Tuteurs
- `GET /api/v1/tuteurs/by-etudiant/{etudiant_id}` - Tuteur par étudiant
- `PUT /api/v1/tuteurs/by-etudiant/{etudiant_id}` - Mettre à jour tuteur

## Permissions par rôle

### Admin uniquement
- Gestion complète des utilisateurs (`/api/v1/users/*`)
- Toutes les routes de configuration (offres, universités, branches, villes, etc.)

### Employee + Admin + Secrétaire
- Gestion des étudiants (`/api/v1/etudiants/*`)
- Gestion des conseillers

### Secrétaire + Admin
- Gestion des assignations (`/api/v1/assignations/*`)

### Étudiant (avec abonnement actif)
- Candidatures personnelles
- Gestion de l'abonnement

### Tous les utilisateurs authentifiés
- Profil personnel (`/api/v1/user`, `/api/v1/profile`)
- Articles, fichiers, notes, notifications, etc.

## Recommandations pour le frontend

1. **Upload de photos**: Utiliser FormData avec le champ `profile_picture`
2. **Changement de mot de passe**: Inclure dans la mise à jour du profil via `/api/v1/profile`
3. **Gestion des erreurs**: Vérifier les codes de statut HTTP et les messages d'erreur
4. **Permissions**: Vérifier le rôle utilisateur avant d'afficher certaines fonctionnalités
5. **Tokens**: Utiliser Sanctum tokens pour l'authentification

## Endpoints manquants ou à clarifier

1. **Statistiques du profil**: Pas d'endpoint visible pour les stats (assigned_students, processed_files, etc.)
2. **Changement de mot de passe**: Pourrait nécessiter un endpoint dédié
3. **Notifications temps réel**: Possibilité d'utiliser les WebSockets ou polling sur `/api/v1/notifications`
