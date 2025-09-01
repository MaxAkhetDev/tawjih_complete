# 🔧 Correction: Rôles conseillers = secretaire + employee

## ❌ **Problème identifié :**
Le code cherchait des utilisateurs avec le rôle `conseiller`, mais en réalité les conseillers ont les rôles :
- `secretaire`
- `employee`

## ✅ **Corrections apportées :**

### 1. Méthode `getAvailableUsers()` :
**Avant :**
```php
$conseillers = User::role('conseiller')
```
**Après :**
```php
$conseillers = User::whereHas('roles', function($query) {
    $query->whereIn('name', ['secretaire', 'employee']);
})
```

### 2. Méthode `sendPrivate()` :
**Avant :**
```php
if (!$receiver->hasRole('conseiller'))
```
**Après :**
```php
if (!$receiver->hasRole('secretaire') && !$receiver->hasRole('employee'))
```

### 3. Affichage des rôles réels :
**Avant :**
```php
'role' => 'conseiller'
```
**Après :**
```php
'role' => $conseiller->getRoleNames()->first()
```

## 🎯 **Nouvelle logique corrigée :**

| Rôle | Peut écrire à | Peut recevoir de |
|------|---------------|------------------|
| **Étudiant** | secretaire + employee | secretaire + employee |
| **Secretaire** | Tous les étudiants + autres users | Tous les étudiants + autres users |
| **Employee** | Tous les étudiants + autres users | Tous les étudiants + autres users |
| **Admin** | Tout le monde | Tout le monde |

## 🔧 **Test dans Fiddler :**

### 1. Voir tous les conseillers (étudiants) :
```
GET /api/v1/messages/available-users
Authorization: Bearer STUDENT_TOKEN
```
**Résultat attendu :** Liste des users avec rôle `secretaire` et `employee`

### 2. Écrire à un secrétaire :
```
POST /api/v1/messages/send-private
Authorization: Bearer STUDENT_TOKEN
Content-Type: application/json

{
    "receiver_id": 5,
    "content": "Message à un secrétaire"
}
```

### 3. Écrire à un employee :
```
POST /api/v1/messages/send-private
Authorization: Bearer STUDENT_TOKEN
Content-Type: application/json

{
    "receiver_id": 7,
    "content": "Message à un employee"
}
```

### 4. Vérifier erreur si étudiant écrit à admin/autre :
```
POST /api/v1/messages/send-private
Authorization: Bearer STUDENT_TOKEN
Content-Type: application/json

{
    "receiver_id": 1,
    "content": "Message à admin"
}
```
**Résultat attendu :** `403 - Vous ne pouvez envoyer des messages qu'aux conseillers.`

## ✅ **Le système respecte maintenant les vrais rôles !** 🚀
