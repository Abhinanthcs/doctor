
document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTS
    const sidebar = document.getElementById("sidebar");
    const sidebarOverlay = document.getElementById("sidebarOverlay");
    const menuToggle = document.getElementById("menuToggle");
    const closeSidebar = document.getElementById("closeSidebar");

    const bookingModal = document.getElementById("bookingModal");
    const detailsModal = document.getElementById("detailsModal");

    const openBooking = document.getElementById("openBooking");
    const closeBooking = document.getElementById("closeBooking");
    const bookingCancel = document.getElementById("bookingCancel");
    const bookingForm = document.getElementById("bookingForm");

    const closeDetails = document.getElementById("closeDetails");

    const appointmentSearch = document.getElementById("appointmentSearch");
    const appointmentFilter = document.getElementById("appointmentFilter");
    const appointmentTableBody = document.getElementById("appointmentTableBody");
    const emptyMessage = document.getElementById("emptyMessage");

    // SIDEBAR
    menuToggle.addEventListener("click", function () {
        sidebar.classList.add("open");
        sidebarOverlay.classList.add("show");
    });

    closeSidebar.addEventListener("click", closeSidebarMenu);
    sidebarOverlay.addEventListener("click", closeSidebarMenu);

    function closeSidebarMenu() {
        sidebar.classList.remove("open");
        sidebarOverlay.classList.remove("show");
    }

    // MODALS
    function showModal(modal) {
        modal.classList.add("show");
    }

    function hideModal(modal) {
        modal.classList.remove("show");
    }

    openBooking.addEventListener("click", function () {
        showModal(bookingModal);
    });

    closeBooking.addEventListener("click", function () {
        hideModal(bookingModal);
    });

    bookingCancel.addEventListener("click", function () {
        hideModal(bookingModal);
    });

    closeDetails.addEventListener("click", function () {
        hideModal(detailsModal);
    });

    // CLOSE MODAL WHEN CLICKING OUTSIDE
    [bookingModal, detailsModal].forEach(function (modal) {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                hideModal(modal);
            }
        });
    });

    // ESCAPE KEY
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            hideModal(bookingModal);
            hideModal(detailsModal);
            closeSidebarMenu();
        }
    });

    // DATE: PREVENT PAST DATES
    const appointmentDate = document.getElementById("appointmentDate");

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    appointmentDate.min = `${year}-${month}-${day}`;

    // SEARCH AND FILTER
    function filterAppointments() {
        const searchText = appointmentSearch.value.toLowerCase().trim();
        const filterValue = appointmentFilter.value;

        const rows = appointmentTableBody.querySelectorAll("tr");
        let visibleCount = 0;

        rows.forEach(function (row) {
            const text = row.innerText.toLowerCase();
            const status = row.dataset.status;

            const matchesSearch = text.includes(searchText);
            const matchesFilter = filterValue === "all" || status === filterValue;

            if (matchesSearch && matchesFilter) {
                row.style.display = "";
                visibleCount++;
            } else {
                row.style.display = "none";
            }
        });

        emptyMessage.hidden = visibleCount !== 0;
    }

    appointmentSearch.addEventListener("input", filterAppointments);
    appointmentFilter.addEventListener("change", filterAppointments);

    // UPDATE STATISTICS
    function updateStats() {
        const rows = appointmentTableBody.querySelectorAll("tr");

        let upcoming = 0;
        let completed = 0;
        let pending = 0;
        let cancelled = 0;

        rows.forEach(function (row) {
            switch (row.dataset.status) {
                case "upcoming":
                    upcoming++;
                    break;
                case "completed":
                    completed++;
                    break;
                case "pending":
                    pending++;
                    break;
                case "cancelled":
                    cancelled++;
                    break;
            }
        });

        document.getElementById("upcomingCount").textContent = upcoming;
        document.getElementById("completedCount").textContent = completed;
        document.getElementById("pendingCount").textContent = pending;
        document.getElementById("cancelledCount").textContent = cancelled;
    }

    // CANCEL APPOINTMENT
    appointmentTableBody.addEventListener("click", function (event) {

        const cancelButton = event.target.closest(".cancel-btn");

        if (cancelButton) {
            const doctorName = cancelButton.dataset.doctor;

            const confirmCancel = confirm(
                "Do you want to cancel your appointment with " + doctorName + "?"
            );

            if (!confirmCancel) return;

            const row = cancelButton.closest("tr");

            row.dataset.status = "cancelled";

            const statusElement = row.querySelector(".status");
            statusElement.textContent = "Cancelled";
            statusElement.className = "status cancelled";

            const actionCell = cancelButton.parentElement;

            const viewButton = document.createElement("button");
            viewButton.className = "action-btn view-btn";
            viewButton.textContent = "View";

            const cells = row.querySelectorAll("td");
            const doctor = cells[0].querySelector("h4").textContent;
            const department = cells[1].textContent;
            const date = cells[2].textContent;
            const time = cells[3].textContent;

            viewButton.dataset.details =
                `${doctor}|${department}|${date}|${time}|Cancelled`;

            actionCell.innerHTML = "";
            actionCell.appendChild(viewButton);

            updateStats();
            filterAppointments();

            alert("Appointment cancelled successfully.");
            return;
        }

        // VIEW DETAILS
        const viewButton = event.target.closest(".view-btn");

        if (viewButton) {
            const details = viewButton.dataset.details.split("|");

            const detailsContainer =
                document.getElementById("appointmentDetails");

            detailsContainer.innerHTML = "";

            const detailGrid = document.createElement("div");
            detailGrid.className = "details-grid";

            const labels = ["Doctor", "Department", "Date", "Time", "Status"];

            details.forEach(function (value, index) {
                const item = document.createElement("div");
                item.className = "details-item";

                const label = document.createElement("span");
                label.textContent = labels[index] || "Information";

                const strong = document.createElement("strong");
                strong.textContent = value;

                item.appendChild(label);
                item.appendChild(strong);
                detailGrid.appendChild(item);
            });

            detailsContainer.appendChild(detailGrid);
            showModal(detailsModal);
        }
    });

    // BOOK APPOINTMENT
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const doctor = document.getElementById("doctorName").value.trim();
        const department = document.getElementById("department").value;
        const dateValue = appointmentDate.value;
        const timeValue = document.getElementById("appointmentTime").value;
        const reason = document.getElementById("appointmentReason").value.trim();

        if (!doctor || !department || !dateValue || !timeValue) {
            alert("Please fill in all required fields.");
            return;
        }

        // Format date
        const dateParts = dateValue.split("-");
        const formattedDate = `${dateParts[2]} ${getMonthName(dateParts[1])} ${dateParts[0]}`;

        // Format time
        const timeParts = timeValue.split(":");
        let hours = parseInt(timeParts[0], 10);
        const minutes = timeParts[1];

        const ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12 || 12;

        const formattedTime = `${String(hours).padStart(2, "0")}:${minutes} ${ampm}`;

        // Avatar initials
        const initials = doctor
            .replace(/^Dr\.?\s*/i, "")
            .split(" ")
            .filter(Boolean)
            .map(word => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();

        // CREATE ROW
        const row = document.createElement("tr");
        row.dataset.status = "pending";

        const doctorCell = document.createElement("td");

        const doctorInfo = document.createElement("div");
        doctorInfo.className = "doctor-info";

        const avatar = document.createElement("div");
        avatar.className = "doctor-avatar blue-bg";
        avatar.textContent = initials || "DR";

        const info = document.createElement("div");

        const doctorHeading = document.createElement("h4");
        doctorHeading.textContent = doctor;

        const doctorDescription = document.createElement("p");
        doctorDescription.textContent = department;

        info.appendChild(doctorHeading);
        info.appendChild(doctorDescription);

        doctorInfo.appendChild(avatar);
        doctorInfo.appendChild(info);
        doctorCell.appendChild(doctorInfo);

        const departmentCell = document.createElement("td");
        departmentCell.textContent = department;

        const dateCell = document.createElement("td");
        dateCell.textContent = formattedDate;

        const timeCell = document.createElement("td");
        timeCell.textContent = formattedTime;

        const statusCell = document.createElement("td");
        const statusSpan = document.createElement("span");
        statusSpan.className = "status pending";
        statusSpan.textContent = "Pending";
        statusCell.appendChild(statusSpan);

        const actionCell = document.createElement("td");

        const cancelButton = document.createElement("button");
        cancelButton.className = "action-btn cancel-btn";
        cancelButton.textContent = "Cancel";
        cancelButton.dataset.doctor = doctor;

        actionCell.appendChild(cancelButton);

        row.appendChild(doctorCell);
        row.appendChild(departmentCell);
        row.appendChild(dateCell);
        row.appendChild(timeCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        // Store reason in row for demo purposes
        row.dataset.reason = reason;

        appointmentTableBody.prepend(row);

        bookingForm.reset();
        hideModal(bookingModal);

        updateStats();
        filterAppointments();

        alert("Appointment booked successfully! (Demo only)");
    });

    // MONTH NAME
    function getMonthName(monthNumber) {
        const months = [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];

        return months[parseInt(monthNumber, 10) - 1];
    }

    // INITIALIZE
    updateStats();
    filterAppointments();

});
