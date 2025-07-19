<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Branche extends Model
{
    /** @use HasFactory<\Database\Factories\BrancheFactory> */
    use HasFactory;

    protected $fillable = [
        'nom_ar',
        'nom_fr',
        'description_ar',
        'description_fr',
        'niveau',
        'domaine_ar',
        'domaine_fr',
        'spacialite_ar',
        'spacialite_fr',
    ];

    use SoftDeletes;
    protected $dates = ['deleted_at'];






    public function options()
    {
        return $this->hasMany(Option::class);
    }
}
