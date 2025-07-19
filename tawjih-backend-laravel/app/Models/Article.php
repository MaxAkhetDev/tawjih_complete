<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Article extends Model
{
    /** @use HasFactory<\Database\Factories\ArticleFactory> */
    use HasFactory;
    protected $fillable = ['titre',
                            'image_principale',
                            'documents',
                            'contenu',
                            'user_id',
                            'date_publication',
                            'prevDocsKeep'

                        ];
    Use SoftDeletes ;
    Protected $dates = ['deleted_at'] ;
}
