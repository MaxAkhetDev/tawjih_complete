<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Parentmp extends Model
{
    /** @use HasFactory<\Database\Factories\ParentmpFactory> */
    use HasFactory;

    protected $fillable = [
        'parent_vivant',
        'relation',
        'nom',
        'nom_ar',
        'prenom',
        'prenom_ar',
        'cin',
        'profession_fr',
        'profession_ar',
        'tel',
        'email',
        'lieu_travail_fr',
        'lieu_travail_ar',
        'date_naiss',
        'etudiant_id'
    ];
    use SoftDeletes;
    protected $dates = ['deleted_at'];

    public function etudiant(){
        return $this->hasOne(Etudiant::class);
    }

}
