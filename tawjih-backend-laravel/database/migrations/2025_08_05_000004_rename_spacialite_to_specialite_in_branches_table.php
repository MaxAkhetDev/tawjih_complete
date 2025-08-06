<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('branches', function (Blueprint $table) {
            $table->renameColumn('spacialite_ar', 'specialite_ar');
            $table->renameColumn('spacialite_fr', 'specialite_fr');
        });
    }

    public function down(): void
    {
        Schema::table('branches', function (Blueprint $table) {
            $table->renameColumn('specialite_ar', 'spacialite_ar');
            $table->renameColumn('specialite_fr', 'spacialite_fr');
        });
    }
};
