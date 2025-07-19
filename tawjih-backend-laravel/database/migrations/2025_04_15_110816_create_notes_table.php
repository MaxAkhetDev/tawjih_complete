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
        Schema::create('notes', function (Blueprint $table) {
            $table->id();

            $table->foreignId('baccalaureat_id')->constrained('baccalaureats');

            $table->double('moy_regional');
            $table->double('note_ar_regional');
            $table->double('note_fr_regional');
            $table->double('moy_general_cc_1bac');
            $table->double('moy_cc_s1_2bac');
            $table->double('note_cc_math');
            $table->double('note_cc_pc');
            $table->double('note_cc_fr');
            $table->double('note_cc_ang');
            $table->double('note_cc_sp');

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notes');
    }
};
