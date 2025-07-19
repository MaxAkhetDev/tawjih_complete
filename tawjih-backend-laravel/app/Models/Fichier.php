<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Fichier extends Model
{
    /** @use HasFactory<\Database\Factories\FichierFactory> */
    use HasFactory;
    protected $fillable = ['nom','url','baccalaureat_id'];
    Use SoftDeletes ;
    Protected $dates = ['deleted_at'] ;
}
