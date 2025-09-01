<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Fichier extends Model
{
    /** @use HasFactory<\Database\Factories\FichierFactory> */
    use HasFactory;
    protected $fillable = [
        'nom',
        'url',
        'baccalaureat_id',
        'type',
        'categorie',
        'etudiant_id',
        'status',
        'validated_by',
        'validated_at',
        'validation_comment',
    ];
    use SoftDeletes;
    protected $dates = ['deleted_at'];

    /**
     * Relation avec le baccalauréat
     */
    public function baccalaureat()
    {
        return $this->belongsTo(Baccalaureat::class);
    }

    /**
     * Relation avec l'étudiant via le baccalauréat
     */
    public function etudiant()
    {
        return $this->hasOneThrough(Etudiant::class, Baccalaureat::class, 'id', 'id', 'baccalaureat_id', 'etudiant_id');
    }
}
