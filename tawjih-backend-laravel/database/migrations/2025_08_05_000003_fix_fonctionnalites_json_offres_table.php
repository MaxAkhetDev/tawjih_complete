<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        // Corriger toutes les anciennes valeurs non JSON
        DB::table('offres')->get()->each(function ($offre) {
            $val = $offre->fonctionnalites;
            // Si ce n'est pas du JSON valide, on le convertit en tableau JSON
            if (is_null(json_decode($val, true))) {
                // Si la valeur est vide, on met un tableau vide
                $newVal = trim($val) === '' ? [] : [$val];
                DB::table('offres')->where('id', $offre->id)->update([
                    'fonctionnalites' => json_encode($newVal)
                ]);
            }
        });
    }

    public function down(): void
    {
        // Pas de rollback
    }
};
