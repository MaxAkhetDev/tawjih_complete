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
        Schema::table('offres', function (Blueprint $table) {
            $table->renameColumn('avantage', 'fonctionnalites');
            $table->string('duree')->nullable();
            $table->string('duree_unite')->nullable();
            $table->date('date_debut')->nullable();
            $table->boolean('is_active')->default(true);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('offres', function (Blueprint $table) {
            $table->renameColumn('fonctionnalites', 'avantage');
            $table->dropColumn(['duree', 'duree_unite', 'date_debut', 'is_active']);
        });
    }
};
