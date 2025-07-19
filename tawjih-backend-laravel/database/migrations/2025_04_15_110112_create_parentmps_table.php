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
        Schema::create('parentmps', function (Blueprint $table) {
            $table->id();

            $table->boolean('parent_vivant');
            $table->string('relation', 50);
            $table->string('nom', 50);
            $table->string('nom_ar', 50);
            $table->string('prenom', 50);
            $table->string('prenom_ar', 50);
            $table->string('cin', 50);
            $table->string('profession_fr', 50);

            $table->string('profession_ar', 50);
            $table->string('tel', 50);
            $table->string('email', 100)->nullable()->default(null);
            $table->string('lieu_travail_fr', 50);
            $table->string('lieu_travail_ar', 50);
            $table->date('date_naiss');

            $table->foreignId('etudiant_id')->constrained('etudiants');

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('parentmps');
    }
};
