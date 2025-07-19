<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Tuteur extends Model
{
    /** @use HasFactory<\Database\Factories\TuteurFactory> */
    use HasFactory;
    protected $fillable = [
        'relation',
        'nom',
        'nom_ar',
        'prenom',
        'prenom_ar',
        'cin',
        'profession_ar',
        'profession_fr',
        'tel',
        'email',
        'lieu_travail_fr',
        'lieu_travail_ar',
        'date_naiss',
        'etudiant_id'
    ];
    Use SoftDeletes ;
    Protected $dates = ['deleted_at'] ;
}
