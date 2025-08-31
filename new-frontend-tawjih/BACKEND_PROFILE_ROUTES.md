# Routes Backend Nécessaires pour le Système de Profil

Ce document liste les routes backend qui doivent être ajoutées au fichier `routes/api.php` pour supporter le nouveau système de profil utilisateur harmonisé.

## 🛠️ Routes à Ajouter

### 1. **Routes de Profil Utilisateur**

```php
// Dans routes/api.php, section authenticated

Route::prefix('v1')->middleware(['auth:sanctum'])->group(function () {
    
    // Routes de profil utilisateur
    Route::get('user/profile', [\App\Http\Controllers\UserController::class, 'profile']);
    Route::put('user/profile', [\App\Http\Controllers\UserController::class, 'updateProfile']);
    
    // Gestion des photos de profil
    Route::post('user/profile/picture', [\App\Http\Controllers\UserController::class, 'uploadProfilePicture']);
    Route::delete('user/profile/picture', [\App\Http\Controllers\UserController::class, 'deleteProfilePicture']);
    
    // Statistiques de profil (optionnel)
    Route::get('user/profile/stats', [\App\Http\Controllers\UserController::class, 'getProfileStats']);
    
    // Changement de mot de passe
    Route::put('user/change-password', [\App\Http\Controllers\AuthController::class, 'changePassword']);
    
    // Routes admin pour gérer les profils d'autres utilisateurs
    Route::middleware('role:admin')->group(function () {
        Route::get('users/{id}/profile', [\App\Http\Controllers\UserController::class, 'show']);
        Route::put('users/{id}/profile', [\App\Http\Controllers\UserController::class, 'update']);
        Route::post('users/{id}/profile/picture', [\App\Http\Controllers\UserController::class, 'uploadProfilePicture']);
        Route::delete('users/{id}/profile/picture', [\App\Http\Controllers\UserController::class, 'deleteProfilePicture']);
    });
});
```

## 🔧 Méthodes à Ajouter/Modifier dans les Contrôleurs

### 1. **UserController** - Méthodes à ajouter

```php
/**
 * Upload profile picture for current user
 */
public function uploadCurrentUserProfilePicture(Request $request)
{
    return $this->uploadProfilePicture($request, $request->user()->id);
}

/**
 * Delete profile picture for current user
 */
public function deleteCurrentUserProfilePicture(Request $request)
{
    return $this->deleteProfilePicture($request->user()->id);
}

/**
 * Get profile statistics for current user
 */
public function getProfileStats(Request $request)
{
    $user = $request->user();
    $stats = [];
    
    switch ($user->getRoleNames()->first()) {
        case 'etudiant':
            $etudiant = $user->etudiant;
            if ($etudiant) {
                $stats = [
                    'profile_completion' => $this->calculateProfileCompletion($etudiant),
                    'applications' => $etudiant->candidatures()->count(),
                ];
            }
            break;
            
        case 'employee':
        case 'secretaire':
            $stats = [
                'assigned_students' => \App\Models\Etudiant::where('conseiller_id', $user->id)->count(),
                'processed_files' => 0, // À implémenter selon votre logique
                'sent_messages' => 0,   // À implémenter selon votre logique
            ];
            break;
            
        case 'admin':
            $stats = [
                'total_users' => \App\Models\User::count(),
                'total_students' => \App\Models\Etudiant::count(),
                'pending_applications' => 0, // À implémenter
            ];
            break;
    }
    
    return response()->json($stats);
}

/**
 * Calculate profile completion percentage for a student
 */
private function calculateProfileCompletion($etudiant)
{
    $fields = [
        'nom', 'prenom', 'email', 'cin', 'date_naissance',
        'genre', 'lieu_naissance_fr', 'ville_fr', 'tel'
    ];
    
    $completed = 0;
    foreach ($fields as $field) {
        if (!empty($etudiant->{$field})) {
            $completed++;
        }
    }
    
    return round(($completed / count($fields)) * 100);
}
```

