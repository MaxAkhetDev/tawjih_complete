<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    
    use HasFactory;

    protected $fillable = [
        'titre',
        'description',
        'date_debut',
        'date_fin',
        'type',
        'priority',
        'user_id',
        'universite_id',
        'candidature_id',
        'all_day',
        'recurrent',
        'recurrence_pattern',
        'reminder_minutes',
        'couleur',
        'statut',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function universite()
    {
        return $this->belongsTo(Universite::class);
    }

    public function candidature()
    {
        return $this->belongsTo(Candidature::class);
    }
    public function participants()
    {
        return $this->belongsToMany(User::class, 'event_user')
            ->withPivot('participe')
            ->withTimestamps();
    }
}
