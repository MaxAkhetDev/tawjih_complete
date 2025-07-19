<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Option extends Model
{
    /** @use HasFactory<\Database\Factories\OptionFactory> */
    use HasFactory;
    protected $fillable = [
        'ville_id',
        'universite_id',
        'branche_id',
    ];
    use SoftDeletes;
    protected $dates = ['deleted_at'];

    public function ville()
    {
        return $this->belongsTo(Ville::class);
    }

    public function universite()
    {
        return $this->belongsTo(Universite::class);
    }

    public function branche()
    {
        return $this->belongsTo(Branche::class);
    }


    public function candidatures()
    {
        return $this->hasMany(Candidature::class);
    }
}
