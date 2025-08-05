<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up()
    {
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('titre');
            $table->text('description')->nullable();
            $table->dateTime('date_debut');
            $table->dateTime('date_fin')->nullable();
            $table->enum('type', ['examen', 'inscription', 'paiement', 'reunion', 'deadline', 'autre']);
            $table->enum('priority', ['low', 'medium', 'high'])->default('medium');
            $table->unsignedBigInteger('user_id')->nullable();
            $table->unsignedBigInteger('universite_id')->nullable();
            $table->unsignedBigInteger('candidature_id')->nullable();
            $table->boolean('all_day')->default(false);
            $table->boolean('recurrent')->default(false);
            $table->enum('recurrence_pattern', ['daily', 'weekly', 'monthly', 'yearly'])->nullable();
            $table->integer('reminder_minutes')->nullable();
            $table->string('couleur', 20)->default('#1976d2');
            $table->enum('statut', ['active', 'completed', 'cancelled'])->default('active');
            $table->timestamps();
            $table->foreign('user_id')->references('id')->on('users')->onDelete('set null');
            $table->foreign('universite_id')->references('id')->on('universites')->onDelete('set null');
            $table->foreign('candidature_id')->references('id')->on('candidatures')->onDelete('set null');
        });
    }

    public function down()
    {
        Schema::dropIfExists('events');
    }
};
