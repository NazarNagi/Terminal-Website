<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use App\Mail\ContactEmail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    /**
     * Store a newly created contact submission.
     * 
     * This method handles incoming POST requests from the contact form.
     */
    public function store(Request $request)
    {
        // Validate the incoming data with appropriate rules
        $validated = $request->validate([
            'firstName' => 'required|string|max:100',
            'lastName' => 'required|string|max:100',
            'email' => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string|min:10|max:5000'
        ]);

        try {
            // Create a new Contact record in the database
            $contact = Contact::create([
                'first_name' => $validated['firstName'],
                'last_name' => $validated['lastName'],
                'email' => $validated['email'],
                'subject' => $validated['subject'],
                'message' => $validated['message']
            ]);

            // Send notification email to admin
            Mail::to(env('MAIL_FROM_ADDRESS', 'admin@nazarnagi.com'))
                ->send(new ContactEmail($contact));

            // Return success response with the created contact data
            return response()->json([
                'status' => 'success',
                'message' => 'Thank you! Your message has been sent successfully.',
                'data' => [
                    'id' => $contact->id,
                    'full_name' => $contact->full_name,
                    'email' => $contact->email,
                    'subject' => $contact->subject,
                    'created_at' => $contact->created_at
                ]
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'An error occurred while sending your message. Please try again.',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display a specific contact submission.
     */
    public function show($id)
    {
        try {
            // Find the contact by ID or throw 404 error
            $contact = Contact::findOrFail($id);

            // Return JSON response with the contact data
            return response()->json([
                'status' => 'success',
                'data' => [
                    'id' => $contact->id,
                    'full_name' => $contact->full_name,
                    'email' => $contact->email,
                    'subject' => $contact->subject,
                    'message' => $contact->message,
                    'created_at' => $contact->created_at
                ]
            ], 200);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Contact not found.'
            ], 404);
        }
    }
}
