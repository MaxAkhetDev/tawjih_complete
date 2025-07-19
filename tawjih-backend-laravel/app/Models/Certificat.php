<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Certificat extends Model
{
    /** @use HasFactory<\Database\Factories\CertificatFactory> */
    use HasFactory;
    protected $fillable = ['nom','type','domaine','etudiant_id'];
    use SoftDeletes;
    protected $dates = ['deleted_at'];
}
