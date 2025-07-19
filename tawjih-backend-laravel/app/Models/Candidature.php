<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Candidature extends Model
{
    /** @use HasFactory<\Database\Factories\CandidatureFactory> */
    use HasFactory;
    protected $fillable = [
        'date_c',
        'ordre_c',
        'status',
        'option_id',
        'etudiant_id',

    ];
    use SoftDeletes;
    protected $dates = ['deleted_at'];


    public function etudiant()
    {
        return $this->belongsTo(Etudiant::class);
    }

    public function option()
    {
        return $this->belongsTo(Option::class);
    }
}
