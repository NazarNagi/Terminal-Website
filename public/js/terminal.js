$(document).ready(function() {
    
    const banner = `

                            ██╗    ██╗███████╗██╗      ██████╗ ██████╗ ███╗   ███╗███████╗       ████████╗██╗  ██╗██╗███████╗    ██╗███████╗                                 
                            ██║    ██║██╔════╝██║     ██╔════╝██╔═══██╗████╗ ████║██╔════╝       ╚══██╔══╝██║  ██║██║██╔════╝    ██║██╔════╝                                 
                            ██║ █╗ ██║█████╗  ██║     ██║     ██║   ██║██╔████╔██║█████╗            ██║   ███████║██║███████╗    ██║███████╗                                 
                            ██║███╗██║██╔══╝  ██║     ██║     ██║   ██║██║╚██╔╝██║██╔══╝            ██║   ██╔══██║██║╚════██║    ██║╚════██║                                 
                            ╚███╔███╔╝███████╗███████╗╚██████╗╚██████╔╝██║ ╚═╝ ██║███████╗▄█╗       ██║   ██║  ██║██║███████║    ██║███████║                                 
                             ╚══╝╚══╝ ╚══════╝╚══════╝ ╚═════╝ ╚═════╝ ╚═╝     ╚═╝╚══════╝╚═╝       ╚═╝   ╚═╝  ╚═╝╚═╝╚══════╝    ╚═╝╚══════╝                                 
                                                                                                                                                                             
███╗   ██╗ █████╗ ███████╗ █████╗ ██████╗     ████████╗███████╗██████╗ ███╗   ███╗██╗███╗   ██╗ █████╗ ██╗         ██╗    ██╗███████╗██████╗ ███████╗██╗████████╗███████╗    
████╗  ██║██╔══██╗╚══███╔╝██╔══██╗██╔══██╗    ╚══██╔══╝██╔════╝██╔══██╗████╗ ████║██║████╗  ██║██╔══██╗██║         ██║    ██║██╔════╝██╔══██╗██╔════╝██║╚══██╔══╝██╔════╝    
██╔██╗ ██║███████║  ███╔╝ ███████║██████╔╝       ██║   █████╗  ██████╔╝██╔████╔██║██║██╔██╗ ██║███████║██║         ██║ █╗ ██║█████╗  ██████╔╝███████╗██║   ██║   █████╗      
██║╚██╗██║██╔══██║ ███╔╝  ██╔══██║██╔══██╗       ██║   ██╔══╝  ██╔══██╗██║╚██╔╝██║██║██║╚██╗██║██╔══██║██║         ██║███╗██║██╔══╝  ██╔══██╗╚════██║██║   ██║   ██╔══╝      
██║ ╚████║██║  ██║███████╗██║  ██║██║  ██║       ██║   ███████╗██║  ██║██║ ╚═╝ ██║██║██║ ╚████║██║  ██║███████╗    ╚███╔███╔╝███████╗██████╔╝███████║██║   ██║   ███████╗    
╚═╝  ╚═══╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝       ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝╚══════╝     ╚══╝╚══╝ ╚══════╝╚═════╝ ╚══════╝╚═╝   ╚═╝   ╚══════╝ 

`;
    $('body').before(`<pre style="font-size: 50%;display: flex;justify-content: flex-start;margin-left: 10px;">${banner}</pre>`);
    window.localStorage.clear();
});


// 1. Select the elements
const textArea = document.getElementById('userInput');
const display = document.getElementById('output');
const cursor = document.getElementById('cursor');
const header = document.getElementById('header');

// History array
let history = [];

// Create a span 
const typingDisplay = document.createElement('span');
typingDisplay.style.marginLeft = '5px';
header.insertBefore(typingDisplay, cursor);

// Show what user is typing 
textArea.addEventListener('input', () => {
    typingDisplay.textContent = textArea.value;
});

