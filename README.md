# Terminal-Website Portfolio

A modern, responsive portfolio website featuring a retro aesthetic with teal color scheme, dark/light mode toggle, and an interactive terminal interface. Built as a full-stack web development practice project.

## 🌟 Features

### Frontend
- **Responsive Design**: Bootstrap 5 integration with custom retro styling
- **Dark/Light Mode**: Interactive theme switcher with localStorage persistence
- **Sticky Navigation**: Smooth scrolling header that stays visible
- **Interactive Map**: Leaflet + OpenStreetMap integration for location display
- **Terminal Interface**: Browser-based CLI portfolio experience (terminal.html)
- **Retro Aesthetic**: Custom teal color scheme with borders and box shadows

### Technologies Used
- **HTML5 & CSS3**: Semantic markup and modern styling
- **JavaScript & jQuery**: DOM manipulation and event handling
- **Bootstrap 5**: Responsive grid system and utilities
- **Leaflet.js**: Interactive map integration
- **Xterm.js**: Terminal emulation (for CLI interface)

### Backend & DevOps
- **Go (Golang)**: Backend API service
- **PHP (Laravel)**: Alternative backend service
- **MySQL**: Database management
- **Docker**: Containerized development environment
- **Docker Compose**: Multi-container orchestration

## 📁 Project Structure

```
Terminal-Website/
├── public/                 # Frontend files
│   ├── main.html          # Main portfolio page
│   ├── terminal.html      # Terminal CLI interface
│   ├── css/               # Stylesheets
│   ├── js/                # JavaScript files
│   └── assets/            # Images and documents
├── backend-go/            # Go backend service
├── backend-php/           # PHP/Laravel backend
├── database/              # SQL schemas and migrations
└── docker-compose.yml     # Docker configuration
```

## 🚀 Quick Start

### Using Docker (Recommended)
```bash
docker-compose up -d
```

### Manual Setup
1. Clone the repository
2. Install dependencies: `npm install`
3. Configure database in `.env`
4. Open `public/main.html` in browser

## 🎨 Features Overview

### Main Portfolio (main.html)
- Home section with introduction
- About section
- Projects showcase grid
- Skills display
- Contact information
- Interactive location map

### Terminal Interface (terminal.html)
- Command-line interface in browser
- Portfolio navigation through CLI commands
- Linux terminal aesthetic

## 🎯 Project Goals

This is a co-op training project with a 7-day deadline, designed to practice and demonstrate proficiency across the full web development stack:
- Frontend: HTML, CSS, JavaScript, jQuery
- Backend: Go, PHP (Laravel)
- Database: MySQL
- DevOps: Docker containerization
- Modern development practices and responsive design

## 📝 Version History

### Version 1.0 (Current)
- Initial portfolio website release
- Bootstrap 5 integration
- Dark/Light mode functionality
- Leaflet map integration
- Responsive design implementation
- Docker containerization setup

## 👤 Author

**Nazar Nagi**  
Computer Engineer | Developer | IT

---

*A comprehensive web development practice project showcasing full-stack capabilities.*
