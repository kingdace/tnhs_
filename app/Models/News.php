<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class News extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'title',
        'content',
        'excerpt',
        'image',
        'type',
        'category',
        'priority',
        'image_url',
        'author',
        'is_published',
        'featured',
        'published_at',
        'expiry_date'
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'featured' => 'boolean',
        'published_at' => 'datetime',
        'expiry_date' => 'datetime',
        'deleted_at' => 'datetime'
    ];

    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    public function scopeNews($query)
    {
        return $query->where('type', 'news');
    }

    public function scopeAnnouncements($query)
    {
        return $query->where('type', 'announcement');
    }
}
