<!--
  Email Template Hints & Structure
  
  This is a Blade template that defines what the email body looks like.
  Blade is Laravel's templating engine - it allows you to use PHP variables
  and logic in HTML files.
  
  Available variable: $contact (passed from ContactEmail class)
  You can access: $contact->first_name, $contact->last_name, $contact->email, 
                  $contact->subject, $contact->message, $contact->created_at
-->

<!DOCTYPE html>
<html>
<head>
    <!-- HINT 1: Add inline CSS for email styling -->
    <!-- Note: Email clients don't support external stylesheets, so use <style> tags -->
    <!-- TODO: Add CSS for body, container, header, content, labels, footer -->
</head>
<body>
    <div class="container">
        
        <!-- HINT 2: Create a header section -->
        <!-- Display a title like "New Contact Form Submission" -->
        <!-- TODO: Add header HTML with title -->

        <div class="content">
            
            <!-- HINT 3: Display introduction text -->
            <!-- Something like "You have received a new contact form submission..." -->
            <!-- TODO: Add introduction text -->

            <!-- HINT 4: Display contact's name and email -->
            <!-- Use: {{ $contact->full_name }} and {{ $contact->email }} -->
            <!-- Pattern: <p class="label">From:</p> <p>{{ $contact->full_name }}<br>{{ $contact->email }}</p> -->
            <!-- TODO: Display name and email -->

            <!-- HINT 5: Display the subject -->
            <!-- Use: {{ $contact->subject }} -->
            <!-- TODO: Display subject -->

            <!-- HINT 6: Display the message -->
            <!-- Use: {{ $contact->message }} -->
            <!-- TODO: Display message -->

            <!-- HINT 7: Display the date/time submitted -->
            <!-- Use: {{ $contact->created_at->format('F j, Y \a\t g:i A') }} -->
            <!-- TODO: Display submission date/time -->

        </div>

        <!-- HINT 8: Create a footer section -->
        <!-- Display something like "This email was sent from your contact form at [website]" -->
        <!-- Use: {{ config('app.url') }} to get the website URL -->
        <!-- TODO: Add footer HTML -->

    </div>
</body>
</html>
