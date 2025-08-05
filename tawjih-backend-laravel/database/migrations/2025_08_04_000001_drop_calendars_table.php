<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up()
    {
        Schema::dropIfExists('calendars');
    }

    public function down()
    {
        // Optionnel : tu pourrais recréer la table ici si besoin
    }
};
