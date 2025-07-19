<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Loisir extends Model
{
    /** @use HasFactory<\Database\Factories\LoisirFactory> */
    use HasFactory;
    protected $fillable=['nom_ar','nom_fr'];
    Use SoftDeletes ;
    Protected $dates = ['deleted_at'] ;
    
}
