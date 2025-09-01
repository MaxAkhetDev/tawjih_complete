# 🔧 Problème: Route `/contacts` retourne un tableau vide

## 🎯 **Pourquoi c'est vide ?**

La méthode `getContacts()` ne retourne des contacts que si :

### Pour les étudiants :
- Un conseiller leur est assigné dans la table `etudiants` 
- Le champ `conseiller_id` existe et le conseiller est trouvé

### Pour les conseillers/admins :
- Il y a déjà eu des messages échangés avec d'autres utilisateurs
- La méthode cherche dans la table `messages` existante

## 🚀 **Solutions :**

### Option 1: Ajouter une route pour lister les utilisateurs disponibles
```php
// Dans MessageController.php
public function getAvailableUsers()
{
    $user = Auth::user();
    
    if ($user->hasRole('etudiant')) {
        // Retourner seulement le conseiller
        $etudiant = Etudiant::where('email', $user->email)->first();
        if ($etudiant && $etudiant->conseiller_id) {
            $conseiller = User::find($etudiant->conseiller_id);
            return response()->json(['users' => [$conseiller]]);
        }
        return response()->json(['users' => []]);
    }
    
    // Pour conseillers/admins : tous les étudiants
    $etudiants = User::role('etudiant')->get();
    return response()->json(['users' => $etudiants]);
}
```

### Option 2: Modifier getContacts() pour inclure les utilisateurs disponibles
```php
// Ajouter dans getContacts() après la logique actuelle
if (empty($contacts)) {
    // Si pas de contacts existants, retourner les utilisateurs disponibles
    if ($user->hasRole('etudiant')) {
        // Retourner le conseiller assigné
    } else {
        // Retourner tous les étudiants
    }
}
```

### Option 3: Créer des données de test
```php
// Envoyer un premier message pour créer le contact
POST /api/v1/messages/send-private
{
    "receiver_id": 2,
    "content": "Bonjour, comment allez-vous ?"
}
```

## 🔧 **Test rapide :**

1. **Vérifier les données :**
   ```
   GET /api/v1/users (voir qui existe)
   GET /api/v1/etudiants (vérifier les conseillers assignés)
   ```

2. **Envoyer un message test :**
   ```
   POST /api/v1/messages/send-private
   Body: {"receiver_id": 2, "content": "Test"}
   ```

3. **Re-tester contacts :**
   ```
   GET /api/v1/messages/contacts
   ```

## 🎯 **Quelle solution préférez-vous ?**
