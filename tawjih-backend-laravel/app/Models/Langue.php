<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Langue extends Model
{
    /** @use HasFactory<\Database\Factories\LangueFactory> */
    use HasFactory;
    protected $fillable=['nom'];
    Use SoftDeletes ;
    Protected $dates = ['deleted_at'] ;
}
