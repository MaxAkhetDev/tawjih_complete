<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Certificat extends Model
{
    /** @use HasFactory<\Database\Factories\CertificatFactory> */
    use HasFactory;
    use SoftDeletes;

    // Allowed mass-assignable attributes to align with frontend types
    protected $fillable = [
        'etudiant_id',
        'nom',
        'type', // 'Langue' | 'Technique' | 'Académique' | 'Professionnel'
        'score',
        'date_obtention',
        'organisme',
        'fichier', // stored file path
        'statut', // 'En attente' | 'Vérifié' | 'Rejeté'
        'commentaire_admin',
        'commentaire',
    ];

    // Casting
    protected $casts = [
        'date_obtention' => 'date:Y-m-d',
    ];

    protected $dates = ['deleted_at'];

    // Relations
    public function etudiant()
    {
        return $this->belongsTo(Etudiant::class);
    }
}
