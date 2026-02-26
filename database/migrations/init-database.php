<?php
/**
 * DATABASE INITIALIZATION GUIDE
 * How to Set Up MySQL Database Using Existing schema.sql
 * 
 * This file explains the process without giving direct code.
 * Follow the concepts and implement step-by-step.
 */

/*
================================================================================
OVERVIEW: Database Initialization Strategy
================================================================================

Your setup has 3 main options:

OPTION 1: Docker Automatically Runs schema.sql (RECOMMENDED ✅)
├─ Pros: Automatic, no code needed, database ready on startup
├─ Cons: Need to put schema.sql in right location
└─ Effort: 5 minutes

OPTION 2: Laravel Migration (Professional ⭐)
├─ Pros: Version-controlled, reversible, Laravel integrated
├─ Cons: Need to write migration file
└─ Effort: 30 minutes

OPTION 3: PHP Script (Simple but Manual)
├─ Pros: Quick to write
├─ Cons: Manual trigger, not Laravel-managed
└─ Effort: 15 minutes

================================================================================
OPTION 1: Docker Auto-Initialization (RECOMMENDED)
================================================================================

CONCEPT: Docker MySQL can automatically run .sql files on first startup

WHAT HAPPENS:
1. Docker MySQL starts
2. Looks for /docker-entrypoint-initdb.d/ folder
3. Finds all .sql files in that folder
4. Executes them in alphabetical order
5. Database is already set up with all tables!

HOW TO SET UP:

Step 1: Modify docker-compose.yml
└─ Add volume mount to database service:
   volumes:
     - mysql-data:/var/lib/mysql
     - ./database/schema.sql:/docker-entrypoint-initdb.d/01-schema.sql
   
   Explanation:
   - Left side = your local file path (./database/schema.sql)
   - Right side = path inside Docker container
   - /docker-entrypoint-initdb.d/ = special folder MySQL watches
   - 01-schema.sql = numbered prefix ensures execution order
   - .d suffix means "directory" convention

Step 2: Restart Docker
└─ Run: docker-compose down && docker-compose up
└─ Docker sees schema.sql, runs it automatically
└─ All tables created!

Step 3: Verify
└─ Connect to database: mysql -h localhost -u nazarnagi -p terminalwebsite
└─ Show tables: SHOW TABLES;
└─ Verify you see: projects, mailbox, admin, etc.

ADVANTAGES:
✅ No code to write
✅ Automatic on container startup
✅ Database always ready
✅ Fresh database on docker-compose down → up

================================================================================
OPTION 2: Laravel Migration (Using Existing Schema)
================================================================================

CONCEPT: Laravel migrations are version-controlled database changes

WHY USE MIGRATIONS:
- Track database changes in git
- Can rollback changes
- Can run migrations in different environments
- Professional approach
- Part of Laravel ecosystem

STRUCTURE:
database/migrations/
├─ 2024_02_26_000000_create_projects_table.php
├─ 2024_02_26_000001_create_mailbox_table.php
├─ 2024_02_26_000002_create_admin_table.php
└─ etc...

HOW LARAVEL MIGRATIONS WORK:

Each migration file contains two methods:

```
class CreateProjectsTable extends Migration
{
    public function up()      // Run when migrating forward
    {
        // SQL: CREATE TABLE projects (...)
    }
    
    public function down()    // Run when rolling back
    {
        // SQL: DROP TABLE projects
    }
}
```

STEPS TO CREATE MIGRATIONS FROM schema.sql:

Step 1: Create Migration Files
└─ File naming: YYYY_MM_DD_HHMMSS_create_table_name_table.php
└─ Example: 2024_02_26_000000_create_projects_table.php
└─ Use timestamp to ensure correct order

Step 2: In Each Migration File
├─ Copy relevant CREATE TABLE SQL from schema.sql
├─ Wrap it in Laravel's Schema::create() method
└─ Translate SQL to Laravel's table builder syntax
   
   TRANSLATION EXAMPLE:
   
   SQL:
   ├─ CREATE TABLE projects (
   │  ├─ id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY
   │  ├─ name VARCHAR(100) NOT NULL
   │  └─ etc...
   │  );
   
   Laravel equivalent:
   ├─ $table->id()  // Auto-increment primary key
   ├─ $table->string('name', 100)  // VARCHAR(100)
   └─ etc...

Step 3: Create Foreign Keys
└─ Foreign keys must be created AFTER referenced tables
└─ Use separate migration for FK constraints
└─ Example:
   - 01: Create admin table (referenced)
   - 02: Create schedule table (references admin)
   - 03: Create tasks table (references schedule)

Step 4: Run Migrations
└─ Command: php artisan migrate
└─ Laravel runs all migrations in order
└─ Creates all tables with correct relationships

ADVANTAGES:
✅ Version-controlled (git tracks changes)
✅ Can roll back (php artisan migrate:rollback)
✅ Professional approach
✅ Laravel integrated
❌ More code to write
❌ Need to learn Laravel migration syntax

================================================================================
OPTION 3: PHP Script for Manual Initialization
================================================================================

CONCEPT: Simple PHP script that connects and runs SQL

FILE LOCATION:
└─ database/migrations/init-database.php (THIS FILE)

STRUCTURE:

```php
<?php

// 1. CONNECT TO DATABASE
├─ Create PDO or MySQLi connection
├─ Use environment variables for credentials
├─ Try-catch for connection errors

// 2. READ schema.sql
├─ Open file: file_get_contents('schema.sql')
├─ Split by semicolons to separate statements
├─ Remove empty lines and comments

// 3. EXECUTE EACH STATEMENT
├─ Loop through SQL statements
├─ exec() or query() each one
├─ Handle errors for each

// 4. LOG RESULTS
├─ Print: "Table 'projects' created successfully"
├─ Record any errors
└─ Show completion message
```

CONCEPTS TO IMPLEMENT:

// 1. Get Database Credentials (from environment or .env)
├─ DB_HOST = localhost or database (in Docker)
├─ DB_USER = nazarnagi
├─ DB_PASSWORD = admisn0617*
├─ DB_NAME = terminalwebsite

// 2. Connect to MySQL
├─ Use PDO for safety
├─ Try-catch for errors
├─ Don't hardcode credentials!

// 3. Read schema.sql
├─ Use: $sql = file_get_contents(__DIR__ . '/../schema.sql');
├─ Split by ';' delimiter
├─ Filter empty statements

// 4. Execute SQL
├─ Loop through each statement
├─ exec() or prepare() and execute()
├─ Skip empty statements (no error thrown)

// 5. Error Handling
├─ Catch PDOException
├─ Log error message
├─ Continue with next statement (don't stop on first error)
├─ Show summary at end

ADVANTAGES:
✅ Simple and quick
✅ No Laravel knowledge needed
❌ Manual execution required
❌ Not version-controlled
❌ Harder to rollback

================================================================================
RECOMMENDED APPROACH (My Suggestion)
================================================================================

Use OPTION 1 + OPTION 2:

Step 1: Use Docker to initialize (OPTION 1)
└─ Modify docker-compose.yml to auto-run schema.sql
└─ Database ready immediately on docker-compose up
└─ 5 minutes setup

Step 2: Create Laravel Migrations anyway (OPTION 2)
└─ Copy existing schema.sql into migration files
└─ Commit migrations to git
└─ Good for version control and future changes
└─ 30 minutes one-time effort

RESULT:
✅ Database auto-initializes on Docker startup
✅ Migrations tracked in git
✅ Can rollback changes
✅ Professional setup
✅ Future developers can understand schema

================================================================================
QUICK START (5-MINUTE SETUP)
================================================================================

IF YOU WANT DATABASE RUNNING RIGHT NOW:

1. Edit docker-compose.yml
   └─ Add to "database" service "volumes" section:
      - ./database/schema.sql:/docker-entrypoint-initdb.d/01-schema.sql

2. Restart Docker
   └─ docker-compose down
   └─ docker-compose up

3. Done! All tables created automatically

================================================================================
THE MAILBOX TABLE (For Your Contact Form)
================================================================================

From schema.sql, your contact form uses:

CREATE TABLE mailbox (
    id                      - Unique ID
    firstName               - From form input
    lastName                - From form input
    email                   - From form input
    subject                 - From form input
    message                 - From form input
    admin_id                - Who it's assigned to (nullable)
    is_read                 - Has admin read it?
    is_replied              - Has admin replied?
    created_at              - When submitted
    updated_at              - When last modified
);

YOUR CONTACT FLOW:

Frontend (HTML form)
    ↓ POST to /api/contact (endpoint)
PHP/Laravel Controller
    ├─ Validate form data
    ├─ Create new Mailbox record
    │  ├─ INSERT INTO mailbox (firstName, lastName, email, subject, message)
    │  └─ VALUES (?, ?, ?, ?, ?)
    └─ Return JSON response
MySQL Database
    └─ Stores in mailbox table

LATER:
Admin can view mailbox table to see all contact submissions
Can mark as read/replied

================================================================================
IMPLEMENTATION CHECKLIST
================================================================================

□ Decide which option to use (recommend: OPTION 1 + OPTION 2)

□ OPTION 1: Docker Auto-Init
  □ Modify docker-compose.yml
  □ Add volume mount for schema.sql
  □ Run docker-compose down && up
  □ Verify tables exist

□ OPTION 2: Laravel Migrations (optional but recommended)
  □ Create 2024_02_26_000001_create_projects_table.php
  □ Create 2024_02_26_000002_create_mailbox_table.php
  □ Create 2024_02_26_000003_create_admin_table.php
  □ Run: php artisan migrate
  □ Verify with: SHOW TABLES;

□ Contact Form Backend
  □ Create POST /api/contact endpoint
  □ Validate form input
  □ INSERT into mailbox table
  □ Return success/error JSON

□ Test
  □ Submit contact form
  □ Check mailbox table has new record
  □ Verify all fields saved correctly

================================================================================
ENVIRONMENT VARIABLES (Important!)
================================================================================

Never hardcode database credentials!

Create .env file:
DB_HOST=database
DB_PORT=3306
DB_DATABASE=terminalwebsite
DB_USERNAME=nazarnagi
DB_PASSWORD=admisn0617*

Access in PHP:
$host = $_ENV['DB_HOST'] ?? 'localhost';
$user = $_ENV['DB_USERNAME'];
$pass = $_ENV['DB_PASSWORD'];
$dbname = $_ENV['DB_DATABASE'];

Access in Laravel:
env('DB_HOST')
env('DB_USERNAME')
env('DB_PASSWORD')
env('DB_DATABASE')

================================================================================
NEXT STEPS
================================================================================

1. Try OPTION 1 first (5 minutes)
   └─ Get database working with Docker

2. Then implement contact form backend
   └─ Create endpoint that saves to mailbox table

3. Optional: Set up OPTION 2 (migrations)
   └─ For professional version control

Questions?
- ls database/  (see what files exist)
- cat database/schema.sql  (review your schema)
- docker-compose ps  (check container status)
- docker exec -it database mysql -u nazarnagi -p terminalwebsite  (connect to DB)

Recommended: Start with OPTION 1 right now! 🚀
*/
?>
