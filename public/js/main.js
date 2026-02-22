// All Rights Reserved Date Function
const allRightsReserved = document.getElementById("rightsSection");
const d = new Date();
allRightsReserved.innerHTML = `&copy; ${d.getFullYear()} NazarNagi. All Rights Reserved.`;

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
