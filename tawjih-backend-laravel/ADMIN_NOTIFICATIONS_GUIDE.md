# 🔔 Guide - Système de Notifications d'Actions Administratives

Ce guide explique comment utiliser le système de notifications automatiques pour tracker toutes les actions importantes effectuées par les employés et secrétaires.

## 📋 Actions Trackées Automatiquement

### ✅ **Actions Documentaires**
- `document_validated` - Validation d'un document
- `document_rejected` - Rejet d'un document

### 👥 **Gestion des Étudiants**
- `student_assigned` - Assignation d'un étudiant à un conseiller
- `student_unassigned` - Désassignation d'un étudiant

### 📝 **Gestion des Offres**
- `offer_created` - Création d'une nouvelle offre
- `offer_updated` - Modification d'une offre
- `offer_deleted` - Suppression d'une offre

### 💳 **Gestion des Abonnements**
- `subscription_approved` - Approbation d'un abonnement
- `subscription_rejected` - Rejet d'un abonnement

### 👤 **Gestion des Utilisateurs**
- `user_role_changed` - Changement de rôle utilisateur
- `user_status_changed` - Changement de statut utilisateur

### 📊 **Actions Pédagogiques**
- `grade_assigned` - Attribution d'une note
- `test_created` - Création d'un test
- `event_scheduled` - Programmation d'un événement

### ⚡ **Actions Système**
- `bulk_action` - Action en masse
- `data_export` - Export de données
- `data_import` - Import de données
- `system_config_changed` - Modification de configuration

## 🛠️ **Utilisation dans les Contrôleurs**

### **1. Import du Service**
```php
use App\Services\AdminNotificationService;
```

### **2. Méthodes Prêtes à Utiliser**

#### **📄 Validation/Rejet de Documents**
```php
// Document validé
AdminNotificationService::documentValidated(
    $request->user(),           // Qui a effectué l'action
    $document,                  // Le document validé
    ['document_type' => 'CV']   // Détails optionnels
);

// Document rejeté
AdminNotificationService::documentRejected(
    $request->user(),
    $document,
    'Format incorrect',         // Raison du rejet
    ['document_type' => 'CV']
);
```

#### **👥 Assignation d'Étudiants**
```php
AdminNotificationService::studentAssigned(
    $request->user(),           // Qui assigne
    $etudiant,                  // L'étudiant assigné
    $conseiller,                // Le conseiller assigné
    ['previous_conseiller' => $ancienConseiller]
);
```

#### **📝 Gestion des Offres**
```php
// Création d'offre
AdminNotificationService::offerCreated(
    $request->user(),
    $offre
);

// Modification d'offre
AdminNotificationService::offerUpdated(
    $request->user(),
    $offre,
    $changes  // Array des changements
);
```

#### **💳 Approbation/Rejet Abonnements**
```php
// Approbation
AdminNotificationService::subscriptionApproved(
    $request->user(),
    $abonnement
);

// Rejet avec raison (méthode générique)
AdminNotificationService::notifyAdmins(
    'subscription_rejected',
    $request->user(),
    $abonnement,
    ['rejection_reason' => $reason]
);
```

#### **📊 Attribution de Notes**
```php
AdminNotificationService::gradeAssigned(
    $request->user(),           // Enseignant
    $etudiant,                  // Étudiant noté
    $test,                      // Test/Examen
    $note,                      // Note attribuée
    ['matiere' => 'Mathématiques']
);
```

#### **⚡ Actions en Masse**
```php
AdminNotificationService::bulkAction(
    $request->user(),
    'delete_students',          // Type d'action
    25,                         // Nombre d'éléments affectés
    ['criteria' => 'inactive_since_6_months']
);
```

### **3. Méthode Générique**
```php
AdminNotificationService::notifyAdmins(
    'action_type',              // Type d'action
    $request->user(),           // Acteur
    $target,                    // Cible (optionnel)
    [                          // Détails (optionnel)
        'description' => 'Description de l\'action',
        'custom_field' => 'valeur'
    ]
);
```

## 🎨 **Structure des Notifications**

### **JSON Généré**
```json
{
  "type": "admin_action",
  "title": "Document Validé",
  "message": "John Doe (secretaire) a validé un document",
  "icon": "✅",
  "color": "#28a745",
  "data": {
    "action": "document_validated",
    "actor_id": 123,
    "actor_name": "John Doe",
    "actor_role": "secretaire",
    "target_type": "Document",
    "target_id": 456,
    "details": {
      "document_type": "CV",
      "description": "CV validé"
    },
    "action_url": "/admin/documents/456",
    "timestamp": "2025-09-05T10:30:00.000Z",
    "priority": "medium"
  }
}
```

