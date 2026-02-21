// All Rights Reserved Date Function 
const allRightsReserved = document.getElementById("rightsSection");
const d = new Date();
allRightsReserved.innerHTML = `&copy; ${d.getFullYear()} NazarNagi. All Rights Reserved.`;

// Brightness bar
$(document).ready(function(){
    // Load saved mode from localStorage
    if(localStorage.getItem("mode") === "dark-mode"){
        $("body").addClass("dark-mode");
    }

    // Toggle dropdown list
    $("#brightnessToggle").click(function(e){
        e.stopPropagation();
        $("#modeOptions").toggleClass("show");
    });

    // Handle mode selection
    $(".mode-btn").click(function(){
        const mode = $(this).data("mode");
        
        if(mode === "dark"){
            $("body").addClass("dark-mode");
            localStorage.setItem("mode", "dark-mode");
        } else {
            $("body").removeClass("dark-mode");
            localStorage.setItem("mode", "light-mode");
        }
        
        // Close dropdown after selection
        $("#modeOptions").removeClass("show");
    });

    // Close dropdown when clicking outside
    $(document).click(function(e){
        if(!$(e.target).closest(".section-brightnes").length){
            $("#modeOptions").removeClass("show");
        }
    });
});
























// Map Section 
var map = L.map('map').setView([20.1736007,  41.6330123], 11);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
L.marker([20.1736007,  41.6330123]).addTo(map)
    .bindPopup('Al Baha University, Engineering Department.')
    .openPopup();