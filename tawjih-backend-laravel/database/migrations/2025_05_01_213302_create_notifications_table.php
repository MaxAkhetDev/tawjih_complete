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
        Schema::create('notifications', function (Blueprint $table) {
            $table->uuid('id')->primary();
            // $table->foreignId('etudiant_id')->constrained('etudiants');
            // $table->foreignId('user_id')->constrained('users');
            // $table->foreignId('abonnement_id')->constrained('abonnements');

            // $table->string('titre', 50);
            $table->string('type');
            $table->morphs('notifiable');
            $table->text('data');
            
            $table->timestamp('read_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notifications');
    }
};
