<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Ville extends Model
{
    /** @use HasFactory<\Database\Factories\VilleFactory> */
    use HasFactory;


    protected $fillable = ['nom_fr', 'nom_ar', 'region_ar', 'region_fr', 'pays_ar', 'pays_fr'];
    use SoftDeletes;
    protected $dates = ['deleted_at'];

    public function options()
    {
        return $this->hasMany(Option::class);
    }
}
