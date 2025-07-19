<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Tache extends Model
{
    /** @use HasFactory<\Database\Factories\TacheFactory> */
    use HasFactory;
    protected $fillable = ['titre','categorie','className','date_debut','date_fin','description','user_id' ];
    Use SoftDeletes ;
    Protected $dates = ['deleted_at'] ;
}
