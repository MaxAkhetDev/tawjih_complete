<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Abonnement extends Model
{
    /** @use HasFactory<\Database\Factories\AbonnementFactory> */
    use HasFactory;
    protected $fillable = [
        'etudiant_id',
        'offre_id',
        // 'montant',

        'methode',
        'status',
    //     'reference_transaction',
    //     'fichier_pdf',
    //     'slug',
    ];
    use SoftDeletes;
    protected $dates = ['deleted_at'];

    function etudiant() : BelongsTo {
        return $this->belongsTo(Etudiant::class);
    }

    function offre() : BelongsTo {
        return $this->belongsTo(Offre::class);
    }

}
