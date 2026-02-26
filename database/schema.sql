-- 1. THE "FILESYSTEM" (Your Portfolio Items)
CREATE TABLE projects (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(50) NOT NULL UNIQUE,  
    name VARCHAR(100) NOT NULL,        
    description TEXT NOT NULL,         -- Show content in command like "cat file-name"
    tech_stack VARCHAR(255),           -- 'PHP, Postgresql, JS'
    github_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. THE "SYSTEM" (Configuration for the Terminal)
CREATE TABLE terminal_settings (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    key_name VARCHAR(50) UNIQUE,       -- e.g., 'welcome_message', 'prompt_style'
    value TEXT,                        -- e.g., 'Welcome to NazarOS v1.0'
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. THE "LOGS" (To show you are monitoring traffic)
CREATE TABLE command_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    command_typed VARCHAR(255),        -- What the visitor typed
    ip_address VARCHAR(45),            -- Visitor IP
    status_code INT,                   -- 200 (Found), 404 (Command not found)
    execution_time_ms FLOAT,           -- How fast Go processed it (Flex!)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. CERTIFICATIONS (Professional achievements and credentials)
CREATE TABLE certifications (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,       -- e.g., 'AWS Solutions Architect'
    issuer VARCHAR(255),               -- e.g., 'Amazon Web Services'
    description TEXT,                  -- Details about the certification
    url VARCHAR(255),                  -- Link to verify or view the certification
    issue_date DATE,                   -- When the certification was issued
    expiry_date DATE,                  -- When it expires (nullable if no expiry)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 5. ADMIN (Admin user account with encrypted password)
CREATE TABLE admin (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,   -- Admin username
    email VARCHAR(255) NOT NULL UNIQUE,      -- Admin email
    password VARCHAR(255) NOT NULL,          -- Encrypted/hashed password
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 6. SCHEDULE (Schedule containers for organizing tasks)
CREATE TABLE schedule (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,        -- e.g., 'Daily Tasks', 'Weekly Goals'
    description TEXT,                  -- Details about this schedule
    admin_id INT UNSIGNED NOT NULL,    -- Associated admin user
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (admin_id) REFERENCES admin(id) ON DELETE CASCADE
);

-- 7. TASKS (Individual tasks within a schedule)
CREATE TABLE tasks (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    schedule_id BIGINT UNSIGNED NOT NULL,    -- Related schedule
    title VARCHAR(255) NOT NULL,             -- Task name
    description TEXT,                        -- Task details
    status ENUM('pending', 'done', 'cancelled') DEFAULT 'pending',  -- Task status
    priority VARCHAR(50),                    -- e.g., 'low', 'medium', 'high'
    due_date DATETIME,                       -- When the task is due
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (schedule_id) REFERENCES schedule(id) ON DELETE CASCADE
);

-- 8. MAILBOX (Contact form submissions from website visitors)
CREATE TABLE mailbox (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    firstName VARCHAR(100) NOT NULL,         -- First name of the sender
    lastName VARCHAR(100) NOT NULL,          -- Last name of the sender
    email VARCHAR(255) NOT NULL,             -- Email address to reply to
    subject VARCHAR(255) NOT NULL,           -- Email subject
    message TEXT NOT NULL,                   -- The message content
    admin_id INT UNSIGNED,                   -- Assigned to admin (nullable if unassigned)
    is_read BOOLEAN DEFAULT FALSE,           -- Whether the admin has read it
    is_replied BOOLEAN DEFAULT FALSE,        -- Whether the admin has replied
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (admin_id) REFERENCES admin(id) ON DELETE SET NULL
);