# Endpoint: Fichiers Groupés par Étudiant

## URL
```
GET /api/v1/fichiers/grouped-by-students
```

## Authentification
- Requiert un token Bearer (Sanctum)

## Description
Récupère tous les fichiers du système groupés par étudiant.

## Réponse JSON

### Structure de la Réponse
```json
{
  "status": true,
  "total_students": 5,
  "total_files": 25,
  "data": [
    {
      "etudiant": {
        "id": 1,
        "nom": "Alami",
        "prenom": "Ahmed",
        "email": "ahmed.alami@email.com",
        "tel": "0612345678"
      },
      "fichiers_count": 5,
      "fichiers": [
        {
          "id": 1,
          "nom": "attestation_bac",
          "url": "Baccalaureat_files/etudiant_2024-01-15/attestation_bac.pdf",
          "type": "pdf",
          "categorie": "baccalaureat",
          "status": "validated",
          "validated_by": 2,
          "validated_at": "2024-01-20T10:30:00.000000Z",
          "validation_comment": "Document validé",
          "created_at": "2024-01-15T09:15:00.000000Z",
          "updated_at": "2024-01-20T10:30:00.000000Z",
          "baccalaureat_id": 1
        },
        {
          "id": 2,
          "nom": "releve_note_national",
          "url": "Baccalaureat_files/etudiant_2024-01-15/releve_note_national.pdf",
          "type": "pdf",
          "categorie": "baccalaureat",
          "status": "pending",
          "validated_by": null,
          "validated_at": null,
          "validation_comment": null,
          "created_at": "2024-01-15T09:20:00.000000Z",
          "updated_at": "2024-01-15T09:20:00.000000Z",
          "baccalaureat_id": 1
        }
      ]
    }
  ]
}
```

### En cas d'erreur
```json
{
  "status": false,
  "message": "Erreur lors de la récupération des fichiers groupés par étudiant.",
  "error": "Message d'erreur détaillé"
}
```

## Utilisation avec Fiddler

### Headers requis
```
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json
Accept: application/json
```

### URL complète
```
http://localhost:8000/api/v1/fichiers/grouped-by-students
```

## Avantages de ce format

1. **Groupement logique** : Les fichiers sont organisés par étudiant
2. **Informations complètes** : Détails de l'étudiant + tous ses fichiers
3. **Compteurs utiles** : Nombre total d'étudiants, fichiers totaux, fichiers par étudiant
4. **Gestion des statuts** : Statut de validation pour chaque fichier
5. **Traçabilité** : Informations de validation et timestamps

## Cas d'usage

- Interface admin pour voir tous les dossiers étudiants
- Tableau de bord des fichiers en attente de validation
- Rapport global sur les documents soumis
- Suivi du statut des dossiers par étudiant
