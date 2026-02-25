# Portfolio Website Project Requirements

**Last Updated:** Version 1.4 - February 25, 2026

## 📊 Progress Summary

| Category                | Total Items | Completed | In Progress | Not Started |
|----------               |-------------|-----------|-------------|-------------|
| **HTML Structure**      | 30+         | 14        | 5           | 11+         |
| **CSS & Bootstrap**     | 25+         | 20        | 2           | 3+          |
| **JavaScript & jQuery** | 30+         | 19        | 2           | 9+          |
| **Language Support**    | 10+         | 6         | 1           | 3+          |
| **APIs & Backend**      | 8+          | 1         | 0           | 7+          |
| **Overall Progress**    | **~103**    | **63**    | **10**      | **33+**     |

**Completion Rate:** ~61% ✅ | **In Progress:** ~10% 🚧 | **Remaining:** ~29% ❌

---

## Project Overview
This is a co-op training project with a 7-day deadline to practice HTML, CSS, JavaScript, jQuery, AJAX, Go, PHP (Laravel), MySQL, and Docker for full-stack web development.

**Project Type:** Single Page Application (SPA) - All content on one scrollable page with smooth section navigation.

**Main Goals:**
1. Combine multiple technologies (frontend, backend, database, DevOps)
2. Create interactive and responsive design
3. Support Dark/Light mode
4. Support Arabic/English languages with RTL/LTR
5. Deploy live demo online

**Submission Requirements:**
- [x] Upload to GitHub repository with detailed README.md
- [x] Include project structure explanation
- [x] Deploy live demo (GitHub Pages or Netlify)
- [ ] Working features without console errors

---

## 1. HTML Structure Requirements

### Core HTML Elements
- [x] **Semantic HTML5 Elements** - v1.0
  - [x] `<header>` - Header section implemented
  - [x] `<nav>` - Navigation implemented
  - [x] `<section>` - Multiple sections (Home, About, Projects, Skills, Contact, Map)
  - [ ] `<article>` - Not yet implemented
  - [x] `<footer>` - Footer implemented
  - [ ] `<aside>` - Not yet implemented

### Page Sections

#### Header/Navbar
- [x] **Logo** - v1.0 (Image with alt text)
- [x] **Navigation Links** - v1.0 (Home, About, Skills, Projects, Contact)
- [x] **Theme Toggle** - v1.0 (Dark/Light mode switcher)
- [x] **Language Switcher** - v1.1 (AR/EN with dropdown, RTL/LTR support)

#### Hero Section
- [ ] **Personal Image** - Content placeholder only
- [ ] **Alt Text for Images** - Needs completion
- [ ] **Headings (h1, h2)** - Partially implemented
- [ ] **Description Paragraph** - Placeholder only

#### About Me Section
- [x] **Section Structure** - v1.0
- [x] **Profile Picture** - v1.4 (Added profile image with proper styling)
- [ ] **Table for Information** - Not implemented (currently just text)
- [x] **About Content Structure** - v1.4 (Separated profile-picture and about-content divs)
- [ ] **Detailed Content** - Placeholder only

#### Skills Section
- [x] **Section Structure** - v1.0
- [ ] **Unordered List** - Not implemented
- [ ] **Bootstrap Progress Bars** - Not implemented
- [ ] **Skills Content** - Placeholder only

#### Projects Section
- [x] **Section Structure** - v1.0
- [x] **Projects Grid Container** - v1.0 (Bootstrap .row class)
- [ ] **Multiple Project Cards** - Not implemented
- [ ] **Project Images** - Not implemented
- [ ] **Project Descriptions** - Not implemented
- [ ] **Project Links** - Not implemented

#### Contact Section
- [x] **Section Structure** - v1.0
- [ ] **Contact Form** - Not implemented
  - [ ] Name input
  - [ ] Email input
  - [ ] Message textarea
  - [ ] Submit button
- [ ] **Form Validation** - Not implemented

#### Footer
- [x] **Footer Structure** - v1.0
- [x] **Copyright Text** - v1.0 (Dynamic year via JavaScript)
- [x] **Social Media Links** - v1.3 (GitHub, LinkedIn, Twitter, Instagram with icons)
- [x] **Social Media Icons** - v1.3 (Font Awesome icons with hover effects)
- [x] **Contact Information** - v1.3 (Email section in footer)
- [x] **Tech Stack Display** - v1.3 (Tools/languages used)
- [x] **Back to Top Button** - v1.3 (Fixed position, smooth scroll)
- [x] **Bilingual Footer** - v1.3 (English and Arabic text)

