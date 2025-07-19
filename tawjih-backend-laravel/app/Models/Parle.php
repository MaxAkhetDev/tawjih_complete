<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Parle extends Model
{
    /** @use HasFactory<\Database\Factories\ParleFactory> */
    use HasFactory;
    protected $fillable = ['etudiant_id','langue_id','ordre_lang','lang_perso'];
    Use SoftDeletes ;
    Protected $dates = ['deleted_at'] ;

    public function etudiant()
    {
        return $this->belongsTo(Etudiant::class);
    }
    public function langue()
    {
        return $this->belongsTo(Langue::class);
    }
}
