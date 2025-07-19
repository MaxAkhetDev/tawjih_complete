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
        Schema::create('branches', function (Blueprint $table) {
            $table->id();

            $table->string('nom_ar', 50);
            $table->string('nom_fr', 50);
            $table->string('description_ar', 100);
            $table->string('description_fr', 100);
            $table->string('niveau', 20);
            $table->string('domaine_ar', 50);
            $table->string('domaine_fr', 50);
            $table->string('spacialite_ar', 50);
            $table->string('spacialite_fr', 50);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('branches');
    }
};
