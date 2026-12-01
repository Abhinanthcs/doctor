/* =========================
   SIDEBAR
========================= */
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const closeSidebar = document.getElementById("closeSidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        sidebar.classList.add("open");
        sidebarOverlay.classList.add("show");
    });
}

if (closeSidebar) {
    closeSidebar.addEventListener("click", () => {
        sidebar.classList.remove("open");
        sidebarOverlay.classList.remove("show");
    });
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", () => {
        sidebar.classList.remove("open");
        sidebarOverlay.classList.remove("show");
    });
}

/* =========================
   DOCTOR SEARCH & FILTER
========================= */
const doctorSearch = document.getElementById("doctorSearch");
const departmentFilter = document.getElementById("departmentFilter");
const doctorCards = document.querySelectorAll(".doctor-card");
const doctorCount = document.getElementById("doctorCount");
const noDoctors = document.getElementById("noDoctors");

function filterDoctors() {
    const searchValue = doctorSearch.value.toLowerCase().trim();
    const departmentValue = departmentFilter.value;

    let visibleCount = 0;

    doctorCards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const department = card.dataset.department;

        const matchesSearch =
            name.includes(searchValue) ||
            department.toLowerCase().includes(searchValue);

        const matchesDepartment =
            departmentValue === "all" ||
            department === departmentValue;

        if (matchesSearch && matchesDepartment) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    doctorCount.textContent = `Showing ${visibleCount} doctor${visibleCount !== 1 ? "s" : ""}`;

    noDoctors.style.display = visibleCount === 0 ? "block" : "none";
}

doctorSearch.addEventListener("input", filterDoctors);
departmentFilter.addEventListener("change", filterDoctors);

/* =========================
   BOOKING MODAL
========================= */
const bookingModal = document.getElementById("bookingModal");
const closeBooking = document.getElementById("closeBooking");
const bookingCancel = document.getElementById("bookingCancel");
const bookingForm = document.getElementById("bookingForm");

const bookingDoctor = document.getElementById("bookingDoctor");
const bookingDepartment = document.getElementById("bookingDepartment");
const bookingDate = document.getElementById("bookingDate");
const bookingTime = document.getElementById("bookingTime");
const bookingReason = document.getElementById("bookingReason");

const bookButtons = document.querySelectorAll(".book-doctor-btn");

/* Set minimum appointment date */
const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localDate;

/* Open modal */
bookButtons.forEach(button => {
    button.addEventListener("click", () => {
        bookingDoctor.value = button.dataset.doctor;
        bookingDepartment.value = button.dataset.department;

        bookingModal.classList.add("show");
    });
});

/* Close modal */
function closeBookingModal() {
    bookingModal.classList.remove("show");
}

closeBooking.addEventListener("click", closeBookingModal);
bookingCancel.addEventListener("click", closeBookingModal);

/* Click outside modal */
bookingModal.addEventListener("click", event => {
    if (event.target === bookingModal) {
        closeBookingModal();
    }
});

/* Escape key */
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeBookingModal();
        sidebar.classList.remove("open");
        sidebarOverlay.classList.remove("show");
    }
});

/* =========================
   BOOKING FORM
========================= */
bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    const doctor = bookingDoctor.value;
    const department = bookingDepartment.value;
    const date = bookingDate.value;
    const time = bookingTime.value;
    const reason = bookingReason.value;

    alert(
        "Appointment request submitted!\n\n" +
        "Doctor: " + doctor + "\n" +
        "Department: " + department + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n" +
        "Reason: " + reason
    );

    bookingForm.reset();
    closeBookingModal();
});