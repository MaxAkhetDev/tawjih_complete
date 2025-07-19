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
        Schema::create('candidatures', function (Blueprint $table) {
            $table->id();

            $table->date('date_c');
            $table->integer('ordre_c');
            $table->string('status', 50);
            $table->foreignId('option_id')->constrained('options');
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
        Schema::dropIfExists('candidatures');
    }
};
