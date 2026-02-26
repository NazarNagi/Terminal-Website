<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    /**
     * The attributes that are mass assignable.
     * Whitelist of fields that can be set via Contact::create()
     */
    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'subject',
        'message'
    ];

    /**
     * The attributes that should be cast.
     * Cast timestamps to datetime objects
     */
    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime'
    ];

    /**
     * Get the full name of the contact.
     * Accessor to combine first_name and last_name
     */
    public function getFullNameAttribute()
    {
        return "{$this->first_name} {$this->last_name}";
    }
}
