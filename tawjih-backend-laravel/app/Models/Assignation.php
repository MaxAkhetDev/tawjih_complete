<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Assignation extends Model
{
    use HasFactory;

    protected $fillable = [
        'etudiant_id',
        'conseiller_id',
        'date_debut_assignation',
        'date_fin_assignation',
        'etat',
    ];

    public function etudiant()
    {
        return $this->belongsTo(Etudiant::class);
    }

    public function conseiller()
    {
        return $this->belongsTo(User::class, 'conseiller_id');
    }

    // Scope pour l'assignation active d'un étudiant
    public function scopeActive($query)
    {
        return $query->where('etat', true);
    }
}
