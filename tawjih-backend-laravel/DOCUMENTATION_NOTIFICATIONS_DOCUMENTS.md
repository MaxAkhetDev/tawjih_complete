# Documentation des Notifications de Documents

## Vue d'ensemble

Le système de notifications automatiques pour les documents a été implémenté dans le `FichierController` pour informer automatiquement les étudiants lorsque leurs documents sont validés ou rejetés.

## Fonctionnalités

### Notifications Automatiques
- **Déclencheur** : Changement de statut d'un document (validated/rejected)
- **Destinataire** : L'étudiant propriétaire du document (via son user_id)
- **Contenu** : Message personnalisé avec type de document et commentaire éventuel
- **Visuel** : Icône et couleur adaptées au statut (vert pour validé, rouge pour rejeté)

### Route API
```
PUT /api/fichiers/{id}/validate
```

### Paramètres
```json
{
    "status": "validated|rejected",
    "validated_by": "integer (conseiller_id)",
    "validation_comment": "string (optionnel)"
}
```

## Implémentation

### 1. Modification du FichierController

La méthode `validateDocument` a été enrichie avec :
- Détection du changement de statut
- Récupération de l'étudiant et de son user associé
- Envoi de notification personnalisée
- Gestion d'erreurs avec logging

### 2. Structure de la Notification

```php
$user->notify(new CustomNotification(
    'document_status',                    // Type
    'Statut de document mis à jour',      // Titre
    $message,                            // Message personnalisé
    $validator,                          // Expéditeur (conseiller/admin)
    $additionalData,                     // Données supplémentaires
    'check-circle|x-circle',             // Icône
    'green|red'                          // Couleur
));
```

### 3. Données Supplémentaires

```json
{
    "document_id": "integer",
    "document_type": "string",
    "status": "validated|rejected",
    "validation_comment": "string",
    "date": "Y-m-d H:i:s"
}
```

## Messages de Notification

### Document Validé
> "Votre document 'CV' a été validé."
> "Votre document 'Lettre de motivation' a été validé. Commentaire: Excellent travail!"

### Document Rejeté
> "Votre document 'CV' a été rejeté."
> "Votre document 'Certificat' a été rejeté. Commentaire: Veuillez fournir un document plus récent."

## Conditions de Déclenchement

1. **Changement de statut** : La notification n'est envoyée que si le statut change réellement
2. **Étudiant valide** : L'étudiant doit exister et avoir un user_id
3. **User valide** : Le user associé à l'étudiant doit exister
4. **Validator valide** : Un conseiller ou admin doit être identifié comme expéditeur

## Gestion d'Erreurs

- **Logging** : Toute erreur est loggée avec le message complet
- **Continuité** : Une erreur de notification n'empêche pas la validation du document
- **Fallback** : Si aucun validator n'est spécifié, utilise l'utilisateur connecté

## Test

### Route de Test
```
GET /api/test-document-notification
```

Cette route permet de tester le système de notification sans modifier de vrais documents.

## Intégration Frontend

### Récupération des Notifications
```
GET /api/notifications
```

### Marquer comme Lu
```
PUT /api/notifications/{id}/read
```

### Filtrer par Type
```
GET /api/notifications?type=document_status
```

## Exemples d'Usage

### 1. Validation d'un Document
```bash
curl -X PUT "http://127.0.0.1:8000/api/fichiers/1/validate" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "status": "validated",
    "validated_by": 3,
    "validation_comment": "Document conforme"
  }'
```

### 2. Rejet d'un Document
```bash
curl -X PUT "http://127.0.0.1:8000/api/fichiers/1/validate" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "status": "rejected",
    "validated_by": 3,
    "validation_comment": "Format non conforme, veuillez soumettre un PDF"
  }'
```

## Avantages

1. **Automatique** : Aucune action manuelle requise
2. **Immédiat** : Notification instantanée lors de la validation
3. **Informatif** : Inclut les commentaires et détails
4. **Visuel** : Icônes et couleurs appropriées
5. **Traçable** : Identifie qui a validé/rejeté
6. **Robuste** : Gestion d'erreurs sans impact sur le processus principal

## Maintenance

- Vérifier régulièrement les logs d'erreur de notification
- S'assurer que tous les étudiants ont un user_id valide
- Tester périodiquement le système avec différents scénarios
