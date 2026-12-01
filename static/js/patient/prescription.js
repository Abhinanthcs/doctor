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
   SEARCH AND FILTER
========================= */
const prescriptionSearch = document.getElementById("prescriptionSearch");
const prescriptionFilter = document.getElementById("prescriptionFilter");
const prescriptionCards = document.querySelectorAll(".prescription-card");
const noPrescriptions = document.getElementById("noPrescriptions");

function filterPrescriptions() {
    const searchValue = prescriptionSearch.value.toLowerCase().trim();
    const filterValue = prescriptionFilter.value;

    let visibleCount = 0;

    prescriptionCards.forEach(card => {
        const searchText = card.dataset.search.toLowerCase();
        const status = card.dataset.status;

        const matchesSearch = searchText.includes(searchValue);
        const matchesFilter = filterValue === "all" || status === filterValue;

        if (matchesSearch && matchesFilter) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noPrescriptions.style.display = visibleCount === 0 ? "block" : "none";
}

prescriptionSearch.addEventListener("input", filterPrescriptions);
prescriptionFilter.addEventListener("change", filterPrescriptions);

/* =========================
   PRESCRIPTION DETAILS MODAL
========================= */
const prescriptionModal = document.getElementById("prescriptionModal");
const closePrescription = document.getElementById("closePrescription");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const prescriptionDetails = document.getElementById("prescriptionDetails");
const modalPrint = document.getElementById("modalPrint");

const viewButtons = document.querySelectorAll(".view-prescription-btn");

viewButtons.forEach(button => {
    button.addEventListener("click", () => {

        const doctor = button.dataset.doctor;
        const department = button.dataset.department;
        const date = button.dataset.date;
        const diagnosis = button.dataset.diagnosis;
        const status = button.dataset.status;
        const instructions = button.dataset.instructions;
        const medicines = button.dataset.medicines.split(";");

        let medicineHTML = "";

        medicines.forEach(medicine => {
            const parts = medicine.split("|");

            medicineHTML += `
                <div class="modal-medicine">
                    <h4>${parts[0] || "Medicine"}</h4>
                    <p><strong>Dosage:</strong> ${parts[1] || "-"}</p>
                    <p><strong>Duration:</strong> ${parts[2] || "-"}</p>
                </div>
            `;
        });

        prescriptionDetails.innerHTML = `
            <div class="modal-info-grid">

                <div class="modal-info-item">
                    <span>Doctor</span>
                    <strong>${doctor}</strong>
                </div>

                <div class="modal-info-item">
                    <span>Department</span>
                    <strong>${department}</strong>
                </div>

                <div class="modal-info-item">
                    <span>Prescription Date</span>
                    <strong>${date}</strong>
                </div>

                <div class="modal-info-item">
                    <span>Status</span>
                    <strong>${status}</strong>
                </div>

                <div class="modal-info-item">
                    <span>Diagnosis</span>
                    <strong>${diagnosis}</strong>
                </div>

            </div>

            <div class="modal-medicine-section">
                <h3><i class="fas fa-capsules"></i> Medicines</h3>
                ${medicineHTML}
            </div>

            <div class="modal-instructions">
                <h4><i class="fas fa-info-circle"></i> Instructions</h4>
                <p>${instructions}</p>
            </div>
        `;

        prescriptionModal.classList.add("show");
    });
});

/* =========================
   CLOSE MODAL
========================= */
function closePrescriptionModal() {
    prescriptionModal.classList.remove("show");
}

closePrescription.addEventListener("click", closePrescriptionModal);
modalCloseBtn.addEventListener("click", closePrescriptionModal);

prescriptionModal.addEventListener("click", event => {
    if (event.target === prescriptionModal) {
        closePrescriptionModal();
    }
});

/* =========================
   ESCAPE KEY
========================= */
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closePrescriptionModal();
        sidebar.classList.remove("open");
        sidebarOverlay.classList.remove("show");
    }
});

/* =========================
   PRINT
========================= */
const printButtons = document.querySelectorAll(".print-prescription-btn");

printButtons.forEach(button => {
    button.addEventListener("click", () => {
        window.print();
    });
});

modalPrint.addEventListener("click", () => {
    window.print();
});