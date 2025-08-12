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
        Schema::table('certificats', function (Blueprint $table) {
            // Remove legacy column
            if (Schema::hasColumn('certificats', 'domaine')) {
                $table->dropColumn('domaine');
            }

            // New columns expected by frontend
            if (!Schema::hasColumn('certificats', 'score')) {
                $table->string('score')->nullable()->after('type');
            }
            if (!Schema::hasColumn('certificats', 'date_obtention')) {
                $table->date('date_obtention')->nullable()->after('score');
            }
            if (!Schema::hasColumn('certificats', 'organisme')) {
                $table->string('organisme')->nullable()->after('date_obtention');
            }
            if (!Schema::hasColumn('certificats', 'fichier')) {
                $table->string('fichier')->nullable()->after('organisme');
            }
            if (!Schema::hasColumn('certificats', 'statut')) {
                $table->string('statut', 50)->default('En attente')->after('fichier');
            }
            if (!Schema::hasColumn('certificats', 'commentaire_admin')) {
                $table->text('commentaire_admin')->nullable()->after('statut');
            }
            if (!Schema::hasColumn('certificats', 'commentaire')) {
                $table->text('commentaire')->nullable()->after('commentaire_admin');
            }

            // Useful indexes for filtering
            if (!Schema::hasColumn('certificats', 'type')) {
                // column exists from original migration, skip
            } else {
                $table->index('type');
            }
            if (!Schema::hasColumn('certificats', 'statut')) {
                // handled above
            } else {
                $table->index('statut');
            }
            if (!Schema::hasColumn('certificats', 'organisme')) {
                // handled above
            } else {
                $table->index('organisme');
            }
            if (!Schema::hasColumn('certificats', 'date_obtention')) {
                // handled above
            } else {
                $table->index('date_obtention');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('certificats', function (Blueprint $table) {
            // Drop new columns
            if (Schema::hasColumn('certificats', 'commentaire')) {
                $table->dropColumn('commentaire');
            }
            if (Schema::hasColumn('certificats', 'commentaire_admin')) {
                $table->dropColumn('commentaire_admin');
            }
            if (Schema::hasColumn('certificats', 'statut')) {
                $table->dropIndex(['statut']);
                $table->dropColumn('statut');
            }
            if (Schema::hasColumn('certificats', 'fichier')) {
                $table->dropColumn('fichier');
            }
            if (Schema::hasColumn('certificats', 'organisme')) {
                $table->dropIndex(['organisme']);
                $table->dropColumn('organisme');
            }
            if (Schema::hasColumn('certificats', 'date_obtention')) {
                $table->dropIndex(['date_obtention']);
                $table->dropColumn('date_obtention');
            }
            if (Schema::hasColumn('certificats', 'score')) {
                $table->dropColumn('score');
            }

            // Re-add legacy column
            if (!Schema::hasColumn('certificats', 'domaine')) {
                $table->string('domaine', 50)->nullable()->after('type');
            }

            // Drop added indexes
            if (Schema::hasColumn('certificats', 'type')) {
                // Attempt to drop index if created above (name is convention-based)
                // Safe to ignore failures if index doesn't exist
                // $table->dropIndex(['type']);
            }
        });
    }
};