### **Couleurs par Action**
- 🟢 **Vert** (#28a745) - Actions positives (validation, création, approbation)
- 🔴 **Rouge** (#dc3545) - Actions négatives (rejet, suppression)
- 🟡 **Jaune** (#ffc107) - Modifications
- 🔵 **Bleu** (#007bff) - Assignations
- 🟣 **Violet** (#6f42c1) - Actions pédagogiques

### **Niveaux de Priorité**
- 🔴 **High** - Rejets, changements de rôles, config système
- 🟡 **Medium** - Validations, approbations, suppressions importantes
- 🟢 **Low** - Créations, assignations, modifications mineures

## 📱 **Routes API Disponibles**

### **Abonnements**
```bash
PATCH /api/v1/abonnements/{id}/approve    # Approuver un abonnement
PATCH /api/v1/abonnements/{id}/reject     # Rejeter un abonnement
```

### **Assignations**
```bash
POST /api/v1/assignations                 # Assigner un étudiant (notification auto)
```

### **Offres**
```bash
POST /api/v1/offres                       # Créer une offre (notification auto)
PUT  /api/v1/offres/{id}                  # Modifier une offre (notification auto)
```

## 🔧 **Personnalisation**

### **Ajouter un Nouveau Type d'Action**

1. **Ajouter dans AdminActionNotification.php** :
```php
// Dans getActionTitle()
'my_new_action' => 'Mon Nouveau Titre',

// Dans getActionMessage()  
'my_new_action' => "{$actorName} ({$role}) a effectué mon action",

// Dans getActionIcon()
'my_new_action' => '🎯',

// Dans getActionColor()
'my_new_action' => '#17a2b8',
```

2. **Créer une méthode helper dans AdminNotificationService.php** :
```php
public static function myNewAction(User $actor, $target, array $details = [])
{
    return self::notifyAdmins('my_new_action', $actor, $target, $details);
}
```

3. **Utiliser dans un contrôleur** :
```php
AdminNotificationService::myNewAction(
    $request->user(),
    $targetObject,
    ['custom_data' => 'value']
);
```

## 📊 **Logs et Audit**

Toutes les notifications sont automatiquement loggées avec :
- Horodatage précis
- Informations de l'acteur
- Détails de l'action
- Cible de l'action
- Nombre d'admins notifiés

### **Consulter les Logs**
```bash
# Dans les fichiers de logs Laravel
tail -f storage/logs/laravel.log | grep "Notification admin envoyée"
```

## ✅ **Intégration dans Votre Code**

### **Checklist pour Nouveau Contrôleur**
- [ ] Importer `AdminNotificationService`
- [ ] Identifier les actions importantes à tracker
- [ ] Ajouter les appels de notification après les actions
- [ ] Tester que les notifications sont envoyées
- [ ] Vérifier que seuls les admins reçoivent les notifications

### **Exemple Complet - Validation de Document**
```php
<?php

namespace App\Http\Controllers;

use App\Services\AdminNotificationService;
use Illuminate\Http\Request;

class DocumentController extends Controller
{
    public function validate(Request $request, Document $document)
    {
        // Valider le document
        $document->update(['status' => 'validated', 'validated_by' => $request->user()->id]);
        
        // Notifier les admins
        AdminNotificationService::documentValidated(
            $request->user(),
            $document,
            [
                'document_type' => $document->type,
                'validation_date' => now()->toISOString()
            ]
        );
        
        return response()->json(['message' => 'Document validé', 'document' => $document]);
    }
    
    public function reject(Request $request, Document $document)
    {
        $request->validate(['reason' => 'required|string|max:500']);
        
        // Rejeter le document
        $document->update([
            'status' => 'rejected', 
            'rejection_reason' => $request->reason,
            'rejected_by' => $request->user()->id
        ]);
        
        // Notifier les admins
        AdminNotificationService::documentRejected(
            $request->user(),
            $document,
            $request->reason,
            ['document_type' => $document->type]
        );
        
        return response()->json(['message' => 'Document rejeté', 'document' => $document]);
    }
}
```

---

🎉 **Le système est maintenant prêt !** Tous les administrateurs recevront automatiquement des notifications pour chaque action importante effectuée par les employés et secrétaires.
