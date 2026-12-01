
/* =========================================================
   PATIENT MEDICAL HISTORY JAVASCRIPT
========================================================= */

// SIDEBAR ELEMENTS

const sidebar = document.getElementById("sidebar");
const mainContent = document.getElementById("mainContent");
const menuToggle = document.getElementById("menuToggle");
const closeSidebar = document.getElementById("closeSidebar");
const overlay = document.getElementById("sidebarOverlay");

if (sidebar && mainContent && menuToggle && closeSidebar && overlay) {

    menuToggle.addEventListener("click", () => {

        if (window.innerWidth <= 768) {
            sidebar.classList.toggle("mobile-open");
            overlay.classList.toggle("show");
        } else {
            sidebar.classList.toggle("collapsed");
            mainContent.classList.toggle("expanded");
        }

    });

    function closeMobileSidebar() {
        sidebar.classList.remove("mobile-open");
        overlay.classList.remove("show");
    }

    closeSidebar.addEventListener("click", closeMobileSidebar);
    overlay.addEventListener("click", closeMobileSidebar);

    document.querySelectorAll(".menu-item").forEach(item => {
        item.addEventListener("click", () => {
            if (window.innerWidth <= 768) {
                closeMobileSidebar();
            }
        });
    });

}


// =========================================================
// MEDICAL HISTORY SEARCH AND FILTER
// =========================================================

const searchInput = document.getElementById("historySearch");
const filterSelect = document.getElementById("historyFilter");
const tableBody = document.getElementById("historyTableBody");
const emptyMessage = document.getElementById("emptyMessage");

function filterHistory() {

    if (!searchInput || !filterSelect || !tableBody) return;

    const searchValue = searchInput.value.toLowerCase();
    const filterValue = filterSelect.value;

    const rows = tableBody.querySelectorAll("tr");

    let visibleCount = 0;

    rows.forEach(row => {

        const rowText = row.textContent.toLowerCase();
        const rowStatus = row.dataset.status;

        const matchesSearch = rowText.includes(searchValue);

        const matchesFilter =
            filterValue === "all" || rowStatus === filterValue;

        if (matchesSearch && matchesFilter) {
            row.style.display = "";
            visibleCount++;
        } else {
            row.style.display = "none";
        }

    });

    if (emptyMessage) {
        emptyMessage.hidden = visibleCount !== 0;
    }

}

if (searchInput) {
    searchInput.addEventListener("input", filterHistory);
}

if (filterSelect) {
    filterSelect.addEventListener("change", filterHistory);
}


// =========================================================
// VIEW MEDICAL RECORD DETAILS
// =========================================================

const recordModal = document.getElementById("recordModal");
const recordDetails = document.getElementById("recordDetails");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll(".view-btn").forEach(button => {

    button.addEventListener("click", () => {

        if (!recordModal || !recordDetails) return;

        const record = button.dataset.record || "";

        const details = record.split(" | ");

        const fields = [
            "Date",
            "Doctor",
            "Department",
            "Diagnosis"
        ];

        recordDetails.replaceChildren();

        details.forEach((value, index) => {

            const paragraph = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = fields[index] + ": ";
            paragraph.appendChild(strong);
            paragraph.appendChild(document.createTextNode(value));

            recordDetails.appendChild(paragraph);

        });

        recordModal.classList.add("show");

    });

});

function hideModal() {
    if (recordModal) {
        recordModal.classList.remove("show");
    }
}

if (closeModal) {
    closeModal.addEventListener("click", hideModal);
}

if (recordModal) {

    recordModal.addEventListener("click", event => {

        if (event.target === recordModal) {
            hideModal();
        }

    });

}

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        hideModal();
    }

});


// =========================================================
// DOWNLOAD MEDICAL HISTORY
// =========================================================

const downloadButton = document.getElementById("downloadHistory");

if (downloadButton) {

    downloadButton.addEventListener("click", () => {

        const rows = document.querySelectorAll(
            "#historyTableBody tr"
        );

        let csv = "Date,Doctor,Department,Diagnosis,Status\n";

        rows.forEach(row => {

            const cells = row.querySelectorAll("td");

            const values = [
                cells[0]?.textContent.trim(),
                cells[1]?.textContent.trim(),
                cells[2]?.textContent.trim(),
                cells[3]?.textContent.trim(),
                cells[4]?.textContent.trim()
            ];

            const escapedValues = values.map(value =>
                '"' + value.replace(/"/g, '""') + '"'
            );

            csv += escapedValues.join(",") + "\n";

        });

        const blob = new Blob([csv], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "patient_medical_history.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

    });

}
