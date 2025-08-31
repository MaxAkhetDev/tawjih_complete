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
            // Renommage de 'tel' en 'phone' pour correspondre à l'interface
            $table->renameColumn('tel', 'phone');
            
            // Nouveaux champs optionnels
            $table->text('address')->nullable()->after('phone');
            $table->string('profile_picture')->nullable()->after('address');
            $table->enum('status', ['active', 'inactive', 'pending'])->default('active')->after('profile_picture');
            $table->string('position')->nullable()->after('status');
            $table->timestamp('last_login')->nullable()->after('position');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Retour aux anciens noms/structure
            $table->renameColumn('phone', 'tel');
            
            // Suppression des nouveaux champs
            $table->dropColumn([
                'address',
                'profile_picture', 
                'status',
                'position',
                'last_login'
            ]);
        });
    }
};
