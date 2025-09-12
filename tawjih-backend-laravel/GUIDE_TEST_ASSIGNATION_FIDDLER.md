# 🧪 **GUIDE DE TEST - ASSIGNATION CONSEILLER AVEC FIDDLER**

## 🎯 **Objectif**
Tester le système de notifications lors de l'assignation d'un conseiller à un étudiant.

## 📋 **Étapes de Préparation**

### 1. **Générer un Token de Test**
```
GET http://127.0.0.1:8000/generate-test-token/admin@gmail.com
```
➡️ Récupérer le `token` dans la réponse

### 2. **Obtenir les Données de Test**
```
GET http://127.0.0.1:8000/test-assignation-data
```
➡️ Récupérer les IDs d'étudiants et de conseillers

## 🚀 **Tests avec Fiddler**

### **Test 1 : Assignation Simple**

**URL :** `POST http://127.0.0.1:8000/api/v1/assignations`

**Headers :**
```
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json
Accept: application/json
```

**Body (JSON) :**
```json
{
  "etudiant_id": 1,
  "conseiller_id": 11,
  "date_fin_assignation": "2025-12-31"
}
```

**Résultat Attendu :**
- ✅ Status 201 Created
- ✅ Réponse JSON avec l'assignation créée
- ✅ **2 types de notifications** envoyées :

### **Notifications Générées :**

#### 1. **Notification au Conseiller Assigné**
- **Type :** `conseiller_assigned`
- **Titre :** "Nouvel étudiant assigné"
- **Canaux :** Database + Email
- **Contenu :** Détails de l'étudiant assigné

#### 2. **Notification aux Admins**
- **Type :** `student_assigned`
- **Titre :** "Assignation d'étudiant"
- **Canaux :** Database
- **Contenu :** Qui a assigné quel étudiant à quel conseiller

## 🔍 **Vérification des Notifications**

### **1. Vérifier les Notifications du Conseiller**
```
GET http://127.0.0.1:8000/api/v1/notifications
Headers: Authorization: Bearer CONSEILLER_TOKEN
```

### **2. Vérifier les Notifications des Admins**
```
GET http://127.0.0.1:8000/api/v1/notifications
Headers: Authorization: Bearer ADMIN_TOKEN
```

### **3. Compter les Notifications Non Lues**
```
GET http://127.0.0.1:8000/api/v1/notifications/unread-count
Headers: Authorization: Bearer YOUR_TOKEN
```

## 📊 **Structure des Notifications**

### **Notification Conseiller :**
```json
{
  "type": "conseiller_assigned",
  "title": "Nouvel étudiant assigné",
  "message": "Vous avez été assigné(e) comme conseiller pour Jean Dupont",
  "icon": "user-plus",
  "color": "blue",
  "data": {
    "etudiant_id": 1,
    "etudiant_nom": "Jean Dupont",
    "assigned_by": "Admin Admin",
    "date_assignation": "2025-09-12 10:30:00"
  }
}
```

### **Notification Admin :**
```json
{
  "type": "student_assigned",
  "title": "Assignation d'étudiant",
  "message": "Un étudiant a été assigné à un conseiller",
  "icon": "users",
  "color": "blue",
  "data": {
    "action": "student_assigned",
    "actor_name": "Admin Admin",
    "timestamp": "2025-09-12 10:30:00",
    "description": "Étudiant Jean Dupont assigné au conseiller Marie Martin"
  }
}
```

## ⚡ **Tests Avancés**

### **Test 2 : Réassignation**
Assigner le même étudiant à un autre conseiller pour tester :
- Désactivation de l'ancienne assignation
- Création de la nouvelle assignation
- Nouvelles notifications

### **Test 3 : Assignation Multiple**
Assigner plusieurs étudiants au même conseiller rapidement pour tester :
- Performance du système de notifications
- Gestion des notifications en lot

### **Test 4 : Erreurs de Validation**
```json
{
  "etudiant_id": 999999,
  "conseiller_id": 999999
}
```
➡️ Doit retourner une erreur 422 avec les détails de validation

## 🎨 **Exemples de Réponses**

### **Succès (201) :**
```json
{
  "id": 15,
  "etudiant_id": 1,
  "conseiller_id": 11,
  "date_debut_assignation": "2025-09-12T10:30:00",
  "date_fin_assignation": "2025-12-31T00:00:00",
  "etat": true,
  "etudiant": {
    "id": 1,
    "nom": "Dupont",
    "prenom": "Jean"
  },
  "conseiller": {
    "id": 11,
    "first_name": "Marie",
    "last_name": "Martin",
    "email": "marie@example.com"
  }
}
```

### **Erreur (422) :**
```json
{
  "message": "The given data was invalid.",
  "errors": {
    "etudiant_id": ["The selected etudiant id is invalid."],
    "conseiller_id": ["The selected conseiller id is invalid."]
  }
}
```

## 📝 **Checklist de Test**

- [ ] Token généré et valide
- [ ] Données de test récupérées
- [ ] Assignation créée avec succès (201)
- [ ] Notification au conseiller créée
- [ ] Notification aux admins créée
- [ ] Email envoyé au conseiller (si configuré)
- [ ] Compteur de notifications non lues mis à jour
- [ ] Ancienne assignation désactivée (si réassignation)
- [ ] Validation d'erreurs fonctionne

## 🚨 **Dépannage**

### **Problèmes Courants :**

1. **401 Unauthorized** : Token invalide ou expiré
2. **422 Validation Error** : IDs d'étudiant/conseiller invalides
3. **500 Server Error** : Vérifier les logs Laravel
4. **Notifications non créées** : Vérifier la configuration de queue

### **Logs à Consulter :**
```bash
tail -f storage/logs/laravel.log
```

Cette configuration vous permet de tester entièrement le système d'assignation et de notifications avec Fiddler ! 🎯