### Additional Elements
- [x] **Map Integration** - v1.3 (Leaflet + OpenStreetMap with location marker, responsive square layout)
- [x] **Map Layout** - v1.3 (Square map with 2-column grid, content beside map)
- [x] **Map Content Area** - v1.3 (Location info, university details, collaboration message)

### Accessibility
- [x] **lang Attribute** - v1.0 (set to "en")
- [ ] **aria-label Attributes** - Not implemented
- [x] **alt Attributes** - Partial (logo has alt, needs more)
- [ ] **RTL/LTR Support with dir Attribute** - Not implemented
  - [ ] `dir="rtl"` for Arabic
  - [ ] `dir="ltr"` for English
  - [ ] Dynamic switching based on language selection

---

## 2. CSS + Bootstrap Requirements

### Bootstrap Integration ✅
- [x] **Bootstrap 5 CDN** - v1.0
- [x] **Grid System** - v1.0
  - [x] `.container` class
  - [x] `.row` class
  - [x] `.col-*` classes ready for use
- [x] **Components Used** - v1.0
  - [x] Navigation (.nav, .nav-item, .nav-link)
  - [ ] Cards - Not yet implemented
  - [ ] Modals - Not yet implemented
  - [ ] Buttons - Partial (custom buttons)
  - [ ] Forms - Not yet implemented
  - [ ] Alerts - Not yet implemented
- [x] **Utilities** - v1.0
  - [x] Spacing (.py-5, .mb-4, .m-3)
  - [x] Colors (using custom CSS variables)
  - [x] Shadows (custom box-shadows)

### CSS Custom Styling ✅

#### Layout
- [x] **Flexbox** - v1.0
  - [x] Header layout (d-flex, justify-content-between, align-items-center)
  - [x] Branding section (flex with wrap)
- [x] **Grid Layout** - v1.3
  - [x] Bootstrap grid ready
  - [x] Social media grid layout
  - [x] Map and content grid layout (2-column, responsive)
- [x] **Box Sizing** - v1.4 (Global box-sizing: border-box for consistent sizing)

#### Responsive Design
- [x] **Mobile-First Approach** - v1.0
- [x] **Media Queries** - v1.4
  - [x] Desktop breakpoint (1440px and above with 1000vh width)
  - [x] Extra-large breakpoint (1024px)
  - [x] Tablet breakpoint (768px with 1000vh width)
  - [x] Small tablet/landscape breakpoint (576-767px)
  - [x] Mobile breakpoint (480px and below with 1000vh width)
- [x] **Full-Width Sections** - v1.4 (1000vh width for consistent full-screen appearance)
- [x] **Responsive Classes** - v1.0 (Bootstrap utilities)

#### Animations & Transitions
- [x] **Hover Effects** - v1.0
  - [x] Navigation links hover (color change)
  - [x] Mode buttons hover (background change)
- [ ] **Fade-in Effects** - Not implemented
- [ ] **Scale on Hover** - Not implemented
- [x] **CSS Transitions** - v1.0 (background-color transition on buttons)

#### CSS Variables
- [x] **Color Variables** - v1.0
  - [x] `--color-primary: #09637E`
  - [x] `--color-secondary: #088395`
  - [x] `--color-accent: #7AB2B2`
  - [x] `--color-background: #EBF4F6`
- [x] **Dark Mode Variables** - v1.0
  - [x] Override colors for dark mode

#### Typography & Icons
- [x] **Custom Fonts** - v1.0 (Courier New, Courier, monospace)
- [ ] **Google Fonts** - Not implemented
- [x] **Font Awesome Icons** - v1.3 (Social media icons in footer)
- [ ] **Cairo Font for Arabic** - Not implemented (no Arabic font yet)
- [x] **SVG Icons** - v1.0 (Light/Dark mode icons)

