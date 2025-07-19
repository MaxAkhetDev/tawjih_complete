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
        Schema::create('universites', function (Blueprint $table) {
            $table->id();

            $table->string('abr', 20);
            $table->string('nom_ar', 50);
            $table->string('nom_fr', 50);
   
            $table->string('tel', 20);
            $table->string('email', 50);
            $table->integer('duree_formation');
            $table->string('tarif', 20);
            $table->boolean('internat');
            $table->string('status', 20);

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('universites');
    }
};
