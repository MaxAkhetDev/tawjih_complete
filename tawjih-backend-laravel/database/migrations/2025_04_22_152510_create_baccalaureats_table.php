<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::disableForeignKeyConstraints();
        Schema::create('baccalaureats', function (Blueprint $table) {
            $table->id();
            $table->foreignId('etudiant_id')->constrained('etudiants');
            
            // $table->date('anne_bac');
            $table->string('etab_nom_1bac', 80)->nullable();
            $table->string('etab_adresse', 100)->nullable();
            $table->string('etab_nom_2bac', 100)->nullable();
            $table->string('etab_type', 100)->nullable();
            $table->string('filiere_1bac', 50)->nullable();
            $table->string('filiere_2bac', 50);
            $table->string('option', 50);
            $table->string('bac_type', 50);
            $table->year('annee_1bac')->nullable();
            $table->year('annee_2bac');
            
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('baccalaureats');
    }
};
