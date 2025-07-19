<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Etudiant extends Model
{
    /** @use HasFactory<\Database\Factories\EtudiantFactory> */
    use HasFactory;
    protected $fillable = [
        'nom',
        'prenom',
        'nom_ar',
        'prenom_ar',
        'cne',
        'cin',
        'dfv_cin',
        'date_naissance',
        'genre',
        'lieu_naissance_fr',
        'lieu_naissance_ar',
        'ville_ar',
        'ville_fr',
        'email',
        'email_mdp',
        'email_aca',
        'email_aca_mdp',
        'tel',
        'tel_fixe',
        'tel_sec',
        'tel_verf',
        'adresse_fr',
        'adresse_ar',
        'photo',
        'taille_poids',
        'taille_longueure',
        'code_postale',
        'couverture_medicale',
        'carte_postal',
        'compte_bancaire',
        'handicap',
        'identifiant_digitale_cs',
        'user_id',
        'date_creation',
        'cin_recto',
        'cin_verso',
        'conseiller_id',
    ];

    use SoftDeletes;
    protected $dates = ['deleted_at'];

    public function offres()
    {
        return $this->belongsToMany(Offre::class, "abonnements");
    }

    public function baccalaureats()
    {
        return $this->hasMany(Baccalaureat::class);
    }

    public function parentmps(){
        return $this->hasMany(Parentmp::class);
    }

    public function tuteur(){
        return $this->hasOne(tuteur::class);
    }

    public function abonnements() {
        return $this->hasMany(Abonnement::class);
    }


    // public function pereParentmp(){
    //     return $this->belongsTo(Parentmp::class,"pere_parentmps_id");
    // }

    // public function mereParentmp(){
    //     return $this->belongsTo(Parentmp::class,"mere_parentmps_id");
    // }

    // public function parentmps() {
    //     return collect([$this->pereParentmp, $this->mereParentmp]);;
    // }


    public function candidatures()
    {
        return $this->hasMany(Candidature::class);
    }

    public function langues()
    {
        return $this->belongsToMany(Langue::class, 'parles');
    }
    // public function loisirs()
    // {
    //     return $this->belongsToMany(Loisir::class);
    // }
    
    public function user()
    {
        return $this->belongsTo(User::class);
    }
    
    public function conseiller()
    {
        return $this->belongsTo(User::class, 'conseiller_id');
    }
}
