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
        Schema::table('users', function (Blueprint $table) {
            // Revenir de 'phone' à 'tel' pour maintenir la compatibilité
            $table->renameColumn('phone', 'tel');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Si on veut annuler, on remet 'phone'
            $table->renameColumn('tel', 'phone');
        });
    }
};
