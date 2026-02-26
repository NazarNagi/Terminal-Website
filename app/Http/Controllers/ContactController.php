<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use App\Mail\ContactEmail;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    /**
     * Store a newly created contact submission.
     * 
     * This method handles incoming POST requests from the contact form.
     */
    public function store(Request $request)
    {
        // HINT 1: Validate the incoming data
        // Questions to answer:
        //   - Which fields are required? (firstName, lastName, email, subject, message)
        //   - What validation rules apply?
        //     • 'required' = field must exist
        //     • 'string' = must be text
        //     • 'email' = must be valid email format
        //     • 'max:255' = cannot exceed 255 characters
        //     • 'min:10' = must be at least 10 characters
        // Pattern: $validator = Validator::make($request->all(), [
        //     'firstName' => 'required|string|max:100',
        //     'lastName' => 'required|string|max:100',
        //     ... etc
        // ]);
        // TODO: Write validation rules here

        // HINT 2: Check if validation failed
        // If fails, return JSON error response with status 422
        // Pattern: if ($validator->fails()) { return response()->json(..., 422); }
        // TODO: Handle validation failures

        // HINT 3: Create a new Contact record in the database
        // Use the Contact model to save the data
        // Map form fields to database columns:
        //   firstName -> first_name
        //   lastName -> last_name
        //   etc.
        // Pattern: $contact = Contact::create([...]);
        // TODO: Create contact record

        // HINT 4: Send notification email
        // Use Mail facade to send email
        // Send to admin's email address from config
        // Pattern: Mail::to(env('MAIL_FROM_ADDRESS'))->send(new ContactEmail($contact));
        // TODO: Send email notification

        // HINT 5: Return JSON success response
        // Include status, message, and the created contact data
        // Use HTTP status code 200
        // TODO: Return success response
    }

    /**
     * Display a specific contact submission.
     */
    public function show($id)
    {
        // HINT 1: Find the contact by ID
        // If not found, throw a 404 error
        // Pattern: $contact = Contact::findOrFail($id);
        // TODO: Find contact or fail

        // HINT 2: Return JSON response with the contact data
        // Use HTTP status code 200
        // TODO: Return contact data
    }
}
