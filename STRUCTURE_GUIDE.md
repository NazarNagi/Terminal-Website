# Laravel Directory Structure Guide

## Project Structure After Reorganization

```
Terminal-Website/
├── app/                              # Application code
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── ContactController.php # Handles contact form submissions
│   │   └── Kernel.php                # HTTP middleware config
│   ├── Models/
│   │   └── Contact.php               # Contact submission model
│   ├── Mail/
│   │   └── ContactEmail.php          # Email class for notifications
│   └── Exceptions/                   # Custom exceptions
│
├── routes/
│   ├── api.php                       # API routes (POST /api/contact, etc.)
│   ├── web.php                       # Web routes (frontend views)
│   └── console.php                   # Artisan commands
│
├── resources/
│   └── views/
│       └── emails/
│           └── contact.blade.php     # Email template
│
├── database/
│   ├── migrations/
│   │   └── 2024_02_26_000000_create_contacts_table.php  # Schema definition
│   ├── seeders/                      # Data seeding
│   ├── schema.sql                    # Reference SQL schema
│   └── factories/                    # Model factories for testing
│
├── config/
│   ├── mail.php                      # Mail configuration
│   ├── database.php                  # Database configuration
│   └── app.php                       # App configuration
│
├── public/                           # Frontend files (static assets)
│   ├── main.html                     # Main portfolio page
│   ├── terminal.html                 # Terminal interface
│   ├── login.html                    # Login page
│   ├── css/                          # Stylesheets
│   ├── js/                           # JavaScript files
│   └── assets/                       # Images, documents, etc.
│
├── storage/                          # Logs, cache, uploads
│   ├── logs/                         # Application logs
│   └── framework/                    # Framework cache
│
├── bootstrap/
│   └── cache/                        # Bootstrap cache files
│
├── tests/                            # PHPUnit tests
│   ├── Feature/                      # Feature tests
│   └── Unit/                         # Unit tests
│
├── .env                              # Environment variables (local config)
├── .env.example                      # Example environment file (for reference)
├── composer.json                     # PHP dependencies
├── composer.lock                     # Locked dependency versions
├── Dockerfile                        # Docker image configuration
├── docker-compose.yml                # Multi-container setup
├── artisan                           # Laravel CLI commands
├── package.json                      # npm dependencies
├── LARAVEL_CONTACT_GUIDE.md         # Implementation guide
├── REQUIREMENTS.md                   # Project requirements
├── README.md                         # Project documentation
└── Terminal-TASKS.md                # Development tasks
```

## What Each Directory Does

### App/
- **Controllers/**: Handles incoming requests and returns responses
- **Models/**: Represents database tables (ORM)
- **Mail/**: Email notification classes

### Routes/
- **api.php**: RESTful API endpoints (e.g., POST /api/contact)
- **web.php**: Web page routes (serves HTML files)

### Resources/
- **views/**: Blade templates (can use PHP logic)
- **emails/**: Email templates

### Database/
- **migrations/**: Version control for database schema
- **seeders/**: Populate database with initial data

### Config/
- All configuration files (mail, database, caching, etc.)

### Public/
- Static files (HTML, CSS, JS, images)
- Served directly to users

## Key Laravel Concepts

### Controllers
Files in `app/Http/Controllers/` handle business logic:
- Validate input
- Process requests
- Return responses (JSON, views, etc.)

### Models
Files in `app/Models/` represent database records:
- Define table structure
- Handle relationships
- Provide ORM methods

### Routes
Define URL endpoints and which controller handles them:
- `routes/api.php` for API endpoints
- `routes/web.php` for web pages

### Migrations
Version control for database schema:
- Create tables
- Add columns
- Define relationships

### Mail
Send emails from your application:
- `app/Mail/` contains mailable classes
- `resources/views/emails/` contains templates
- Configured in `config/mail.php`

## Running Laravel Commands

```bash
# Run migrations (create database tables)
php artisan migrate

# Create a new controller
php artisan make:controller YourController

# Create a new model
php artisan make:model YourModel

# Create a migration
php artisan make:migration create_table_name

# Clear all caches
php artisan cache:clear
```

## Files to Keep in Mind

- **.env**: Store secrets and configuration (don't commit to Git)
- **composer.json**: PHP package dependencies
- **Dockerfile**: Docker image definition
- **docker-compose.yml**: Multi-container orchestration
