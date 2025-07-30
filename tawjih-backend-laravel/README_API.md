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
CRUD complet pour chaque ressource selon le rôle :
- `/v1/offres` (admin)
- `/v1/universites` (admin)
- `/v1/branches` (admin)
- `/v1/villes` (admin)
- `/v1/tests` (admin)
- `/v1/langues` (admin)
- `/v1/loisirs` (admin)
- `/v1/articles` (authentifié)
- `/v1/baccalaureats` (authentifié)
- `/v1/fichiers` (authentifié)
- `/v1/notes` (authentifié)
- `/v1/options` (authentifié)
- `/v1/parentmps` (authentifié)
- `/v1/tuteurs` (authentifié)
- `/v1/taches` (authentifié)
- `/v1/parles` (authentifié)
- `/v1/pratiques` (authentifié)

### Custom Endpoints
`GET /v1/options` (authentifié)
  > Obtenir les options de candidature disponibles.
`POST /v1/bacnotes` (authentifié)
  > Ajouter des notes de bac.
`GET /v1/bacnotes/{id}` (authentifié)
  > Consulter les notes de bac.
`POST /v1/peremere` (authentifié)
  > Ajouter des informations parentales.
`GET /v1/peremere/{id}` (authentifié)
  > Consulter les informations parentales.
`POST /v1/supinfo` (authentifié)
  > Ajouter des informations supplémentaires.
`GET /v1/supinfo/{id}` (authentifié)
  > Consulter les informations supplémentaires.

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
