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
        Schema::create('villes', function (Blueprint $table) {
            $table->id();

            $table->string('nom_fr', 50);
            $table->string('nom_ar', 50);
            $table->string('region_ar', 50);
            $table->string('region_fr', 50);
            $table->string('pays_ar', 50);
            $table->string('pays_fr', 50);
            
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('villes');
    }
};
