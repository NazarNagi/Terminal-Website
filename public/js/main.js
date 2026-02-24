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

// Brightness bar
$(document).ready(function () {
  // Load saved mode from localStorage
  if (localStorage.getItem("mode") === "dark-mode") {
    $("body").addClass("dark-mode");
  }

  // Load language preference
  const savedLang = localStorage.getItem("lang") || "en";
  switchLanguage(savedLang);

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