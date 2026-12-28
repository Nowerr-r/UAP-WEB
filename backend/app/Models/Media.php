<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Media extends Model
{
    protected $fillable = [
        'creator_id', 'title', 'type', 'genre', 'description', 'cover_path', 'aura'
    ];

    protected $appends = ['cover_url'];

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creator_id');
    }

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class)->withTimestamps();
    }

    public function getCoverUrlAttribute(): ?string
    {
        return $this->cover_path ? url('storage/'.$this->cover_path) : null;
    }
}
