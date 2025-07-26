# TAWJIH BA3D LBAC – API Documentation

## Overview
This API powers the backend for TAWJIH BA3D LBAC, supporting student orientation, application management, calendar events, notifications, and more. It is designed for use by web and mobile clients.

---

## Authentication
- **Register:** `POST /v1/register`
- **Login:** `POST /v1/login`
- **Logout:** `POST /v1/logout` (requires authentication)
- **Get Current User:** `GET /v1/user`
- **Auth:** Token-based (Laravel Sanctum)

---

## Roles & Middleware
- **Admin:** Full access to all resources
- **Employee:** Manage students, assign conseiller
- **Secretary:** Employee + student reassignment
- **Student:** Access own applications, documents, calendar

---

## Main Resources & Endpoints

### Users
- `GET/POST/PUT/DELETE /v1/users` (admin only)
  > Gestion complète des comptes utilisateurs (création, modification, suppression, listing). Réservé à l'admin.

### Students
- `GET/POST/PUT/DELETE /v1/etudiants` (employee/admin)
  > Gestion des étudiants (CRUD). Accessible par les employés et l'admin.
- `POST /v1/etudiants/{id}/assign-conseiller` (secretary)
  > Permet à un secrétaire d'assigner ou réassigner un étudiant à un conseiller.
- `GET /v1/conseillers` (employee/admin/secretary/conseiller)
  > Liste des conseillers disponibles.
- `GET /v1/conseillers/{id}/etudiants` (employee/admin/secretary/conseiller)
  > Liste des étudiants suivis par un conseiller donné.
- `GET /v1/etudiants/{id}/conseiller` (employee/admin/secretary/conseiller)
  > Voir le conseiller assigné à un étudiant donné.

### Applications
- `GET /v1/candidatures/{etudiant_id}` (student)
  > Voir les candidatures d'un étudiant (lui-même).
- `POST/PUT/DELETE /v1/candidatures` (student)
  > Créer, modifier ou supprimer une candidature (étudiant).

### Subscriptions
- `GET/POST /v1/abonnements` (student)
  > Voir ou souscrire à un abonnement (étudiant).
- `GET /v1/abonnements/etudiant/{id}` (student)
  > Voir l'abonnement d'un étudiant donné.


### Calendar
- `GET /v1/calendars` (authenticated)
  > Liste tous les événements du calendrier liés à l'utilisateur ou à son rôle.
- `POST /v1/calendars` (authenticated)
  > Crée un nouvel événement dans le calendrier. Champs requis :
    - `title` (string, requis)
    - `description` (string, optionnel)
    - `start_datetime` (datetime, requis)
    - `end_datetime` (datetime, optionnel)
    - `role` (string, optionnel)
    - `reminder_type` (string, optionnel)
- `GET /v1/calendars/{id}` (authenticated)
  > Affiche un événement spécifique du calendrier.
- `PUT /v1/calendars/{id}` (authenticated)
  > Met à jour un événement existant (seulement si autorisé).
- `DELETE /v1/calendars/{id}` (authenticated)
  > Supprime un événement du calendrier (seulement si autorisé).

Chaque événement est lié à un utilisateur (`user_id`) et/ou à un rôle. Les rappels peuvent être configurés via le champ `reminder_type`.

Exemple de payload pour la création :
```json
{
  "title": "Examen final",
  "description": "Examen de mathématiques",
  "start_datetime": "2025-07-30T09:00:00",
  "end_datetime": "2025-07-30T11:00:00",
  "role": "student",
  "reminder_type": "email"
}
```

### Notifications
- `GET/DELETE /v1/notifications` (authenticated)
  > Voir ou supprimer ses notifications. Utilise le système natif Laravel.

### Other Resources
- `GET/POST/PUT/DELETE` pour :
  - offres : Gestion des offres d'orientation (admin)
  - universites : Gestion des universités (admin)
  - branches : Gestion des branches (admin)
  - villes : Gestion des villes (admin)
  - tests : Gestion des tests (admin)
  - langues : Gestion des langues (admin)
  - loisirs : Gestion des loisirs (admin)
  - articles : Gestion des articles (tout utilisateur connecté)
  - baccalaureats : Gestion des baccalauréats (tout utilisateur connecté)
  - fichiers : Gestion des fichiers/documents (tout utilisateur connecté)
  - notes : Gestion des notes (tout utilisateur connecté)
  - options : Gestion des options (tout utilisateur connecté)
  - parentmps : Gestion des parents (tout utilisateur connecté)
  - tuteurs : Gestion des tuteurs (tout utilisateur connecté)
  - taches : Gestion des tâches/calendrier (tout utilisateur connecté)
  - parles : Gestion des langues parlées (tout utilisateur connecté)
  - pratiques : Gestion des pratiques (tout utilisateur connecté)

### Custom Endpoints
- `GET /v1/options` (tout utilisateur connecté)
  > Obtenir les options de candidature disponibles.
- `POST/GET /v1/bacnotes` (tout utilisateur connecté)
  > Ajouter ou consulter les notes de bac.
- `POST/GET /v1/peremere` (tout utilisateur connecté)
  > Ajouter ou consulter les informations parentales.
- `POST/GET /v1/supinfo` (tout utilisateur connecté)
  > Ajouter ou consulter les informations supplémentaires.

---

## Notifications
- Uses Laravel built-in notification system
- Table: `notifications` (see migration)
- Supports multi-channel (database, email, etc.)

---

## Calendar
- Table: `calendars`
- Fields: title, description, start_datetime, end_datetime, user_id, role, reminder_type
- CRUD via `/v1/calendars`

---

## Error Handling
- Standard Laravel validation errors
- 401 Unauthorized for unauthenticated access
- 403 Forbidden for insufficient permissions
- 404 Not Found for missing resources

---

## Security
- Token-based authentication
- Role-based middleware
- GDPR/OWASP compliance recommended

---

## How to Use
1. Authenticate via `/v1/login` to get a token
2. Use token in `Authorization: Bearer <token>` header for all requests
3. Access endpoints according to your role

---

## Contact & Support
For technical questions, contact the backend team or refer to the source code for controller and model details.

---

## Changelog
- Calendar feature added July 2025
- API routes updated for new resources

---

## License
See main README.md for licensing details.
