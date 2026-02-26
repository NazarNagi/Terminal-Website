<?php

namespace App\Mail;

use App\Models\Contact;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class ContactEmail extends Mailable
{
    /**
     * The Contact instance being sent.
     */
    public Contact $contact;

    /**
     * Create a new message instance.
     * Accept a Contact model as parameter
     */
    public function __construct(Contact $contact)
    {
        $this->contact = $contact;
    }

    /**
     * Get the message envelope.
     * Define subject, from address, and reply-to
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "New Contact Submission: {$this->contact->subject}",
            from: env('MAIL_FROM_ADDRESS', 'noreply@nazarnagi.com'),
            replyTo: $this->contact->email
        );
    }

    /**
     * Get the message content definition.
     * Set the email template and pass data to it
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.contact',
            with: [
                'contact' => $this->contact,
            ],
        );
    }
    // For now, return an empty array
    // Pattern: public function attachments(): array { return []; }
    // TODO: Create attachments() method
}
