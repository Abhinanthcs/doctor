
/* =========================================================
   PATIENT DASHBOARD JAVASCRIPT
========================================================= */

// Sidebar elements
const sidebar = document.getElementById("sidebar");
const mainContent = document.getElementById("mainContent");
const menuToggle = document.getElementById("menuToggle");
const closeSidebar = document.getElementById("closeSidebar");
const overlay = document.getElementById("sidebarOverlay");

// Sidebar toggle
if (sidebar && mainContent && menuToggle && closeSidebar && overlay) {

    menuToggle.addEventListener("click", () => {

        // Mobile sidebar
        if (window.innerWidth <= 768) {
            sidebar.classList.toggle("mobile-open");
            overlay.classList.toggle("show");
        }

        // Desktop sidebar
        else {
            sidebar.classList.toggle("collapsed");
            mainContent.classList.toggle("expanded");
        }

    });

    // Close mobile sidebar
    function closeMobileSidebar() {
        sidebar.classList.remove("mobile-open");
        overlay.classList.remove("show");
    }

    closeSidebar.addEventListener("click", closeMobileSidebar);
    overlay.addEventListener("click", closeMobileSidebar);

    // Close sidebar when clicking a menu link on mobile
    document.querySelectorAll(".menu-item").forEach(item => {

        item.addEventListener("click", () => {

            if (window.innerWidth <= 768) {
                closeMobileSidebar();
            }

        });

    });

}


// =========================================================
// CURRENT DATE
// =========================================================

const dateElement = document.getElementById("currentDate");

if (dateElement) {

    const today = new Date();

    dateElement.textContent = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}
