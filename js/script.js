
// =================================
// 1. DATE AND TIME
// =================================

function showDateTime() {

    let now = new Date();

    let date = now.toLocaleDateString();
    let time = now.toLocaleTimeString();

    document.getElementById("date").textContent =
        "Date: " + date;

    document.getElementById("time").textContent =
        "Time: " + time;
}

showDateTime();

setInterval(showDateTime, 1000);


// =================================
// 2. HAMBURGER MENU
// =================================

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

// Open and Close Menu

if (menuToggle && sidebar) {

    menuToggle.addEventListener("click", function () {

        sidebar.classList.toggle("active");

        const isOpen = sidebar.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close Menu After Selecting Chapter

    const chapterLinks = sidebar.querySelectorAll("a");

    chapterLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            if (window.innerWidth <= 768) {

                sidebar.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    });

}