// Focus textarea when clicking anywhere on terminal
document.querySelector('html').addEventListener('click', () => {
    textArea.focus();
});

// 2. Add event listener
textArea.addEventListener('keydown', (event) => {
if(event.key === 'Enter'){
    event.preventDefault(); // Prevent newline in textarea
    
    // 3. Get the value from textarea
    const text = textArea.value.trim().toLowerCase();
    
    // 4. Handle the command with switch
    switch(text) {
        case 'help':
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += `<pre>Available Commands:
            ------------------
            help       - Display this help message
            about      - Learn about me
            skills     - View my technical skills
            projects   - See my projects
            contact    - Get my contact information
            experience - View my work experience
            education  - See my educational background
            clear      - Clear the terminal
            github     - Open my GitHub profile
            linkedin   - Open my LinkedIn profile
            resume     - Download my resume</pre>`;
            break;

        case 'about':
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += `<pre>About Me:
            ---------
            Hi! I'm Nazar Nagi, a passionate engineer and developer focused in web development.
            I love soling problems and find solution that not only fixe but optimize.</pre>`;
            break;

        case 'skills':
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += `<pre>Technical Skills:
            ----------------
            Languages:   JavaScript, Python, Go, PHP, HTML, CSS
            Frameworks:  React, Node.js, Express, jQuery
            Databases:   MySQL, PostgreSQL, MongoDB
            Tools:       Git, Docker, VS Code
            Other:       RESTful APIs, Responsive Design</pre>`;
            break;

        case 'projects':
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += `<pre>Projects:
            ---------
            1. Terminal Website Portfolio - Interactive terminal-style portfolio
            2. Wujha Tripi - Description
            3. Tech Shop databse - Description
            4. License Plate App - Description</pre>`;
            break;

        case 'contact':
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += `<pre>Contact Information:
            -------------------
            Email:    nazarzomrawi@outlook.com
            GitHub:   github.com/nazarnagi
            LinkedIn: linkedin.com/in/yourusername
            Twitter:  @yourusername</pre>`;
            break;

        case 'experience':
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += `<pre>Work Experience:
            ---------------
            Student at Al-Baha University 
            Duration: 2022 - 2027</pre>`;
            break;

        case 'education':
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += `<pre>Education:
            ----------
            Engineering in Conputer
            Al-Baha University, 2027</pre>`;
            break;

        case 'clear':
            display.innerHTML = '';
            textArea.value = '';
            break;

        case 'github':
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += '<pre>Opening GitHub profile...</pre>';
            window.open('https://github.com/nazarnagi', '_blank');
            break;

        case 'linkedin':
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += '<pre>Opening LinkedIn profile...</pre>';
            window.open('https://www.linkedin.com/in/nazar-nagi-b19b18255/', '_blank');
            
            break;

        case 'resume':
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += '<pre>Downloading resume...</pre>';
            window.open('/assets/documents/Nazar Nagi Zomrawi Mohammad.docx', '_blank');
            
        
            break;

        case 'login':
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += '<pre style="color:yellow;">Checking your location...</pre>';
            
            // Check location before opening login page
            checkLocation(
                // onSuccess callback
                function() {
                    window.open('login.html', '_blank');
                },
                // onError callback
                function(error) {
                    display.innerHTML += '<pre style="color:red;">Login failed.</pre>';
                },
                // display element for messages
                display
            );
            break; 
            
        case '':
            // Empty command, do nothing
            break;

        default:
            display.innerHTML += `<div class="command-line"><span style="color: #0f0;">$nazar@terminal:~$</span> ${textArea.value}</div>`;
            display.innerHTML += `<pre style="color:red;">Command not found: "${text}"\nType "help" to see available commands.</pre>`;
            break;
    }

    // Clear input after command
    if (text !== 'clear') {
        textArea.value = '';
    }
    typingDisplay.textContent = ''; // Clear the typing display

    }
});





