<?php

require_once 'vendor/autoload.php';

use App\Models\User;
use Illuminate\Support\Facades\Storage;

// Script de test pour vérifier la gestion des photos de profil

echo "=== Test de la gestion des photos de profil ===\n\n";

// Test 1: Vérifier que le dossier profile_pictures existe
$profilePicturesPath = storage_path('app/public/profile_pictures');
if (is_dir($profilePicturesPath)) {
    echo "✓ Le dossier profile_pictures existe\n";
} else {
    echo "✗ Le dossier profile_pictures n'existe pas\n";
}

// Test 2: Vérifier que le lien symbolique storage existe
$publicStoragePath = public_path('storage');
if (is_link($publicStoragePath) || is_dir($publicStoragePath)) {
    echo "✓ Le lien symbolique public/storage existe\n";
} else {
    echo "✗ Le lien symbolique public/storage n'existe pas\n";
}

// Test 3: Vérifier que les colonnes ont été ajoutées à la table users
echo "\n=== Structure de la table users ===\n";
try {
    $user = User::first();
    if ($user) {
        $attributes = $user->getAttributes();
        $expectedFields = ['phone', 'address', 'profile_picture', 'status', 'position', 'last_login'];
        
        foreach ($expectedFields as $field) {
            if (array_key_exists($field, $attributes)) {
                echo "✓ Champ '$field' présent\n";
            } else {
                echo "✗ Champ '$field' manquant\n";
            }
        }
    } else {
        echo "Aucun utilisateur trouvé pour tester\n";
    }
} catch (Exception $e) {
    echo "Erreur lors du test des champs: " . $e->getMessage() . "\n";
}

echo "\n=== Exemple d'utilisation ===\n";
echo "Pour uploader une photo de profil :\n";
echo "POST /api/v1/users/{id}/profile-picture\n";
echo "Content-Type: multipart/form-data\n";
echo "Body: profile_picture (file)\n\n";

echo "Pour supprimer une photo de profil :\n";
echo "DELETE /api/v1/users/{id}/profile-picture\n\n";

echo "Pour mettre à jour le profil avec photo :\n";
echo "PUT /api/v1/profile\n";
echo "Content-Type: multipart/form-data\n";
echo "Body: profile_picture (file), other_fields...\n\n";
