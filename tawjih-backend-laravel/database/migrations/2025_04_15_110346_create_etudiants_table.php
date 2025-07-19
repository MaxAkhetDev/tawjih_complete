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
        Schema::create('etudiants', function (Blueprint $table) {
            $table->id();
            // $table->unsignedBigInteger('id_etudiant_user');
            $table->string('nom', 50);
            $table->string('prenom', 50);
            $table->string('nom_ar', 50);
            $table->string('prenom_ar', 50);
            $table->string('cne', 10);
            $table->string('cin', 10);
            $table->date('dfv_cin');
            $table->date('date_naissance');
            $table->string('genre', 10);
            $table->string('lieu_naissance_fr', 50);
            $table->string('lieu_naissance_ar', 50);
            $table->string('ville_ar', 50);
            $table->string('ville_fr', 50);
            $table->string('email', 80);
            $table->string('email_mdp', 80);
            $table->string('email_aca', 80);
            $table->string('email_aca_mdp', 80);
            $table->string('tel', 50);
            $table->string('tel_fixe', 50);
            $table->string('tel_sec', 50);
            $table->string('tel_verf', 50);
            $table->string('adresse_fr', 100);
            $table->string('adresse_ar', 100);
            $table->decimal('taille_poids', 15, 2);
            $table->decimal('taille_longueure', 15, 2);
            $table->integer('code_postale');
            $table->string('couverture_medicale', 50);
            $table->boolean('carte_postal');
            $table->boolean('compte_bancaire');
            $table->string('handicap')->nullable();
            $table->string('identifiant_digitale_cs', 20);
            $table->string('date_creation',50);

            $table->unsignedBigInteger('user_id')->nullable();
            $table->foreign('user_id')->references('id')->on('users');
            $table->string('photo', 100);
            $table->string('cin_recto', 100);
            $table->string('cin_verso', 100);

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('etudiants');
    }
};
