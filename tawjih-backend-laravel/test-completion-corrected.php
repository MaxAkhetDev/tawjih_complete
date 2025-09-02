<?php

require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Models\Etudiant;

echo "=== TEST COMPLETUDE PROFIL ETUDIANT (CORRIGÉ) ===\n\n";

// Analyser la structure des étudiants
$etudiants = Etudiant::with(['parentmps', 'tuteur', 'baccalaureats'])->get();

if ($etudiants->count() == 0) {
    echo "❌ Aucun étudiant trouvé dans la base de données\n";
    echo "Pour tester, il faut créer au moins un étudiant.\n";
    exit;
}

echo "Nombre d'étudiants trouvés: " . $etudiants->count() . "\n\n";

foreach ($etudiants->take(3) as $etudiant) {
    echo "ÉTUDIANT ID: {$etudiant->id}\n";
    echo str_repeat("-", 40) . "\n";
    
    // 1. Informations personnelles
    echo "1. INFORMATIONS PERSONNELLES:\n";
    echo "   - Nom: " . ($etudiant->nom ? "✅ " . $etudiant->nom : "❌ Manquant") . "\n";
    echo "   - Prénom: " . ($etudiant->prenom ? "✅ " . $etudiant->prenom : "❌ Manquant") . "\n";
    echo "   - Nom AR: " . ($etudiant->nom_ar ? "✅ " . $etudiant->nom_ar : "❌ Manquant") . "\n";
    echo "   - Prénom AR: " . ($etudiant->prenom_ar ? "✅ " . $etudiant->prenom_ar : "❌ Manquant") . "\n";
    
    $personalComplete = !empty($etudiant->nom) && !empty($etudiant->prenom) && 
                       !empty($etudiant->nom_ar) && !empty($etudiant->prenom_ar);
    
    // 2. Parents
    echo "\n2. PARENTS:\n";
    $parentsCount = $etudiant->parentmps ? $etudiant->parentmps->count() : 0;
    echo "   - Nombre: " . ($parentsCount > 0 ? "✅ {$parentsCount}" : "❌ 0") . "\n";
    
    // 3. Tuteur
    echo "\n3. TUTEUR:\n";
    echo "   - Tuteur: " . ($etudiant->tuteur ? "✅ Présent" : "❌ Manquant") . "\n";
    
    // 4. Baccalauréat
    echo "\n4. BACCALAURÉAT:\n";
    $bacCount = $etudiant->baccalaureats ? $etudiant->baccalaureats->count() : 0;
    echo "   - Nombre: " . ($bacCount > 0 ? "✅ {$bacCount}" : "❌ 0") . "\n";
    
    // Calcul du pourcentage
    $completed = 0;
    if ($personalComplete) $completed++;
    if ($parentsCount > 0) $completed++;
    if ($etudiant->tuteur) $completed++;
    if ($bacCount > 0) $completed++;
    
    $percentage = ($completed / 4) * 100;
    
    echo "\n" . str_repeat("=", 40) . "\n";
    echo "RÉSULTAT: {$completed}/4 = {$percentage}%\n";
    
    if ($percentage == 100) {
        echo "🎉 PROFIL COMPLET!\n";
    } else {
        echo "⚠️  Profil incomplet\n";
        $missing = [];
        if (!$personalComplete) $missing[] = "Informations personnelles";
        if ($parentsCount == 0) $missing[] = "Parents";
        if (!$etudiant->tuteur) $missing[] = "Tuteur";
        if ($bacCount == 0) $missing[] = "Baccalauréat";
        echo "Manque: " . implode(", ", $missing) . "\n";
    }
    
    echo "\n" . str_repeat("=", 50) . "\n\n";
}

echo "API ENDPOINT:\n";
echo "GET /api/v1/etudiants/{id}/completion\n";
echo "Authorization: Bearer {token}\n\n";

echo "CRITÈRES CORRIGÉS:\n";
echo "1. Informations personnelles: nom, prenom, nom_ar, prenom_ar (de la table etudiants)\n";
echo "2. Parents: au moins 1 dans parentmps\n";
echo "3. Tuteur: présent\n";
echo "4. Baccalauréat: au moins 1 bac enregistré\n";
