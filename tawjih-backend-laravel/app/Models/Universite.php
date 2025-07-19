<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Universite extends Model
{
    /** @use HasFactory<\Database\Factories\UniversiteFactory> */
    use HasFactory;
    protected $fillable = [
        'abr',
        'nom_ar',
        'nom_fr',

        'tel',
        'email',
        'duree_formation',
        'tarif',
        'internat',
        'status'
    ];
    use SoftDeletes;
    protected $dates = ['deleted_at'];
    public function options()
    {
        return $this->hasMany(Option::class);
    }
}