### 2. **AuthController** - Méthode à ajouter

```php
/**
 * Change user password
 */
public function changePassword(Request $request)
{
    $validated = $request->validate([
        'current_password' => 'required',
        'password' => 'required|confirmed|min:8',
    ]);

    $user = $request->user();
    
    // Vérifier le mot de passe actuel
    if (!Hash::check($validated['current_password'], $user->password)) {
        return response()->json([
            'status' => false,
            'message' => 'Le mot de passe actuel est incorrect'
        ], 422);
    }
    
    // Mettre à jour le mot de passe
    $user->update([
        'password' => Hash::make($validated['password'])
    ]);
    
    return response()->json([
        'status' => true,
        'message' => 'Mot de passe modifié avec succès'
    ]);
}
```

## 📋 **UserProfileResource** - À créer

```php
<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class UserProfileResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'email' => $this->email,
            'tel' => $this->tel,
            'address' => $this->address,
            'profile_picture' => $this->profile_picture ? asset('storage/' . $this->profile_picture) : null,
            'status' => $this->status ?? 'active',
            'position' => $this->position,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
            'last_login' => $this->last_login,
            'role' => $this->getRoleNames()->first(),
            'roles' => $this->roles->map(function($role) {
                return ['name' => $role->name];
            }),
            // Champs spécifiques aux étudiants
            'hasActiveSubscription' => $this->when($this->hasRole('etudiant'), function() {
                $etudiant = $this->etudiant;
                return $etudiant ? \App\Models\Abonnement::where('etudiant_id', $etudiant->id)
                    ->where('status', 'actif')->exists() : false;
            }),
            'hasCompletedInscriptions' => $this->when($this->hasRole('etudiant'), function() {
                $etudiant = $this->etudiant;
                return $etudiant ? (!empty($etudiant->bac) && !empty($etudiant->releve)) : false;
            }),
        ];
    }
}
```

## 🗄️ **Migration pour la Table Users** (si nécessaire)

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateUsersTableForProfile extends Migration
{
    public function up()
    {
        Schema::table('users', function (Blueprint $table) {
            // Ajouter ces colonnes si elles n'existent pas déjà
            if (!Schema::hasColumn('users', 'address')) {
                $table->text('address')->nullable()->after('tel');
            }
            if (!Schema::hasColumn('users', 'profile_picture')) {
                $table->string('profile_picture')->nullable()->after('address');
            }
            if (!Schema::hasColumn('users', 'status')) {
                $table->enum('status', ['active', 'inactive', 'pending'])->default('active')->after('profile_picture');
            }
            if (!Schema::hasColumn('users', 'position')) {
                $table->string('position')->nullable()->after('status');
            }
            if (!Schema::hasColumn('users', 'last_login')) {
                $table->timestamp('last_login')->nullable()->after('position');
            }
        });
    }

    public function down()
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['address', 'profile_picture', 'status', 'position', 'last_login']);
        });
    }
}
```

## 🎯 **Méthode updateLastLogin dans le Model User**

```php
// Dans App\Models\User.php

/**
 * Update the last login timestamp
 */
public function updateLastLogin()
{
    $this->update(['last_login' => now()]);
}
```

## ✅ **Checklist d'Implémentation**

- [ ] Ajouter les routes dans `routes/api.php`
- [ ] Créer `UserProfileResource`
- [ ] Ajouter les méthodes manquantes dans `UserController`
- [ ] Ajouter `changePassword` dans `AuthController`
- [ ] Créer la migration pour les nouveaux champs
- [ ] Ajouter `updateLastLogin()` dans le model User
- [ ] Tester toutes les routes avec Postman/Insomnia
- [ ] Vérifier que les uploads de photos fonctionnent
- [ ] Configurer le stockage public pour les images

Une fois ces éléments implémentés côté backend, le système de profil frontend fonctionnera parfaitement !
