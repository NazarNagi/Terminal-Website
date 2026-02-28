# Full Stack Web Development Study Guide
## Portfolio Website Project - Complete Technical Breakdown

**Author**: Nazar Nagi  
**Project**: Terminal-Website Portfolio  
**Created**: February 27, 2026  
**Purpose**: Educational Material - Understanding Full Stack Web Development

---

## Table of Contents

1. [HTML Structure & Semantic Elements](#1-html-structure--semantic-elements)
2. [CSS Architecture & Styling System](#2-css-architecture--styling-system)
3. [JavaScript & DOM Manipulation](#3-javascript--dom-manipulation)
4. [PHP/Laravel Backend](#4-phplaravel-backend)
5. [Database Design & SQL](#5-database-design--sql)
6. [Docker Configuration](#6-docker-configuration)
7. [System Integration & Data Flow](#7-system-integration--data-flow)
8. [Practical Examples](#8-practical-examples)

---

## 1. HTML Structure & Semantic Elements

### 1.1 What is HTML?

HTML (HyperText Markup Up Language) is the **structure** of your website. It defines what content appears on the page.

```html
<!DOCTYPE html>
<html lang="en">
```

**Explanation:**
- `<!DOCTYPE html>` - Tells the browser this is an HTML5 document
- `<html lang="en">` - Root element, `lang="en"` specifies English language (important for accessibility and translations)

### 1.2 The `<head>` Section - Metadata

The `<head>` contains information **about** the page, not visible to users:

```html
<head>
    <meta charset="UTF-8">
```

**Why?** Tells browser to use UTF-8 character encoding (supports all languages, emojis, etc.)

```html
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
```

**Why?** Makes the page responsive on mobile devices. `width=device-width` means "use device's screen width" and `initial-scale=1.0` means "start at 100% zoom"

```html
    <title>Nazar | The Resilient Voyager</title>
```

**Why?** Appears in browser tab. Important for SEO (search engines read this).

### 1.3 External Resources (CSS, JavaScript, Libraries)

```html
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
```

**What's happening:**
- `<link>` - imports external CSS file
- `href="..."` - **where** the CSS file is located (CDN - Content Delivery Network - loads from internet)
- `rel="stylesheet"` - tells browser "this is a stylesheet"
- **Why Bootstrap?** Bootstrap is a CSS framework (pre-built styles) saving development time

```html
    <link rel="stylesheet" href="css/style.css">
```

**What's happening:**
- `href="css/style.css"` - loads **our custom CSS** (overrides Bootstrap styles)
- The order matters: Bootstrap first, then our CSS (so our styles win)

```html
    <script src="https://cdn.jsdelivr.net/npm/chart.js@3.9.1/dist/chart.min.js"></script>
```

**What's happening:**
- `<script>` - imports JavaScript library
- **Why Chart.js?** Pre-built library for creating charts (the doughnut chart on skills page)

### 1.4 The `<body>` Section - Visible Content

```html
<body class="w3-container w3-ltr">
```

**What's happening:**
- `class="w3-container w3-ltr"` - applies CSS classes
- `w3-container` - from W3.CSS library (container styling)
- `w3-ltr` - "left-to-right" for English (changes to `w3-rtl` for Arabic)

### 1.5 Semantic HTML5 Elements

```html
<header class="sticky-top">
```

**Why use `<header>` instead of `<div>`?**
- **Semantic** - means "it has meaning" - search engines, screen readers, and other tools understand it's the page header
- `sticky-top` - Bootstrap class making it stick to top when scrolling

```html
<nav>
    <ul class="nav">
        <li class="nav-item"><a class="nav-link" href="#home">Home</a></li>
```

**Why use `<nav>`?**
- **Semantic** - tells browsers this is navigation
- `<ul>` - unordered list (good for menu items)
- `<li>` - list item
- `href="#home"` - anchor link (the `#` means it links to an element with `id="home"`)

```html
<main>
    <section id="home" class="section-home py-5">
```

**Why use `<section>`?**
- **Semantic** - groups related content
- `id="home"` - unique identifier (used by anchor links and JavaScript)
- `py-5` - Bootstrap class for vertical padding (p=padding, y=vertical, 5=size level)

```html
<footer>
```

**Why use `<footer>`?**
- **Semantic** - means "page footer"
- Typically contains copyright, links, contact info

### 1.6 Data Attributes for Functionality

```html
<h1 data-lang="en ltr">Nazar Nagi</h1>
<h1 data-lang="ar">نزار ناجي</h1>
```

**What's `data-lang`?**
- Custom HTML attribute (we created it)
- Stores language info: `en ltr` (English, left-to-right) or `ar` (Arabic)
- JavaScript uses this to show/hide content based on selected language

**Example: How it works**
- User clicks Arabic button
- JavaScript finds all elements with `data-lang="ar"` and makes them visible
- Hides all elements with `data-lang="en"`

### 1.7 Form Elements

```html
<form id="contactForm" method="POST">
    <input id="fname" type="text" name="firstName" placeholder="First name" required>
```

**Breaking it down:**
- `<form>` - collects user input
- `id="contactForm"` - unique identifier (JavaScript finds this to handle submission)
- `type="text"` - creates text input
- `name="firstName"` - when submitted, this becomes `firstName` in the request data
- `required` - HTML validation (browser won't submit if empty)

```html
    <textarea id="msg" name="message" required></textarea>
```

**Why `<textarea>`?**
- Allows multiple lines of text (input allows only one line)

---

## 2. CSS Architecture & Styling System

### 2.1 What is CSS?

CSS (Cascading Style Sheets) is the **design** - colors, sizes, positioning, animations.

### 2.2 CSS Variables (Custom Properties)

```css
:root {
  --color-primary: #09637e;      /* Dark teal */
  --color-secondary: #088395;    /* Medium teal */
  --color-accent: #7ab2b2;       /* Light teal */
  --color-background: #ebf4f6;   /* Light bg */
}
```

**Why use variables?**
- **DRY Principle** - Don't Repeat Yourself
- Instead of typing `#09637e` fifty times, use `var(--color-primary)`
- To change color, update it once in `:root`
- Makes theming and dark mode much easier

### 2.3 Dark Mode Implementation

```css
body.dark-mode {
  --color-primary: #a8d5d5;       /* Light text for dark bg */
  --color-background: #0d1b2a;    /* Dark background */
}
```

**How dark mode works:**
1. Light mode colors defined at top
2. When user clicks "Dark Mode", JavaScript adds class: `body.dark-mode`
3. The override colors above activate
4. All elements using `var(--color-primary)` etc. automatically switch colors
5. One CSS toggle controls everything - powerful!

### 2.4 The Cascade (Important in CSS!)

```css
/* First: Bootstrap styles are loaded */
/* Then: Our CSS loads after */
.card {
  background-color: var(--color-background);
  border: 4px solid var(--color-primary);
}
```

**Why order matters:**
- CSS files load top-to-bottom
- If two rules apply, the LAST one wins
- Our custom CSS comes after Bootstrap, so ours overrides theirs
- This is the "Cascade" in CSS

### 2.5 Selector Specificity

```css
/* General: applies to all nav-links */
.nav-link {
  color: var(--color-primary);
}

/* Specific: only when hovering */
.nav-link:hover {
  color: var(--color-accent);
}

/* More specific: dark mode + hover */
body.dark-mode .nav-link:hover {
  color: var(--color-secondary);
}
```

**How specificity works:**
- More specific selectors override general ones
- `:hover` adds specificity
- Combining selectors (`body.dark-mode .nav-link`) is more specific than just `.nav-link`

### 2.6 Flexbox Layout

```css
header .container {
  display: flex;
  align-items: center;
  margin: 0 !important;
}
```

**What Flexbox does:**
- `display: flex` - arranges children in a row
- `align-items: center` - vertically centers items
- `justify-content: space-between` (elsewhere) - spaces items apart

**Visual example:**
```
Before flex: [Logo]
            [Nav]
            [Buttons]

After flex: [Logo] _________________ [Nav] [Buttons]
           All vertically centered, evenly spaced
```

### 2.7 CSS Grid Layout

```css
.skills-wrapper {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}
```

**What this does:**
- `display: grid` - arranges items in a grid
- `repeat(auto-fit, minmax(300px, 1fr))` - **responsive**!
  - Create columns of minimum 300px width
  - If space available, expand (1fr = 1 fraction of available space)
  - Automatically wraps to new row on smaller screens
- `gap: 30px` - space between grid items

### 2.8 Responsive Design (Media Queries)

```css
/* Default styles (desktop) */
.project-card {
  width: 400px;
}

/* When screen is smaller than 768px (tablet) */
@media (max-width: 768px) {
  .project-card {
    width: 100%;  /* Full width on tablet */
  }
}

/* When screen is smaller than 480px (mobile) */
@media (max-width: 480px) {
  .project-card {
    width: 90%; /* Slightly smaller than full width */
  }
}
```

**Mobile-first approach:**
- You start with mobile design
- Add features for larger screens
- OR show all styles, override for smaller screens (like above)

### 2.9 CSS Transitions & Animations

```css
.card {
  transition: all 0.2s ease-in-out;  /* Smooth change over 0.2 seconds */
}

.card:hover {
  box-shadow: 12px 12px 0px var(--color-secondary);
  transform: translate(-2px, -2px);  /* Move slightly up-left */
}
```

**What happens:**
1. User hovers over card
2. CSS properties change (shadow, transform)
3. Instead of instant change, `transition` animates it over 0.2 seconds
4. Creates smooth, professional feel

### 2.10 Progress Bars (Visual Representation)

```css
.skill-bar {
  height: 20px;
  background-color: #ddd;  /* Gray background */
  border: 2px solid var(--color-primary);
}

.skill-progress {
  height: 100%;
  background: linear-gradient(90deg, var(--color-secondary), var(--color-accent));
  /* Fills from left to right, color transitions from secondary to accent */
  width: 95%; /* 95% full (set by JavaScript inline) */
}
```

**In HTML:**
```html
<div class="skill-progress" style="width: 95%"></div>
```

**How it works:**
- Outer `skill-bar` is the container (gray background)
- Inner `skill-progress` fills it based on width
- Width set inline in HTML: `style="width: 95%"`
- JavaScript dynamically sets widths for different skills

---

## 3. JavaScript & DOM Manipulation

### 3.1 What is JavaScript?

JavaScript is **behavior** - things that happen when user interacts with the page.

### 3.2 jQuery (JavaScript Library)

```javascript
$(document).ready(function () {
```

**What's happening:**
- `$` - shorthand for jQuery (the library)
- `document` - refers to entire webpage
- `.ready()` - waits for page to fully load
- `function()` - code inside runs when page is ready

**Why wait for page load?**
If you try to access HTML elements before they load, they won't exist!

### 3.3 Reading & Writing HTML

```javascript
const allRightsReserved = document.getElementById("rightsSection");
const d = new Date();
allRightsReserved.innerHTML = `&copy; ${d.getFullYear()} NazarNagi. All Rights Reserved.`;
```

**Breaking it down:**
- `document.getElementById()` - finds HTML element with `id="rightsSection"`
- `const` - stores the reference in a variable
- `new Date()` - creates date object
- `.getFullYear()` - gets current year (2026)
- `.innerHTML` - sets HTML content inside the element
- `` ` `` - template literal (allows `${variable}` inside strings)

**In HTML:**
```html
<p id="rightsSection"></p>
```

**Result:** `<p>© 2026 NazarNagi. All Rights Reserved.</p>`

### 3.4 Event Listeners

```javascript
$("#brightnessToggle").click(function (e) {
  e.stopPropagation();
  $("#modeOptions").toggleClass("show");
});
```

**Breaking down:**
- `$("#brightnessToggle")` - selects the brightness toggle button
- `.click()` - listens for click events
- `function(e)` - `e` is the event object
- `e.stopPropagation()` - prevents click from bubbling up to parent elements
- `.toggleClass("show")` - adds class if not present, removes if present

**Practical: How it works**
1. User clicks brightness button
2. Browser fires "click" event
3. jQuery runs the function
4. Menu div gets `class="show"` (if not there) or class removed (if there)
5. CSS takes over: `.show` makes menu visible

### 3.5 Conditional Logic

```javascript
if (localStorage.getItem("mode") === "dark-mode") {
  $("body").addClass("dark-mode");
}
```

**What's happening:**
- `localStorage.getItem()` - gets saved value from browser storage
- `=== "dark-mode"` - check if it equals "dark-mode" (strict equality)
- If true, add `dark-mode` class to `<body>`
- **Result:** Dark mode is restored when user returns to page

### 3.6 Array Operations & Loops

```javascript
const projects = [
  {
    titleEN: "NagiTerm",
    titleAR: "ناجيترم",
    descriptionEN: "A personal portfolio...",
    imageURL: "https://..."
  },
  // ... more projects
];

projects.forEach(project => {
  const projectHTML = `
    <div class="col-lg-6">
      <img src="${project.imageURL}" alt="${project.titleEN}">
      <h3>${project.titleEN}</h3>
      <p>${project.descriptionEN}</p>
    </div>
  `;
  projectsGrid.insertAdjacentHTML('beforeend', projectHTML);
});
```

**Breaking it down:**
- `const projects = [...]` - array of objects
- `.forEach()` - loop through each project
- ``template literal`` - create HTML string with variables
- `insertAdjacentHTML()` - adds HTML to the page
- `beforeend` - adds before closing tag of element

**What happens:**
1. Loop through all 4 projects
2. Create HTML for each one
3. Add to the page
4. Result: 4 project cards appear dynamically!

### 3.7 AJAX - Fetch Data Without Reloading

```javascript
fetch('/api/contact', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(formData)
})
.then(response => response.json())
.then(data => {
  if (data.status === 'success') {
    alert('Message sent!');
  }
})
.catch(error => {
  console.error('Error:', error);
});
```

**Breaking it down:**
- `fetch()` - sends request to server
- `method: 'POST'` - type of request (sends data)
- `body: JSON.stringify(formData)` - converts object to JSON string
- `.then()` - when response comes back
- `response.json()` - parse JSON into object
- `.catch()` - if error occurs

**What happens:**
1. User submits form
2. Instead of page reload, JavaScript sends data to backend
3. Backend processes and responds
4. We show success/error without page refresh
5. Much better user experience!

### 3.8 Language Switching

```javascript
function switchLanguage(lang) {
  if (lang === "en") {
    $("html").attr("lang", "en");
    $("html").attr("dir", "ltr");
    $("body").removeClass("w3-rtl").addClass("w3-ltr");
    
    $("[data-lang='en'], [data-lang='en ltr']").show();
    $("[data-lang='ar']").hide();
  } else {
    // ... similar for Arabic
  }
}
```

**What's happening:**
- `$("html").attr("lang", "en")` - sets language attribute
- `attr("dir", "ltr")` - sets direction (left-to-right for English)
- Show/hide elements based on `data-lang` attribute
- **Result:** Page switches between English and Arabic

### 3.9 Geolocation API

```javascript
navigator.geolocation.getCurrentPosition(
  (position) => {
    const userLat = position.coords.latitude;
    const distance = getPrecisionDistance(userLat, userLng, targetLat, targetLng);
  },
  (error) => {
    console.error("Location denied");
  }
);
```

**What's happening:**
- `navigator.geolocation` - browser's location API
- `getCurrentPosition()` - asks user for location
- First function - runs if user allows
- Second function - runs if user denies
- Uses Haversine formula to calculate distance

---

## 4. PHP/Laravel Backend

### 4.1 What is PHP?

PHP runs on the **server** (not in browser). It processes data, saves to database, sends emails.

### 4.2 Laravel Framework

Laravel is a framework that makes PHP development easier with:
- Routing (URLs)
- Models (database)
- Controllers (logic)
- Migrations (database versions)

### 4.3 Routes - URL Mapping

**File: `routes/api.php`**

```php
use App\Http\Controllers\ContactController;

Route::post('/api/contact', [ContactController::class, 'store']);
```

**What's happening:**
- `Route::post()` - listens for POST requests (data being sent)
- `'/api/contact'` - the URL path
- `[ContactController::class, 'store']` - when this URL is accessed, run `store()` method in `ContactController`

**In Real Life:**
```
User fills form → JavaScript sends POST to /api/contact
                → Laravel routes it to ContactController@store
                → Method processes the request
                → Returns response back to JavaScript
```

### 4.4 Controller - Processing Logic

**File: `app/Http/Controllers/ContactController.php`**

```php
public function store(Request $request)
{
    $validated = $request->validate([
        'firstName' => 'required|string|max:100',
        'lastName' => 'required|string|max:100',
        'email' => 'required|email|max:255',
        'subject' => 'required|string|max:255',
        'message' => 'required|string|min:10|max:5000'
    ]);
```

**Breaking it down:**
- `Request $request` - object containing all form data
- `.validate()` - checks if data is valid
- `'firstName' => 'required|string|max:100'` - firstName MUST exist, be text, max 100 chars
- `|` (pipe) - means "AND"
- Returns `$validated` array with valid data

**Why validate?**
- Security: prevent malicious input
- Data integrity: ensure data meets requirements
- User experience: return errors if invalid

```php
    $contact = Contact::create([
        'first_name' => $validated['firstName'],
        'last_name' => $validated['lastName'],
        'email' => $validated['email'],
        'subject' => $validated['subject'],
        'message' => $validated['message']
    ]);
```

**What's happening:**
- `Contact::create()` - create new Contact record in database
- Maps form field names to database column names
- (`firstName` → `first_name` because databases use snake_case)

```php
    Mail::to(env('MAIL_FROM_ADDRESS'))->send(new ContactEmail($contact));
```

**What's happening:**
- `Mail::to()` - send email to
- `env('MAIL_FROM_ADDRESS')` - admin email (from .env file)
- `new ContactEmail($contact)` - creates email with contact data
- Email is sent asynchronously

```php
    return response()->json([
        'status' => 'success',
        'message' => 'Thank you! Your message has been sent successfully.',
        'data' => [...]
    ], 200);
```

**What's happening:**
- `response()->json()` - returns JSON (JavaScript-readable format)
- `status`, `message`, `data` - structure JavaScript expects
- `200` - HTTP status code (success)
- JavaScript receives this and shows success message

### 4.5 Model - Database Interaction

**File: `app/Models/Contact.php`**

```php
class Contact extends Model
{
    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'subject',
        'message'
    ];
```

**What's `$fillable`?**
- **Whitelist** of fields that can be set via `Contact::create()`
- For security: prevents unexpected fields from being saved
- If a field is NOT in this list, even if sent in request, it won't be saved

```php
    public function getFullNameAttribute()
    {
        return "{$this->first_name} {$this->last_name}";
    }
```

**What's this?**
- **Accessor** - creates virtual property
- Access it: `$contact->full_name` (even though DB has `first_name` and `last_name`)
- Useful for computed properties and formatting

### 4.6 Mailable - Email Templates

**File: `app/Mail/ContactEmail.php`**

```php
public function __construct(Contact $contact)
{
    $this->contact = $contact;
}
```

**What's happening:**
- Constructor receives Contact object
- Stores it as property
- Makes contact data available in email template

```php
public function envelope(): Envelope
{
    return new Envelope(
        subject: "New Contact Submission: {$this->contact->subject}",
        from: env('MAIL_FROM_ADDRESS', 'noreply@nazarnagi.com'),
        replyTo: $this->contact->email
    );
}
```

**What's an Envelope?**
- Email metadata (not the content)
- `subject` - email subject line
- `from` - who the email comes from
- `replyTo` - where replies go

```php
public function content(): Content
{
    return new Content(
        view: 'emails.contact',
        with: ['contact' => $this->contact]
    );
}
```

**What's happening:**
- `view: 'emails.contact'` - use Blade template file
- `with: ['contact' => $this->contact]` - pass contact data to template
- Template can then use `{{ $contact->email }}` etc.

### 4.7 .env File - Configuration

```
MAIL_DRIVER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=465
MAIL_USERNAME=your_username
MAIL_PASSWORD=your_password
MAIL_FROM_ADDRESS=noreply@nazarnagi.com
```

**Why a .env file?**
- Store secrets safely (not in code)
- Different settings per environment (local dev vs production)
- Never commit to Git (in .gitignore)

**How it works:**
- `env('MAIL_FROM_ADDRESS')` in code reads this file
- If running locally, uses your test SMTP
- On server, uses production SMTP

---

## 5. Database Design & SQL

### 5.1 What is a Database?

A database **stores data** in organized tables (like Excel spreadsheets).

### 5.2 Relational Database Concept

Tables have:
- **Columns** - fields (like Excel columns)
- **Rows** - records (like Excel rows)
- **Primary Key** - unique ID for each row

### 5.3 Database Migration (Versioning)

**File: `database/migrations/2024_02_26_000009_create_contacts_table.php`**

```php
Schema::create('contacts', function (Blueprint $table) {
    $table->id();
    $table->string('first_name');
    $table->string('last_name');
    $table->string('email');
    $table->string('subject');
    $table->longText('message');
    $table->timestamps();
});
```

**What's happening:**
- `Schema::create('contacts')` - create table named "contacts"
- `$table->id()` - creates auto-incrementing primary key (id 1, 2, 3...)
- `$table->string('first_name')` - text column (max 255 chars)
- `$table->longText('message')` - long text (for messages)
- `$table->timestamps()` - creates `created_at` and `updated_at` columns automatically

**Why migrations?**
- Version control for database
- Track changes over time
- All developers have same schema
- `php artisan migrate` creates the table

### 5.4 The Contacts Table

```
id  | first_name | last_name | email              | subject      | message              | created_at            | updated_at
--- | ---------- | --------- | ------------------ | ------------ | -------------------- | --------------------- | --------------------
1   | John       | Doe       | john@example.com   | Question     | I have a question... | 2026-02-27 10:30:15  | 2026-02-27 10:30:15
2   | Jane       | Smith     | jane@example.com   | Collaboration| I'd like to work...  | 2026-02-27 11:45:22  | 2026-02-27 11:45:22
```

### 5.5 SQL Query Examples

**Insert (Create):**
```sql
INSERT INTO contacts (first_name, last_name, email, subject, message)
VALUES ('John', 'Doe', 'john@example.com', 'Question', 'I have a question...');
```

**Select (Read):**
```sql
SELECT * FROM contacts WHERE email = 'john@example.com';
```
Returns: All data for John's contact

**Update:**
```sql
UPDATE contacts SET subject = 'New Subject' WHERE id = 1;
```

**Delete:**
```sql
DELETE FROM contacts WHERE id = 1;
```

### 5.6 Indexing for Performance

```sql
CREATE INDEX idx_email ON contacts(email);
```

**Why indexing?**
- Searching by email becomes much faster
- Works like book index - finds pages quickly instead of reading every page
- Essential for large databases

---

## 6. Docker Configuration

### 6.1 What is Docker?

Docker packages application + dependencies in a **container** - like a shipping container.

**Benefits:**
- "Works on my machine" problem solved
- All developers use identical environment
- Easy deployment to servers

### 6.2 Dockerfile - Container Blueprint

**File: `Dockerfile`**

```dockerfile
FROM php:8.1-apache
```

**What's happening:**
- `FROM` - start with base image (PHP 8.1 with Apache web server)
- Instead of installing everything, we use pre-built image

```dockerfile
WORKDIR /var/www/html
```

**What's `WORKDIR`?**
- Sets working directory inside container
- All commands run from this directory

```dockerfile
RUN apt-get update && apt-get install -y \
    mysql-client \
    git
```

**What's `RUN`?**
- Executes commands during build
- Updates package manager
- Installs MySQL client (for database)
- Installs Git (for version control)

```dockerfile
COPY . .
```

**What's `COPY`?**
- Copies your entire project into container

```dockerfile
RUN composer install
```

**What's `composer install`?**
- Installs PHP dependencies listed in `composer.json`
- Like `npm install` for Node.js

### 6.3 Docker Compose - Multi-Container Orchestration

**File: `docker-compose.yml`**

```yaml
version: '3'

services:
  web:
    build: .
    ports:
      - "8000:80"
    volumes:
      - .:/var/www/html
    depends_on:
      - db
```

**Breaking it down:**
- `services:` - defines containers to run
- `web:` - container named "web"
- `build: .` - build from Dockerfile in current directory
- `ports: - "8000:80"` - map host port 8000 to container port 80
  - Access at `http://localhost:8000` on your machine
- `volumes: - .:/var/www/html` - sync current folder with container
  - When you edit files locally, container sees changes immediately
- `depends_on: - db` - web needs db container to run

```yaml
  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: portfolio
```

**Breaking it down:**
- `image: mysql:8.0` - use MySQL 8.0 image
- `environment:` - set environment variables
- `MYSQL_ROOT_PASSWORD` - root password
- `MYSQL_DATABASE` - create database named "portfolio"

### 6.4 Running with Docker

```bash
docker-compose up
```

**What happens:**
1. Builds images (if not already built)
2. Starts all services
3. Web at `http://localhost:8000`
4. Database running in `db` container
5. Everything isolated and reproducible

```bash
docker-compose down
```

**What happens:**
- Stops and removes all containers
- Data deleted (unless you use volumes)

---

## 7. System Integration & Data Flow

### 7.1 Complete Request/Response Cycle

Let me trace a contact form submission from start to finish:

#### Step 1: User Action (Browser)
```html
<form id="contactForm" method="POST">
  <input name="firstName" value="John">
  <input name="email" value="john@example.com">
  <!-- ... other fields ... -->
  <input type="submit" value="Send">
</form>
```

User fills form and clicks "Send"

#### Step 2: JavaScript Event (Browser)
```javascript
contactForm.addEventListener('submit', function(e) {
  e.preventDefault();  // Stop page from reloading
  
  const formData = {
    firstName: document.getElementById('fname').value,
    lastName: document.getElementById('lname').value,
    email: document.getElementById('email').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('msg').value
  };
```

JavaScript intercepts form submission and creates object:
```javascript
{
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  subject: "Question",
  message: "I want to know..."
}
```

#### Step 3: AJAX Request (Browser → Server)
```javascript
  fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  })
```

JavaScript sends data to server as JSON:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "subject": "Question",
  "message": "I want to know..."
}
```

Network: `POST /api/contact HTTP/1.1`

#### Step 4: Routing (Laravel)
Server receives request at `/api/contact` POST

**File: `routes/api.php`**
```php
Route::post('/api/contact', [ContactController::class, 'store']);
```

Laravel routes to `ContactController@store`

#### Step 5: Validation (Controller)
```php
$validated = $request->validate([
  'firstName' => 'required|string|max:100',
  'email' => 'required|email',
  // ...
]);
```

**Check:**
- ✓ firstName exists and is string
- ✓ email exists and is valid email format
- ✓ All fields meet requirements

If validation fails, return error response

#### Step 6: Database Save (Model)
```php
$contact = Contact::create([
  'first_name' => $validated['firstName'],
  'last_name' => $validated['lastName'],
  'email' => $validated['email'],
  'subject' => $validated['subject'],
  'message' => $validated['message']
]);
```

This runs SQL:
```sql
INSERT INTO contacts (first_name, last_name, email, subject, message, created_at, updated_at)
VALUES ('John', 'Doe', 'john@example.com', 'Question', 'I want to know...', NOW(), NOW());
```

Database returns record with `id = 1`

#### Step 7: Send Email
```php
Mail::to(env('MAIL_FROM_ADDRESS'))
    ->send(new ContactEmail($contact));
```

Creates email using template:
```
Subject: New Contact Submission: Question
From: contact-system@nazarnagi.com
To: admin@nazarnagi.com

---

Hello,

You have received a new message from your portfolio website.

Name: John Doe
Email: john@example.com
Subject: Question

Message:
I want to know...

---
```

#### Step 8: Response (Server → Browser)
```php
return response()->json([
  'status' => 'success',
  'message' => 'Thank you! Your message has been sent successfully.',
  'data' => ['id' => 1, 'full_name' => 'John Doe', ...]
], 200);
```

Server sends JSON response:
```json
{
  "status": "success",
  "message": "Thank you!...",
  "data": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Step 9: JavaScript Handles Response (Browser)
```javascript
.then(data => {
  if (data.status === 'success') {
    alert('✓ Message sent successfully!');
    contactForm.reset();  // Clear form
  }
})
```

**Result:**
- User sees success message
- Form clears automatically
- Page doesn't reload
- Smooth experience!

### 7.2 Database Query After Submission

Admin might query the database:

```sql
SELECT * FROM contacts WHERE created_at > DATE_SUB(NOW(), INTERVAL 7 DAY);
```

Returns: All contacts from last 7 days

```sql
SELECT COUNT(*) FROM contacts WHERE email LIKE '%@gmail.com';
```

Returns: How many Gmail users contacted

### 7.3 Responsive Design Flow

**Desktop (1440px+):**
```
[Logo] _________________ [Nav Items] [Mode] [Lang]
Skills: [Grid 4 columns]
Projects: [Grid 2 columns]
```

**Tablet (768px - 1024px):**
```
[Logo]
[Nav Items]
[Mode] [Lang]
---
Skills: [Grid 2 columns]
Projects: [Grid 1-2 columns]
```

**Mobile (< 480px):**
```
[Logo]
[Nav Items vertically]
[Mode] [Lang]
---
Skills: [Grid 1 column]
Projects: [Grid 1 column]
Font sizes smaller
```

CSS media queries handle this:
```css
@media (max-width: 768px) { /* tablet styles */ }
@media (max-width: 480px) { /* mobile styles */ }
```

---

## 8. Practical Examples

### 8.1 Example 1: Dark Mode Toggle

**What user sees:**
1. Clicks brightness button
2. Page colors invert
3. Page reload → dark mode still on

**Behind the scenes:**

**HTML:**
```html
<button id="brightnessToggle">🔆</button>
<ul id="modeOptions">
  <button class="mode-btn" data-mode="light">Light</button>
  <button class="mode-btn" data-mode="dark">Dark</button>
</ul>
```

**CSS (Light mode - default):**
```css
:root {
  --color-primary: #09637e;
  --color-background: #ebf4f6;
}

body {
  background-color: var(--color-background);
  color: var(--color-primary);
}
```

**CSS (Dark mode - when class added):**
```css
body.dark-mode {
  --color-primary: #a8d5d5;
  --color-background: #0d1b2a;
}
```

**JavaScript:**
```javascript
// On page load
if (localStorage.getItem("mode") === "dark-mode") {
  $("body").addClass("dark-mode");
}

// When user clicks dark mode button
$(".mode-btn[data-mode='dark']").click(function() {
  $("body").addClass("dark-mode");
  localStorage.setItem("mode", "dark-mode");
});
```

**Flow:**
1. User clicks dark mode
2. jQuery adds `class="dark-mode"` to `<body>`
3. CSS with `body.dark-mode` selector takes effect
4. All colors change automatically (using variables)
5. `localStorage` saves preference
6. Next time user visits → dark mode restored

### 8.2 Example 2: Project Cards Rendering

**Data (JavaScript):**
```javascript
const projects = [
  {
    titleEN: "NagiTerm",
    imageURL: "https://images.unsplash.com/...",
    tags: ["JavaScript", "HTML5", "CSS3"]
  },
  // ... 3 more projects
];
```

**HTML Template (in JavaScript):**
```javascript
projects.forEach(project => {
  const tagsHTML = project.tags
    .map(tag => `<span class="project-tag">${tag}</span>`)
    .join('');
  
  const card = `
    <div class="col-lg-6">
      <div class="card project-card">
        <img src="${project.imageURL}" class="card-img-top">
        <div class="card-body">
          <h3>${project.titleEN}</h3>
          <div class="project-tags">${tagsHTML}</div>
        </div>
      </div>
    </div>
  `;
  
  document.querySelector('.projects-grid').insertAdjacentHTML('beforeend', card);
});
```

**CSS:**
```css
.project-card {
  overflow: hidden;
}

.card-img-top {
  height: 250px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-card:hover .card-img-top {
  transform: scale(1.05);  /* Zoom on hover */
}

.project-tag {
  background-color: var(--color-secondary);
  color: white;
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 12px;
  display: inline-block;
}
```

**Result:**
- 4 project cards dynamic ally created
- Images zoom on hover
- Tags styled consistently
- Responsive width (2 columns on desktop, 1 on mobile)

### 8.3 Example 3: Language Switching

**HTML (bilingual content):**
```html
<h1 data-lang="en ltr">Nazar Nagi</h1>
<h1 data-lang="ar">نزار ناجي</h1>

<p data-lang="en ltr">I am a Computer Engineer...</p>
<p data-lang="ar">أنا مهندس حاسب...</p>
```

**JavaScript:**
```javascript
// User clicks English
$(".language-btn[data-language='en']").click(function() {
  switchLanguage('en');
  localStorage.setItem('lang', 'en');
});

// User clicks Arabic
$(".language-btn[data-language='ar']").click(function() {
  switchLanguage('ar');
  localStorage.setItem('lang', 'ar');
});

function switchLanguage(lang) {
  if (lang === 'en') {
    $("html").attr("lang", "en");
    $("html").attr("dir", "ltr");  // Left-to-right
    
    // Show English, hide Arabic
    $("[data-lang='en'], [data-lang='en ltr']").show();
    $("[data-lang='ar']").hide();
  } else {
    $("html").attr("lang", "ar");
    $("html").attr("dir", "rtl");  // Right-to-left!
    
    // Show Arabic, hide English
    $("[data-lang='ar']").show();
    $("[data-lang='en'], [data-lang='en ltr']").hide();
  }
}
```

**CSS for RTL:**
```css
body.w3-rtl {
  direction: rtl;
  text-align: right;
}

body.w3-ltr {
  direction: ltr;
  text-align: left;
}
```

**Flow:**
1. User clicks Arabic button
2. Function sets `dir="rtl"` on HTML
3. CSS `body.w3-rtl` activates
4. Text aligns right, direction reverses
5. All Arabic elements show, English hide
6. Preference saved in localStorage

### 8.4 Example 4: Form Validation

**HTML:**
```html
<input id="email" type="email" name="email" required>
```

**Browser Validation (HTML5):**
- User types anything
- Browser checks `type="email"` - must be valid email format
- If invalid: "Please match requested format"
- If valid: submit allowed

**Server Validation (PHP):**
```php
$validated = $request->validate([
  'email' => 'required|email|max:255',
]);
```

**Layers of validation:**
1. HTML5 (browser) - quick feedback
2. JavaScript - custom rules
3. PHP (server) - final check before saving

**Why multiple layers?**
- HTML5: User can disable JavaScript maliciously
- PHP: Ultimate truth - data always validated server-side
- Security: Never trust client-side validation alone

### 8.5 Example 5: Progress Bars

**JavaScript (setting widths):**
```javascript
const skills = [
  { label: "Go", level: 95 },
  { label: "JavaScript", level: 90 },
  { label: "PHP", level: 85 },
];

skills.forEach(skill => {
  const bar = `
    <div class="skill-item">
      <div class="skill-label">
        <span>${skill.label}</span>
        <span>${skill.level}%</span>
      </div>
      <div class="skill-bar">
        <div class="skill-progress" style="width: ${skill.level}%"></div>
      </div>
    </div>
  `;
});
```

**CSS (styling):**
```css
.skill-bar {
  height: 20px;
  background-color: #ddd;
  border: 2px solid var(--color-primary);
  overflow: hidden;
}

.skill-progress {
  height: 100%;
  background: linear-gradient(90deg, #088395, #7ab2b2);
  transition: width 0.5s ease;
}
```

**Visual result:**
```
Go           95%
████████████████████░ 95%

JavaScript   90%
██████████████████░░░ 90%

PHP          85%
█████████████████░░░░ 85%

Gradient color transitions from medium teal to light teal
```

---

## Key Takeaways

### Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         BROWSER (Client)                     │
│                                                               │
│  ┌────────────────┐   ┌──────────────┐   ┌──────────────┐  │
│  │      HTML      │   │      CSS     │   │ JavaScript   │  │
│  │  (Structure)   │   │   (Design)   │   │ (Behavior)   │  │
│  │                │   │              │   │              │  │
│  │ main.html      │   │ style.css    │   │ main.js      │  │
│  │ (264 lines)    │   │ (969 lines)  │   │ (342 lines)  │  │
│  └────────────────┘   └──────────────┘   └──────────────┘  │
│           ↓                    ↓                    ↓         │
│  Renders content      Styles everything      Handles events │
│  Semantic structure   Colors, animations     AJAX requests  │
│  Form inputs          Responsive design      DOM manipulation
│                       Dark/Light modes       Language switch │
│                                                               │
│                    localStorage (Preferences)                │
│                                                               │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTP/AJAX
                               ↓
┌──────────────────────────────────────────────────────────────┐
│                      SERVER (Backend)                         │
│                                                               │
│  ┌──────────────────┐   ┌──────────────┐   ┌──────────────┐ │
│  │   Routes/URLs    │   │  Controllers │   │   Models     │ │
│  │                  │   │              │   │              │ │
│  │ /api/contact     │→  │ Validation   │→  │ Contact.php  │ │
│  │ POST request     │   │ Processing   │   │ Query builder│ │
│  │                  │   │ Business     │   │              │ │
│  └──────────────────┘   │ logic        │   └──────────────┘ │
│                         │ Send email   │           │         │
│                         └──────────────┘           │         │
│                                                    ↓         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              DATABASE (Data Persistence)              │   │
│  │                                                        │   │
│  │  Contacts Table:                                       │   │
│  │  ┌──┬────────┬────────┬──────────┬────┬──────┬──────┐ │   │
│  │  │id│fstname │lstname │email     │subj│mesg  │date  │ │   │
│  │  ├──┼────────┼────────┼──────────┼────┼──────┼──────┤ │   │
│  │  │1 │John    │Doe     │j@ex.com  │Q   │text..│2/27  │ │   │
│  │  │2 │Jane    │Smith   │j@ex.com  │Collab│txt...│2/27│ │   │
│  │  └──┴────────┴────────┴──────────┴────┴──────┴──────┘ │   │
│  │                                                        │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└──────────────────────────────────────────────────────────────┘

DOCKER CONTAINER (Everything runs isolated):
- PHP 8.1 with Apache (runs backend code)
- MySQL (stores database)
- All dependencies pre-installed
- Reproducible across machines
```

### The Complete Flow

1. User views portfolio (HTML loaded in browser)
2. CSS styles everything, JavaScript makes it interactive
3. User can switch language (data-lang attributes control visibility)
4. User can toggle dark mode (CSS variables change)
5. User fills contact form
6. JavaScript sends form data to server (AJAX)
7. Server validates data (PHP)
8. Server saves to database (SQL)
9. Server sends success response (JSON)
10. JavaScript shows success message
11. Form clears, user sees result without page reload

### Security Principles Applied

- **Validation on both sides** - HTML5 + PHP
- **Database prepared statements** - prevent SQL injection
- **Sanitization** - clean user input
- **Secrets in .env** - not in code
- **Timeouts** - prevent abuse
- **Whitelisting** - only expected fields saved

### Performance Optimizations

- **CDN for libraries** - Bootstrap, Chart.js, Leaflet
- **CSS variables** - single place to change colors
- **Responsive images** - scale for device
- **Lazy loading** - images load when needed
- **Database indexing** - fast searches
- **Caching** - localStorage for preferences

---

## Summary for Study

This stack represents **modern full-stack web development**:

**Frontend (What user sees & interacts with):**
- HTML: Structure and semantic meaning
- CSS: Visual design, animations, responsiveness
- JavaScript: Interactivity, form handling, AJAX

**Backend (Server logic):**
- PHP/Laravel: Processes requests, validates data
- Controllers: Business logic
- Models: Database interaction

**Database:**
- MySQL: Persistent data storage
- Structured tables: Organized data

**DevOps:**
- Docker: Reproducible environment
- Compose: Multi-container orchestration

**Key Principle**: Each layer has a job, and they communicate through well-defined protocols (HTTP, JSON, SQL).

**To master this stack:**
1. ✓ Understand HTML structure (semantic elements)
2. ✓ Learn CSS (variables, flexbox, grid, media queries)
3. ✓ Master JavaScript (DOM, events, AJAX)
4. ✓ Study PHP/Laravel (routing, validation, models)
5. ✓ Understand databases (schemas, queries, relationships)
6. ✓ Learn DevOps basics (Docker, environments)

This portfolio project demonstrates all these concepts working together!
