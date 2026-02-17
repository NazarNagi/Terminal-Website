-- 1. THE "FILESYSTEM" (Your Portfolio Items)
CREATE TABLE projects (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(50) NOT NULL UNIQUE,  -- e.g., 'wujhatrip' (typed by user)
    name VARCHAR(100) NOT NULL,        -- e.g., 'WujhaTrip App'
    description TEXT NOT NULL,         -- The content shown when 'cat wujhatrip' is typed
    tech_stack VARCHAR(255),           -- e.g., 'PHP, MySQL, JS'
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