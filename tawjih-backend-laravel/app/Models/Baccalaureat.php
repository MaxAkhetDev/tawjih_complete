<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Baccalaureat extends Model
{
    /** @use HasFactory<\Database\Factories\BaccalaureatFactory> */
    use HasFactory;
    protected $fillable = [
            'etab_nom_1bac',
            'etab_adresse',
            'etab_nom_2bac',
            'etab_type',
            'option',
            'bac_type',
            'annee_1bac',
            'annee_2bac',
            'etudiant_id',
            "filiere_1bac",
            "filiere_2bac",


    ];
    Use SoftDeletes ;
    Protected $dates = ['deleted_at'] ;

    public function etudiant(){
        return $this->belongsTo(Etudiant::class);
    }

    public function note(){
        return $this->hasOne(Note::class);
    }

    public function fichiers()
    {
        return $this->hasMany(Fichier::class);
    }
}
