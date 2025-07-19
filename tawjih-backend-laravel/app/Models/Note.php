<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Note extends Model
{
    /** @use HasFactory<\Database\Factories\NoteFactory> */
    use HasFactory;
    protected $fillable = [
        'moy_regional',
            'note_ar_regional',
            'note_fr_regional',
            'moy_general_cc_1bac',
            'moy_cc_s1_2bac',
            'note_cc_math',
            'note_cc_pc',
            'note_cc_fr',
            'note_cc_ang',
            'note_cc_sp',
            'baccalaureat_id'

    ];
    Use SoftDeletes ;
    Protected $dates = ['deleted_at'] ;

    public function baccalaureat(){
        return $this->hasOne(Baccalaureat::class);
    }
}
