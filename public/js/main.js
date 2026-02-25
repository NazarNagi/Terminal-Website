// All Rights Reserved Date Function
const allRightsReserved = document.getElementById("rightsSection");
const d = new Date();
allRightsReserved.innerHTML = `&copy; ${d.getFullYear()} NazarNagi. All Rights Reserved.`;

// Helper to calculate distance in meters (Haversine formula)
function getPrecisionDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // metres
    const φ1 = lat1 * Math.PI/180;
    const φ2 = lat2 * Math.PI/180;
    const Δφ = (lat2-lat1) * Math.PI/180;
    const Δλ = (lon2-lon1) * Math.PI/180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c;
}

// Check location - Geolocation validation
function checkLocation(onSuccess, onError, displayElement){
    const target = { lat: 20.23652, lng: 41.63385 };
    const maxRadiusMeter = 5000;
    
    if(!navigator.geolocation){
        const errorMsg = "Geolocation not supported by your browser";
        if (displayElement) {
            displayElement.innerHTML += `<pre style="color:red;">${errorMsg}</pre>`;
        } else {
            alert(errorMsg);
        }
        if (onError) onError(errorMsg);
        return;
    }
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;
            const distance = getPrecisionDistance(userLat, userLng, target.lat, target.lng);

            if (distance > maxRadiusMeter) {
                const errorMsg = `Access Denied: You are ${Math.round(distance)}m away from the required location (max: ${maxRadiusMeter}m)`;
                if (displayElement) {
                    displayElement.innerHTML += `<pre style="color:red;">${errorMsg}</pre>`;
                } else {
                    document.body.innerHTML = `<h1>${errorMsg}</h1>`;
                }
                if (onError) onError(errorMsg);
            } else {
                const successMsg = "Location verified! Access granted.";
                if (displayElement) {
                    displayElement.innerHTML += `<pre style="color:green;">${successMsg}</pre>`;
                }
                console.log(successMsg);
                if (onSuccess) onSuccess();
            }
        },
        (error) => {
            const errorMsg = "Location access denied. Please enable location permissions.";
            if (displayElement) {
                displayElement.innerHTML += `<pre style="color:red;">${errorMsg}</pre>`;
            } else {
                alert(errorMsg);
            }
            if (onError) onError(errorMsg);
        }
    );
}

// Technology Usage Chart
function createTechnologyChart() {
  const ctx = document.getElementById('myChart');
  if (!ctx) return; // Exit if chart element doesn't exist

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [
        'JavaScript (ES6+)',
        'HTML5',
        'CSS3 & Responsive',
        'Bootstrap 5',
        'jQuery',
        'Leaflet.js (Maps)',
        'Docker & DevOps',
        'Font Awesome Icons',
        'Git & Version Control'
      ],
      datasets: [{
        label: 'Technology Usage %',
        data: [28, 18, 15, 12, 10, 6, 5, 3, 3],
        backgroundColor: [
          '#F7DF1E', // JavaScript - Yellow
          '#E34C26', // HTML5 - Orange-Red
          '#2965F1', // CSS3 - Blue
          '#7952B3', // Bootstrap - Purple
          '#0868AC', // jQuery - Blue
          '#199900', // Leaflet - Green
          '#2496ED', // Docker - Light Blue
          '#228AE6', // Font Awesome - Blue
          '#F1502F'  // Git - Red-Orange
        ],
        borderColor: '#ffffff',
        borderWidth: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            font: {
              size: 14,
              family: '\"Courier New\", Courier, monospace'
            },
            color: '#09637E',
            padding: 15
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.label + ': ' + context.parsed + '%';
            }
          },
          font: {
            size: 12
          },
          backgroundColor: 'rgba(9, 99, 126, 0.8)',
          titleColor: '#fff',
          bodyColor: '#fff'
        }
      }
    }
  });
}

