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
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->string('clientId',15);
            $table->string('storetype',15);
            $table->string('trantype',15);
            $table->decimal('amount',10,3);
            $table->integer('currency');

            $table->string('old');
            $table->string('okURL');
            $table->string('failURL');
            $table->string('lang',2);


            $table->string('billToName');
            $table->string('rnd',20);
            $table->string('hash');
            $table->string('hashAlgorithm');
            
            $table->string('shopURL');
            
            $table->string('callBackURL');
            $table->string('billToStreet');
            $table->string('billToCity');
            $table->string('billToPostalCode');
            $table->string('billToCountry');
            $table->string('email');
            $table->string('tel');
            
            $table->string('statut')->default('en_attente');
            $table->string('fournisseur_transaction_id')->nullable();
            $table->timestamp('paye_le')->nullable();
            
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
