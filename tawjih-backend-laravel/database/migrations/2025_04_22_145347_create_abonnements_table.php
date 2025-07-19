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
        Schema::create('abonnements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('etudiant_id')->constrained('etudiants');
            $table->foreignId('offre_id')->constrained('offres');

            $table->unique(['etudiant_id', 'offre_id']);

            // $table->decimal('montant', 10, 2);
            $table->string('methode', 50);
            $table->string('status', 50);
            // $table->string('slug')->unique();

            // $table->text('reference_transaction');
            // $table->text('fichier_pdf');

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('abonnements');
    }
};
