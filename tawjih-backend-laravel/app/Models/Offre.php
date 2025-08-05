<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Offre extends Model
{
    protected $casts = [
        'fonctionnalites' => 'array',
    ];
    /** @use HasFactory<\Database\Factories\OffreFactory> */
    use HasFactory;
    protected $fillable = [
        'titre',
        'prix',
        'fonctionnalites',
        'description',
        'user_id',
        'duree',
        'duree_unite',
        'date_debut',
        'is_active'
    ];
    Use SoftDeletes ;
    Protected $dates = ['deleted_at'] ;
}
