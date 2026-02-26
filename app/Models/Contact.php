<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    /*
     * Model Hints & Structure
     * 
     * This model represents contact form submissions stored in the database.
     * It maps to the 'contacts' table.
     */

    // HINT 1: Define which fields can be mass-assigned
    // This is a whitelist of fields that can be set via Contact::create()
    // Fields: first_name, last_name, email, subject, message
    // Pattern: protected $fillable = ['field1', 'field2', ...];
    // TODO: Add protected property $fillable with the field names

    // HINT 2: Define which fields should be cast to specific types
    // Timestamps should be cast to 'datetime' objects
    // Pattern: protected $casts = ['created_at' => 'datetime', ...];
    // TODO: Add protected property $casts for timestamp fields

    // HINT 3: Create a helper method to get the full name
    // Method name: getFullNameAttribute()
    // This should return concatenated first_name and last_name
    // Pattern: public function getFullNameAttribute() { return ...; }
    // Benefit: You can then use $contact->full_name in views/responses
    // TODO: Add method to combine first_name and last_name
}
