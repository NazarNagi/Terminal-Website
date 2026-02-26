<?php

namespace App\Mail;

use App\Models\Contact;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class ContactEmail extends Mailable
{
    /*
     * Mailable Class Hints & Structure
     * 
     * This class defines the email structure and content when sending
     * notifications about contact form submissions.
     */

    // HINT 1: Define a property to store the Contact instance
    // This will be passed to the constructor and used in the email template
    // Pattern: public Contact $contact;
    // TODO: Add public property $contact

    // HINT 2: Create the constructor
    // Accept a Contact model as parameter
    // Store it in the property
    // Pattern: public function __construct(Contact $contact) { $this->contact = $contact; }
    // TODO: Create constructor that accepts Contact model

    // HINT 3: Define the email envelope (metadata)
    // This method returns an Envelope object with:
    //   - subject (email subject line)
    //   - from address (who it comes from)
    //   - replyTo address (where to reply)
    // Pattern: public function envelope(): Envelope { return new Envelope(...); }
    // Questions to answer:
    //   - What should the subject say? (e.g., "New Contact: {subject}")
    //   - What should the from address be?
    //   - What should the reply-to address be?
    // TODO: Create envelope() method

    // HINT 4: Define the email content
    // Return a Content object with:
    //   - view (the blade template file path, e.g., 'emails.contact')
    //   - data (variables to pass to the view)
    // Pattern: public function content(): Content { return new Content(...); }
    // TODO: Create content() method pointing to email template

    // HINT 5: Attachments (optional)
    // This method can return an array of files to attach to the email
    // For now, return an empty array
    // Pattern: public function attachments(): array { return []; }
    // TODO: Create attachments() method
}
