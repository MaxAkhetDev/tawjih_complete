<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Pratique extends Model
{
    /** @use HasFactory<\Database\Factories\PratiqueFactory> */
    use HasFactory;
    use SoftDeletes ;

    protected $fillable = ['etudiant_id',
            'loisir_id',
            'ordre_loisir',
            'loisir_personalise',];
    protected $dates = ['deleted_at'] ;

    public function etudiant()
    {
        return $this->belongsTo(Etudiant::class);
    }

    public function loisir()
    {
        return $this->belongsTo(Loisir::class);
    }
}
