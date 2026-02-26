@component('mail::message')
# New Contact Submission

Hello,

You have received a new message from your portfolio website.

**Contact Information:**
- **Name:** {{ $contact->full_name }}
- **Email:** {{ $contact->email }}
- **Subject:** {{ $contact->subject }}

**Message:**

{{ $contact->message }}

---

**Submitted at:** {{ $contact->created_at->format('F j, Y \a\t g:i A') }}

@component('mail::button', ['url' => url('/admin/contacts/' . $contact->id)])
View in Dashboard
@endcomponent

Thanks,<br>
{{ config('app.name') }}
@endcomponent
