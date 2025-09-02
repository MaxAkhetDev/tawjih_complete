<?php

require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Models\Etudiant;
use App\Models\User;

echo "=== TEST COMPLETUDE PROFIL ETUDIANT ===\n\n";

// Trouver un étudiant pour tester
$etudiant = Etudiant::with(['user', 'parentmps', 'tuteur', 'baccalaureats'])->first();

if (!$etudiant) {
    echo "❌ Aucun étudiant trouvé pour le test\n";
    exit;
}

echo "Étudiant testé: {$etudiant->user->first_name} {$etudiant->user->last_name} (ID: {$etudiant->id})\n";
echo str_repeat("-", 50) . "\n";

// Analyse manuelle des critères
$user_data = $etudiant->user;

echo "1. INFORMATIONS PERSONNELLES:\n";
echo "   - Prénom: " . ($user_data->first_name ? "✅ " . $user_data->first_name : "❌ Manquant") . "\n";
echo "   - Nom: " . ($user_data->last_name ? "✅ " . $user_data->last_name : "❌ Manquant") . "\n";
echo "   - Nom arabe: " . ($user_data->nom_ar ? "✅ " . $user_data->nom_ar : "❌ Manquant") . "\n";

echo "\n2. PARENTS:\n";
$parentsCount = $etudiant->parentmps ? $etudiant->parentmps->count() : 0;
echo "   - Nombre de parents: " . ($parentsCount > 0 ? "✅ {$parentsCount}" : "❌ 0") . "\n";

echo "\n3. TUTEUR:\n";
echo "   - Tuteur: " . ($etudiant->tuteur ? "✅ Présent" : "❌ Manquant") . "\n";

echo "\n4. BACCALAURÉAT:\n";
$bacCount = $etudiant->baccalaureats ? $etudiant->baccalaureats->count() : 0;
echo "   - Nombre de bacs: " . ($bacCount > 0 ? "✅ {$bacCount}" : "❌ 0") . "\n";

// Calcul manuel du pourcentage
$completed = 0;
if (!empty($user_data->first_name) && !empty($user_data->last_name) && !empty($user_data->nom_ar)) $completed++;
if ($parentsCount > 0) $completed++;
if ($etudiant->tuteur) $completed++;
if ($bacCount > 0) $completed++;

$percentage = ($completed / 4) * 100;

echo "\n" . str_repeat("=", 50) . "\n";
echo "RÉSULTAT: {$completed}/4 sections complétées = {$percentage}%\n";

if ($percentage == 100) {
    echo "🎉 PROFIL COMPLET!\n";
} else {
    echo "⚠️  Profil incomplet\n";
}

echo "\nPour tester l'API, utilisez:\n";
echo "GET /api/v1/etudiants/{$etudiant->id}/completion\n";
