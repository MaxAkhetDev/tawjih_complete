<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('etudiants', function (Blueprint $table) {
            $table->foreignId('conseiller_id')
                  ->nullable()
                  ->constrained('users') // référence la table users
                  ->onDelete('set null');
        });
    }

    public function down()
    {
        Schema::table('etudiants', function (Blueprint $table) {
            $table->dropForeign(['conseiller_id']);
            $table->dropColumn('conseiller_id');
        });
    }
};