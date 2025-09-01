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
        Schema::create('messages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('sender_id')->constrained('users')->onDelete('cascade'); // Expéditeur
            $table->foreignId('receiver_id')->nullable()->constrained('users')->onDelete('cascade'); // Destinataire (null pour broadcast)
            $table->text('content'); // Contenu du message
            $table->enum('type', ['private', 'broadcast'])->default('private'); // Type de message
            $table->json('broadcast_recipients')->nullable(); // IDs des destinataires pour broadcast
            $table->timestamp('read_at')->nullable(); // Timestamp de lecture
            $table->boolean('is_read')->default(false); // Message lu ou non
            $table->timestamps();
            
            // Index pour optimiser les requêtes
            $table->index(['sender_id', 'receiver_id']);
            $table->index(['type']);
            $table->index(['is_read']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('messages');
    }
};