### Dark/Light Mode ✅
- [x] **Dark Mode Class** - v1.0 (body.dark-mode)
- [x] **CSS Variables Override** - v1.0
  - [x] Light mode colors
  - [x] Dark mode colors (#0d1b2a background, #a8d5d5 primary)
- [x] **Color Override for Elements** - v1.0 (all elements use CSS variables)

---

## 3. JavaScript + jQuery Requirements

### DOM Manipulation ✅
- [x] **Content Changes** - v1.0
  - [x] Dynamic copyright year
  - [x] Toggle dark mode class
- [ ] **Hide/Show Content** - Partial (dropdown menu)
- [x] **Class Manipulation** - v1.0 (addClass, removeClass, toggleClass)

### Events ✅
- [x] **Click Events** - v1.0
  - [x] Brightness toggle button
  - [x] Mode selection buttons
  - [x] Document click (close dropdown)
  - [x] Back to top button click
- [ ] **Submit Events** - Not implemented (no form yet)
- [x] **Scroll Events** - v1.3
  - [x] Sticky navbar (CSS only, not JS)
  - [x] Back to top button visibility on scroll
  - [ ] Fade-in on scroll

### Loops & Conditions
- [x] **Conditional Statements** - v1.0 (if/else for dark mode)
- [ ] **Loop for Arrays** - Not implemented (no project/skill arrays yet)

### Functions & Data Structures
- [x] **Functions** - v1.0 (DOM ready, click handlers)
- [ ] **Arrays** - Not implemented
- [ ] **Objects** - Not implemented
- [ ] **Dynamic Data Storage** - Not implemented (e.g., projects list)

### LocalStorage ✅
- [x] **Save Preferences** - v1.1
  - [x] Save Dark/Light mode preference
  - [x] Save language preference (EN/AR)
  - [x] Load saved preferences on page load

### Geolocation API ✅
- [x] **Browser Geolocation Support** - v1.2
  - [x] Check if geolocation is supported
  - [x] Request user's current position
  - [x] Handle permission denied errors
- [x] **Distance Calculation** - v1.2
  - [x] Haversine formula implementation
  - [x] Calculate distance between two coordinates in meters
- [x] **Location-Based Authentication** - v1.2
  - [x] Verify user location against target coordinates
  - [x] Set maximum allowed radius (1000m)
  - [x] Grant/deny access based on location
  - [x] Display error messages for denied access
  - [x] Callback functions for success/error handling

### Fetch/API
- [ ] **jQuery AJAX** - Not implemented
  - [ ] Load data without page reload
  - [ ] Handle success and error responses
  - [ ] Display external data dynamically
- [ ] **Fetch API** - Not implemented (modern alternative to AJAX)
- [ ] **External API Integration** - Not implemented
  - [ ] Weather API integration
  - [ ] Quotes API integration
  - [ ] Display fetched data in UI

### jQuery Specific ✅
- [x] **Selectors & Manipulation** - v1.0
  - [x] `$()` selector
  - [x] `.click()`
  - [x] `.data()`
  - [x] `.addClass()`, `.removeClass()`, `.toggleClass()`
  - [x] `.hasClass()`
  - [x] `.closest()`
  - [x] `.on('click', ...)` event binding
- [ ] **Smooth Scroll** - Not implemented (CSS smooth-scroll only)
  - [ ] `$('.nav-link').on('click', ...)` with smooth scrolling
- [x] **Animations** - Partial
  - [ ] `.fadeIn()` - Not implemented
  - [x] `.toggle()` - Used for dropdown (show class toggle)
  - [ ] `.slideToggle()` - Not implemented
- [ ] **AJAX** - Not implemented
  - [ ] `$.ajax()` method
  - [ ] Load external data
- [ ] **jQuery Plugins** - Not implemented
  - [ ] jQuery Validate for form validation
  - [ ] Other useful plugins

### Feature Implementations

#### Dark/Light Toggle ✅
- [x] **Add Class to Body** - v1.0
- [x] **Save to LocalStorage** - v1.0
- [x] **Load from LocalStorage** - v1.0
- [x] **Dropdown Menu** - v1.0
- [x] **Click Outside to Close** - v1.0

#### Language Switch ✅
- [x] **RTL/LTR Direction** - v1.1
  - [x] Change `dir="rtl"` for Arabic
  - [x] Change `dir="ltr"` for English
  - [x] Toggle direction dynamically with JavaScript
- [x] **lang Attribute Toggle** - v1.1
  - [x] Change `lang="ar"` for Arabic
  - [x] Change `lang="en"` for English
- [x] **data-lang Attributes** - v1.1
  - [x] Add language attributes to all text elements
  - [x] Show/hide content based on selected language
- [x] **Content Update via JavaScript** - v1.1
  - [x] Show/hide elements with data-lang="ar" or data-lang="en"
  - [x] Switch body class (w3-rtl / w3-ltr)
  - [x] Update on language button click
- [x] **LocalStorage for Language Preference** - v1.1
  - [x] Save selected language
  - [x] Load and apply on page load

#### Geolocation-Based Authentication ✅
- [x] **Terminal Login Command** - v1.2
  - [x] Hidden 'login' command in terminal
  - [x] Trigger location check on login attempt
- [x] **Location Verification** - v1.2
  - [x] Request user's geolocation
  - [x] Calculate distance from target coordinates
  - [x] Display "Checking your location..." message
  - [x] Grant access if within radius (1000m)
  - [x] Deny access if outside radius
- [x] **Error Handling** - v1.2
  - [x] Handle geolocation not supported
  - [x] Handle permission denied
  - [x] Display appropriate error messages in terminal
- [x] **Callback Architecture** - v1.2
  - [x] Success callback (opens login page)
  - [x] Error callback (shows denial message)
  - [x] Display element parameter for terminal output
  - [ ] Save selected language
  - [ ] Load on page refresh

---

## 4. Additional Support & Features

### Language Support (Detailed)
- [x] **RTL Support (Arabic)** - v1.1
  - [x] Right-to-left layout (dir="rtl" attribute)
  - [ ] Arabic font support (Google Fonts - Cairo)
  - [x] Proper text alignment (w3-rtl class)
- [x] **LTR Support (English)** - v1.1 (w3-ltr class)
- [x] **Language Toggle Button** - v1.1
  - [x] Button in header/navbar
  - [x] Dropdown with EN/AR options
- [x] **Data Attributes for Translation** - v1.1
  - [x] `data-lang="ar"` on Arabic content elements
  - [x] `data-lang="en"` on English content elements
  - [x] JavaScript to show/hide based on selected language
- [x] **LocalStorage Persistence** - v1.1
  - [x] Save language preference
  - [x] Auto-load saved language on page load
- [ ] **Font Support**
  - [x] English: Current monospace font OK
  - [ ] Arabic: Needs Google Font (Cairo or similar)

### Safety & Validation
- [ ] **HTML5 Form Validation** - Not implemented (no form yet)
- [ ] **JavaScript Validation** - Not implemented
- [x] **Avoid Inline Scripts** - v1.0 (scripts in separate file)
- [x] **Avoid Inline Styles** - v1.0 (CSS in separate file)

### Optional Features
- [ ] **To-Do List** - Not implemented
  - [ ] LocalStorage integration
  - [ ] Events for add/delete
- [ ] **Modal for Projects** - Not implemented
  - [ ] Bootstrap Modal
  - [ ] JavaScript trigger
- [ ] **Progress Bar for Skills** - Not implemented
  - [ ] CSS Animation
  - [ ] JS Timer

---

## 5. Assessment Criteria

### Topic Coverage
- [x] **HTML** - Partially covered (structure exists, content incomplete)
- [x] **CSS** - Well covered (Bootstrap + custom CSS + responsive)
- [x] **JavaScript** - Partially covered (DOM, events, localStorage)
- [x] **jQuery** - Well covered (selectors, events, manipulation)
- [ ] **AJAX** - Not implemented
- [ ] **Backend (Go)** - Not implemented in frontend
- [ ] **Backend (PHP/Laravel)** - Not implemented in frontend
- [ ] **MySQL** - Database exists, not integrated with frontend
- [x] **Docker** - Container setup exists

### Design Quality
- [x] **Modern Design** - v1.0 (retro-modern aesthetic)
- [x] **Clean Layout** - v1.0
- [x] **Responsive** - v1.0 (mobile, tablet, desktop breakpoints)
- [x] **Color Scheme** - v1.0 (teal theme with dark mode)
- [x] **Typography** - v1.0 (consistent fonts)

### Interactivity
- [x] **Dark Mode Toggle** - v1.0 (works without errors)
- [ ] **Language Switch** - Not implemented
- [x] **No Console Errors** - v1.0
- [x] **Works on Different Screens** - v1.0 (responsive design)
- [ ] **Form Validation** - Not implemented (no form)
- [ ] **Smooth Animations** - Partially implemented

### Code Quality
- [x] **Organized Structure** - v1.0 (separate files for HTML, CSS, JS)
- [x] **Clean Code** - v1.0
- [x] **Reusable Functions** - v1.0 (jQuery functions)
- [x] **Use of Functions** - v1.0
- [x] **Comments** - Partial (some sections commented)
- [x] **Consistent Naming** - v1.0

### Error-Free Operation
- [x] **No Console Errors** - v1.0
- [x] **Cross-Browser Compatible** - v1.0 (modern browsers)
- [x] **Responsive on All Screens** - v1.0

---

## Implementation Summary

### ✅ Completed (Version 1.4 - Latest)
1. **Profile picture** in About section with proper styling
2. **Full-width sections** (1000vh) across all responsive breakpoints
3. **Box-sizing: border-box** globally for consistent element sizing
4. **Overflow prevention** (overflow-x: hidden) for clean scrolling
5. **Responsive media queries** refined for all breakpoints (1440px, 1024px, 768px, 576px, 480px)
6. **Header structure** improved with auto height and min-height constraint
7. **Footer styling** maintained across all responsive sizes

### ✅ Previously Completed (Versions 1.0-1.3)
1. Bootstrap 5 integration
2. Semantic HTML5 structure (header, nav, sections, footer)
3. Sticky navigation
4. Dark/Light mode toggle with localStorage
5. Interactive dropdown menu
6. Responsive design (mobile, tablet, desktop)
7. Custom retro teal color scheme
8. CSS variables for theming
9. Leaflet + OpenStreetMap integration
10. Dynamic copyright year
11. jQuery for DOM manipulation
12. Docker containerization
13. Footer enhancements (social media icons, contact info, tech stack, back-to-top button)
14. Map square layout with 2-column grid
15. Font Awesome integration

### 🚧 In Progress / Needs Content
1. Hero section (structure exists, needs content enhancements)
2. About Me section (structure complete with profile picture, needs detailed table for education/experience)
3. Skills section (needs list or progress bars)
4. Projects section (needs project cards with content)
5. Contact form (needs implementation with validation)
6. Social media links (container exists, needs proper links)

### ❌ Not Implemented
1. **Language switcher** (AR/EN with RTL/LTR support)
2. **Data attributes** for translations (data-ar, data-en)
3. **Contact form** with validation (HTML5 + JavaScript)
4. **jQuery Validate** plugin for forms
5. **AJAX/Fetch API** integration
6. **External API** calls (weather API, quotes API)
7. **Smooth scroll** animations with jQuery
8. **Fade-in effects** on scroll
9. **Project cards** with images and descriptions
10. **Skills progress bars** (Bootstrap or custom)
11. **Bootstrap Modals** for project details
12. **Social media icons** and links
13. **Google Fonts** (especially Cairo for Arabic)
14. **Font Awesome** icons
15. **Video element** (optional intro video)
16. **Audio element** (optional background music)
17. **iframe for calendar** (Google Calendar embed)
18. **Article/Aside** semantic elements
19. **To-Do List** feature with LocalStorage
20. **Backend integration** (Go/PHP API with frontend)
21. **Live deployment** (GitHub Pages or Netlify)
22. **Arrays/Objects** for dynamic content (projects, skills)
23. **jQuery animations** (.fadeIn(), .slideToggle())
24. **Scroll events** with fade-in triggers
25. **Dir attribute** switching (dir="rtl"/"ltr")

---

## Priority Tasks for Next Version

### High Priority (Core Requirements)
1. **Contact form** with HTML5 + JavaScript validation
2. **Skills section** with Bootstrap Progress Bars or unordered list
3. **Project cards** with images, descriptions, and links
4. **Language switcher** (EN/AR) with RTL/LTR support
5. **Data attributes** for translations (data-ar, data-en)
6. **Social media icons** and links in footer
7. **Content population** for Hero, About sections
8. **About Me table** for education/experience info

### Medium Priority (Enhancement Features)
1. **jQuery AJAX** - Integrate external API (weather or quotes API)
2. **jQuery animations** - .fadeIn(), .slideToggle() for smooth effects
3. **Smooth scroll** with jQuery on navigation clicks
4. **Scroll events** - Fade-in content on scroll
5. **Google Fonts** - Cairo for Arabic support
6. **Font Awesome icons** - For skills and social links
7. **jQuery Validate** plugin for form validation
8. **LocalStorage** for language preference
9. **Backend API integration** (Go or PHP endpoints)

### Low Priority (Optional Enhancements)
1. **To-Do List** feature with LocalStorage + Events
2. **Bootstrap Modals** for project details
3. **Video element** for personal introduction
4. **Audio element** for background music/sounds
5. **iframe** for Google Calendar integration
6. **Article/Aside** semantic elements
7. **Advanced animations** (scale, rotate on hover)
8. **Multiple color themes** beyond dark/light

### Deployment & Documentation
1. **Deploy to GitHub Pages or Netlify**
2. **Update README.md** with live demo link
3. **Add screenshots** to README
4. **Document setup instructions**
5. **Create demo video** (optional)

---

**Last Updated:** Version 1.4 - February 25, 2026
