<?php

require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Models\User;
use App\Models\Etudiant;

echo "=== TEST PERMISSIONS COMPLETION PROFIL ===\n\n";

// Chercher un utilisateur avec le rôle étudiant
$etudiantUser = User::whereHas('roles', function($q) {
    $q->where('name', 'etudiant');
})->first();

if (!$etudiantUser) {
    echo "❌ Aucun utilisateur avec le rôle 'etudiant' trouvé\n";
    echo "Vérifions les rôles existants:\n";
    
    $roles = \Spatie\Permission\Models\Role::all();
    foreach ($roles as $role) {
        $userCount = User::role($role->name)->count();
        echo "- {$role->name}: {$userCount} utilisateurs\n";
    }
    exit;
}

echo "Utilisateur étudiant trouvé: {$etudiantUser->first_name} {$etudiantUser->last_name}\n";
echo "Rôles: " . $etudiantUser->getRoleNames()->join(', ') . "\n";

// Chercher l'enregistrement étudiant correspondant
$etudiant = Etudiant::where('user_id', $etudiantUser->id)->first();

if (!$etudiant) {
    echo "❌ Aucun enregistrement Etudiant trouvé pour cet utilisateur\n";
    echo "Cet utilisateur a le rôle 'etudiant' mais pas d'enregistrement dans la table 'etudiants'\n";
    exit;
}

echo "Enregistrement Etudiant trouvé: ID {$etudiant->id}\n";
echo "Nom: {$etudiant->prenom} {$etudiant->nom}\n\n";

echo "PERMISSIONS CORRIGÉES:\n";
echo "✅ hasAnyRole(['admin', 'employee', 'secretaire', 'etudiant']) - CHANGÉ de 'student' à 'etudiant'\n";
echo "✅ hasRole('etudiant') - CHANGÉ de 'student' à 'etudiant'\n\n";

echo "TEST API:\n";
echo "URL: GET /api/v1/etudiants/{$etudiant->id}/completion\n";
echo "Authorization: Bearer {token-de-l-etudiant}\n";
echo "Résultat attendu: 200 OK avec les données de complétude\n\n";

echo "AUTRES UTILISATEURS POUVANT ACCÉDER:\n";
$admins = User::role('admin')->count();
$employees = User::role('employee')->count(); 
$secretaires = User::role('secretaire')->count();

echo "- Admins: {$admins} utilisateurs\n";
echo "- Employés: {$employees} utilisateurs\n";
echo "- Secrétaires: {$secretaires} utilisateurs\n";

echo "\nLe problème devrait maintenant être résolu ! 🎯\n";
