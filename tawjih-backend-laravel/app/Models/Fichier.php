<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Fichier extends Model
{
    /** @use HasFactory<\Database\Factories\FichierFactory> */
    use HasFactory;
    protected $fillable = [
        'nom',
        'url',
        'baccalaureat_id',
        'type',
        'categorie',
        'etudiant_id',
        'status',
        'validated_by',
        'validated_at',
        'validation_comment',
    ];
    use SoftDeletes;
    protected $dates = ['deleted_at'];
}