// 
$(document).ready(function () {
  // Load saved mode from localStorage
  if (localStorage.getItem("mode") === "dark-mode") {
    $("body").addClass("dark-mode");
  }

  // Load language preference
  const savedLang = localStorage.getItem("lang") || "en";
  switchLanguage(savedLang);
  
  // Create Technology Chart
  createTechnologyChart();

  // Toggle dropdown list
  $("#brightnessToggle").click(function (e) {
    e.stopPropagation();
    $("#modeOptions").toggleClass("show");
  });

  $("#languageToggle").click(function (e) {
    e.stopPropagation();
    $("#languageOptions").toggleClass("show");
  });

  // Handle mode selection
  $(".mode-btn").click(function () {
    const mode = $(this).data("mode");

    if (mode === "dark") {
      $("body").addClass("dark-mode");
      localStorage.setItem("mode", "dark-mode");
    } else {
      $("body").removeClass("dark-mode");
      localStorage.setItem("mode", "light-mode");
    }

    // Close dropdown after selection
    $("#modeOptions").removeClass("show");
  });

  $(".language-btn").click(function () {
    const lang = $(this).data("language");
    
    // Save and switch language
    localStorage.setItem("lang", lang);
    switchLanguage(lang);

    // Close dropdown
    $("#languageOptions").removeClass("show");
  });

  // Function to switch language
  function switchLanguage(lang) {
    if (lang === "en") {
      // Switch to English
      $("html").attr("lang", "en");
      $("html").attr("dir", "ltr");
      $("body").removeClass("w3-rtl").addClass("w3-ltr");
      
      // Show English content, hide Arabic
      $("[data-lang='en'], [data-lang='en ltr']").show();
      $("[data-lang='ar']").hide();
    } else {
      // Switch to Arabic
      $("html").attr("lang", "ar");
      $("html").attr("dir", "rtl");
      $("body").removeClass("w3-ltr").addClass("w3-rtl");
      
      // Show Arabic content, hide English
      $("[data-lang='ar']").show();
      $("[data-lang='en'], [data-lang='en ltr']").hide();
    }
  }

  // Close dropdown when clicking outside
  $(document).click(function (e) {
    if (!$(e.target).closest(".section-brightnes").length) {
      $("#modeOptions").removeClass("show");
    }
  });

  $(document).click(function (e) {
    if (!$(e.target).closest(".section-languages").length) {
      $("#languageOptions").removeClass("show");
    }
  });

  renderProjects();
});

// Map Section
const map = L.map("map").setView([20.1736007, 41.6330123], 11);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
L.marker([20.1736007, 41.6330123])
  .addTo(map)
  .bindPopup("Al Baha University, Engineering Department.")
  .openPopup();
// Back to Top Button Functionality
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});



// Projects Data Array
const projects = [
  {
    titleEN: "NagiTerm",
    titleAR: "ناجيترم",
    descriptionEN: "A personal portfolio built as a terminal interface, reflecting my focus on CLI tools and efficiency.",
    descriptionAR: "موقع تعريفي مبني بواجهة 'Terminal'، يعكس تركيزي على أدوات الكونسول والكفاءة."
  },
  {
    titleEN: "Raspberry Pi Cluster",
    titleAR: "مجموعة Raspberry Pi",
    descriptionEN: "Local server infrastructure running Dockerized microservices on Raspberry Pi hardware.",
    descriptionAR: "بنية تحتية لخادم محلي يشغل خدمات مصغرة باستخدام Docker على أجهزة Raspberry Pi."
  },
  {
    titleEN: "AI Database LLM Integration",
    titleAR: "دمج قاعدة البيانات مع AI",
    descriptionEN: "Built an AI-powered system that connects your database with an LLM, allowing you to query databases in natural English. The system translates conversations into SQL queries and applies them to the database, returning results intelligently. Developed as part of the Microsoft Azure competition at the Google Student Club in our university.",
    descriptionAR: "بنيت نظام قوي يربط قاعدة البيانات الخاصة بك مع LLM ذكي..."
  },
  {
    titleEN: "Wujha Trip - Tourism Software",
    titleAR: "وجهة ترب - برمجيات السياحة",
    descriptionEN: "A complete, full-featured tourism software application developed during my software engineering course. Wujha Trip is a comprehensive web application that offers all services to tourists and provides online tourism mentoring. It serves as a complete platform for travel planning, booking, and expert guidance.",
    descriptionAR: "تطبيق برمجيات سياحية شامل وكامل الميزات تم تطويره خلال مقرري..."
  }
];

function renderProjects(){
  const projectsGrid = document.querySelector('.projects-grid');
  projectsGrid.innerHTML = '';

  projects.forEach(project => {
    const projectsHTML = `
        <div class="col-md-6">
        <div class="card h-100">
          <div class="card-body">
            <h3 class="card-title">${project.titleEN}</h3>
            <p data-lang="en ltr">${project.descriptionEN}</p>
            <p data-lang="ar">${project.descriptionAR}</p>
          </div>
        </div>
      </div>
    `;

    projectsGrid.insertAdjacentHTML('beforeend', projectsHTML);
  });
}




/*

const xValues = [];
const yValues = [];
const barColors = [
    "#b91d47",
  "#00aba9",
  "#2b5797",
  "#e8c3b9",
  "#1e7145"
];

new Chart("myChart",{
  type: "pie",
  data:{
    lables: xValues,
    dataset: [{
      backgroundColor: barColors,
      data: yValues
    }]
  },
  options :{
    title:{
      display: true,
      text: "Tools and technologies used to build this proejct"
    }
  }
});

*/