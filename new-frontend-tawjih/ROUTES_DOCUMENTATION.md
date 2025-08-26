# 🛣️ Routes du Système CRUD Étudiants

## Routes Principales

### Liste des Étudiants
- **Route principale** : `/admin/etudiants`
  - **Composant** : `EtudiantsAdvancedList`
  - **Description** : Interface avancée avec recherche, filtres, analytics
  - **Fonctionnalités** : Recherche multi-critères, export, actions en lot

- **Route de compatibilité** : `/admin/etudiants/simple`
  - **Composant** : `AdminEtudiants` (EtudiantsList)
  - **Description** : Ancienne interface simple
  - **Usage** : Backup et compatibilité

### Gestion CRUD

#### Création
- **Route** : `/admin/etudiants/create`
- **Composant** : `EtudiantCrudManager` (mode: 'create')
- **Description** : Formulaire multi-étapes pour nouveau étudiant

#### Édition
- **Route** : `/admin/etudiants/:id/edit`
- **Composant** : `EtudiantCrudManager` (mode: 'edit')
- **Description** : Modification des données d'un étudiant existant

#### Consultation
- **Route** : `/admin/etudiants/:id/view`
- **Composant** : `EtudiantCrudManager` (mode: 'view')
- **Description** : Visualisation en lecture seule

#### Route Générique
- **Route** : `/admin/etudiants/:mode/:id?`
- **Composant** : `EtudiantCrudManager`
- **Description** : Route flexible pour tous les modes CRUD
- **Paramètres** :
  - `mode` : 'create' | 'edit' | 'view'
  - `id` : Optionnel pour mode création

## Redirections

### Compatibilité avec l'Ancien Système
- `/admin/etudiants/nouveau` → `/admin/etudiants/create`

## Navigation Programmatique

### Depuis EtudiantsAdvancedList
```typescript
// Créer un nouvel étudiant
navigate('/admin/etudiants/create');

// Éditer un étudiant
navigate(`/admin/etudiants/${etudiantId}/edit`);

// Voir un étudiant
navigate(`/admin/etudiants/${etudiantId}/view`);

// Retour à la liste
navigate('/admin/etudiants');
```

### Depuis EtudiantCrudManager
```typescript
// Retour à la liste après action
navigate('/admin/etudiants');

// Changer de mode
navigate(`/admin/etudiants/${etudiantId}/edit`);
navigate(`/admin/etudiants/${etudiantId}/view`);
```

## Paramètres d'URL

### Query Parameters Supportés

#### Pour EtudiantsAdvancedList
- `search` : Terme de recherche
- `genre` : masculin | feminin
- `ville` : Nom de la ville
- `page` : Numéro de page
- `limit` : Éléments par page

Exemple : `/admin/etudiants?search=martin&genre=masculin&page=2`

#### Pour EtudiantCrudManager
- `step` : Étape du formulaire (1-5)
- `readonly` : Mode lecture seule

Exemple : `/admin/etudiants/123/edit?step=3`

## Guards de Route

### AdminRoute
Toutes les routes sont protégées par `AdminRoute` qui vérifie :
- Authentification de l'utilisateur
- Rôle administrateur
- Permissions d'accès aux étudiants

### Gestion d'Erreurs
- **404** : Étudiant non trouvé → Redirection vers liste
- **403** : Accès refusé → Page d'erreur
- **500** : Erreur serveur → Message d'erreur

## Structure de Navigation

```
/admin/etudiants/
├── (liste avancée)
├── simple (ancienne liste)
├── create (nouveau)
├── :id/
│   ├── edit (modifier)
│   └── view (consulter)
└── :mode/:id? (générique)
```

## Exemples d'URLs

### Fonctionnelles
- `/admin/etudiants` - Liste principale
- `/admin/etudiants/create` - Nouveau
- `/admin/etudiants/123/edit` - Modifier #123
- `/admin/etudiants/123/view` - Voir #123
- `/admin/etudiants/edit/123` - Mode générique

### Redirections
- `/admin/etudiants/nouveau` → `/admin/etudiants/create`

## Intégration avec le State Management

### Redux Store
Les routes utilisent le store Redux pour :
- Authentification (`state.auth`)
- Données des étudiants (`state.etudiants`)
- Notifications (`state.notifications`)

### Local State
Chaque composant maintient son état local pour :
- Données de formulaire
- État de chargement
- Messages d'erreur temporaires

## SEO et Meta

### Titres de Pages
- Liste : "Gestion des Étudiants"
- Création : "Nouveau Étudiant"
- Édition : "Modifier Étudiant - [Nom]"
- Consultation : "Profil Étudiant - [Nom]"

### Breadcrumbs
```
Admin > Étudiants > [Action]
```

## Performance

### Lazy Loading
Routes configurées pour le chargement paresseux des composants lourds.

### Cache
Données des étudiants mises en cache pour éviter les rechargements inutiles.

---

📝 **Note** : Ce système de routes est conçu pour être évolutif et maintenir la compatibilité avec l'existant tout en introduisant les nouvelles fonctionnalités avancées.
