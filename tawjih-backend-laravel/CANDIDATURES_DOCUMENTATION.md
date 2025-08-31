# Documentation des nouvelles routes pour les candidatures

## 📋 Nouvelles routes ajoutées

### 1. GET `/api/v1/all-candidatures/by-students`
**Objectif :** Obtenir toutes les candidatures groupées par étudiant

**Réponse :**
```json
{
  "total_students": 3,
  "total_candidatures": 8,
  "data": [
    {
      "etudiant": {
        "id": 1,
        "nom": "Alami",
        "prenom": "Ahmed",
        "cne": "G123456789",
        "email": "ahmed.alami@example.com"
      },
      "candidatures_count": 3,
      "candidatures": [
        {
          "id": 1,
          "date_c": "2025-01-15",
          "ordre_c": 1,
          "status": "En attente",
          "option": {
            "id": 5,
            "ville": "Rabat",
            "universite": "Université Mohammed V",
            "branche": "Informatique"
          }
        },
        {
          "id": 2,
          "date_c": "2025-01-15",
          "ordre_c": 2,
          "status": "En attente",
          "option": {
            "id": 12,
            "ville": "Casablanca",
            "universite": "ENSAM",
            "branche": "Génie Mécanique"
          }
        }
      ]
    }
  ]
}
```

### 2. GET `/api/v1/all-candidatures`
**Objectif :** Obtenir toutes les candidatures dans une liste plate

**Réponse :**
```json
{
  "total": 8,
  "candidatures": [
    {
      "id": 1,
      "date_c": "2025-01-15",
      "ordre_c": 1,
      "status": "En attente",
      "option_id": 5,
      "etudiant_id": 1,
      "created_at": "2025-01-15T10:30:00.000000Z",
      "updated_at": "2025-01-15T10:30:00.000000Z",
      "etudiant": {
        "id": 1,
        "nom": "Alami",
        "prenom": "Ahmed",
        "cne": "G123456789",
        "email": "ahmed.alami@example.com"
      },
      "option": {
        "id": 5,
        "ville": {
          "id": 1,
          "nom": "Rabat"
        },
        "universite": {
          "id": 2,
          "nom": "Université Mohammed V"
        },
        "branche": {
          "id": 3,
          "nom": "Informatique"
        }
      }
    }
  ]
}
```

### 3. GET `/api/v1/candidatures-stats`
**Objectif :** Obtenir des statistiques sur les candidatures

**Réponse :**
```json
{
  "by_status": {
    "En attente": 15,
    "Approuvé": 3,
    "Rejeté": 2
  },
  "by_university": {
    "Université Mohammed V": 8,
    "ENSAM": 5,
    "INPT": 4,
    "EMI": 3
  },
  "by_branch": {
    "Informatique": 10,
    "Génie Mécanique": 4,
    "Génie Civil": 3,
    "Électronique": 3
  },
  "total_candidatures": 20,
  "students_with_candidatures": 12,
  "average_candidatures_per_student": 1.67
}
```

## 🎯 Cas d'usage

### Pour les conseillers/administrateurs :
- **Suivi global** : Voir toutes les candidatures de tous les étudiants
- **Statistiques** : Analyser les tendances (universités populaires, branches demandées)
- **Gestion** : Identifier les étudiants qui n'ont pas encore postulé

### Pour les rapports :
- **Tableau de bord** : Afficher des métriques globales
- **Export** : Générer des rapports sur les candidatures
- **Suivi** : Monitorer l'avancement des candidatures par statut

## 🔐 Sécurité
Toutes ces routes nécessitent l'authentification (`auth:sanctum`).
Pour plus de sécurité, vous pouvez ajouter des middlewares de rôle :
- Réserver aux admins/conseillers seulement
- Limiter l'accès selon le rôle de l'utilisateur

## 📝 Exemple d'utilisation frontend

```javascript
// Récupérer toutes les candidatures groupées par étudiant
const getCandidaturesByStudents = async () => {
  const response = await fetch('/api/v1/all-candidatures/by-students', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json'
    }
  });
  return response.json();
};

// Récupérer les statistiques
const getCandidaturesStats = async () => {
  const response = await fetch('/api/v1/candidatures-stats', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json'
    }
  });
  return response.json();
};
```
