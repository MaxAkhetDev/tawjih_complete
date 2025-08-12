<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use HasFactory, Notifiable, HasApiTokens, SoftDeletes, HasRoles;

    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'password',
        'tel',
        // removed legacy 'role' column from mass assignment
    ];

    protected $dates = ['deleted_at'];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    // Ensure 'role' accessor shows up in arrays/json
    protected $appends = ['role'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            // SUPPRIMER LE CAST 'hashed' POUR LE PASSWORD
        ];
    }

    // Accessor pour garantir le password comme string
    public function getAuthPassword()
    {
        return $this->attributes['password'];
    }

    // Expose l'attribut virtuel "role" basé sur Spatie pour compatibilité
    public function getRoleAttribute($value)
    {
        return $this->getRoleNames()->first() ?? $value;
    }

    public function etudiant()
    {
        return $this->hasOne(Etudiant::class);
    }

    // Tous les étudiants suivis par ce conseiller (employee/secretaire)
    public function etudiantsConseilles()
    {
        return $this->hasMany(Etudiant::class, 'conseiller_id');
    }

    // Tous les événements du calendrier liés à cet utilisateur
    public function calendars()
    {
        return $this->hasMany(Event::class);
    }
}