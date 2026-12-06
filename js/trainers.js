
const API_URL = "https://fitlife-1-znar.onrender.com/api/trainers";

const trainerModal = document.getElementById("trainerModal");
const trainerForm = document.getElementById("trainerForm");
const trainerGrid = document.getElementById("trainerGrid");
const addTrainerBtn = document.getElementById("addTrainerBtn");
const closeModal = document.getElementById("closeModal");
const cancelModal = document.getElementById("cancelModal");
const searchInput = document.getElementById("searchInput");
const specializationFilter = document.getElementById("specializationFilter");
const availabilityFilter = document.getElementById("availabilityFilter");
const formMessage = document.getElementById("formMessage");

let trainers = [];
let editingTrainerId = null;

const today = new Date();

document.getElementById("currentDate").textContent =
    today.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

// API REQUEST

async function apiRequest(url, method = "GET", data = null) {
    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "API Error: " + response.status);
    }

    if (response.status === 204) return null;

    const text = await response.text();

    if (!text) return null;

    try {
        return JSON.parse(text);
    } catch {
        return text;
    }
}

// LOAD TRAINERS

async function loadTrainers() {
    try {
        trainers = await apiRequest(API_URL) || [];
        displayTrainers();
    } catch (error) {
        console.error("Load Error:", error);
        alert("Unable to load trainers. Please refresh the page.");
    }
}

// AVAILABILITY

function getAvailability(trainer) {
    return trainer.status === "Inactive" ||
           trainer.status === "Unavailable"
        ? "Unavailable"
        : "Available";
}

// SAFE TEXT

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// STATISTICS

function updateStatistics() {
    const available = trainers.filter(
        trainer => getAvailability(trainer) === "Available"
    ).length;

    const unavailable = trainers.length - available;

    const specializations = new Set(
        trainers.map(trainer => trainer.specialization).filter(Boolean)
    );

    document.getElementById("totalTrainers").textContent = trainers.length;
    document.getElementById("availableTrainers").textContent = available;
    document.getElementById("unavailableTrainers").textContent = unavailable;
    document.getElementById("specializationCount").textContent =
        specializations.size;
}

// DISPLAY TRAINERS

function displayTrainers() {
    trainerGrid.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();
    const selectedSpecialization = specializationFilter.value;
    const selectedAvailability = availabilityFilter.value;

    const filteredTrainers = trainers.filter(function (trainer) {
        const matchesSearch =
            (trainer.name || "").toLowerCase().includes(searchText) ||
            (trainer.email || "").toLowerCase().includes(searchText);

        const matchesSpecialization =
            selectedSpecialization === "all" ||
            trainer.specialization === selectedSpecialization;

        const matchesAvailability =
            selectedAvailability === "all" ||
            getAvailability(trainer) === selectedAvailability;

        return matchesSearch &&
            matchesSpecialization &&
            matchesAvailability;
    });

    filteredTrainers.forEach(function (trainer) {
        const initials = (trainer.name || "T")
            .split(" ")
            .map(word => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();

        const availability = getAvailability(trainer);

        const availabilityClass =
            availability === "Available" ? "available" : "unavailable";

        const card = document.createElement("div");

        card.className = "trainer-card";

        card.innerHTML = `
            <div class="trainer-card-top">
                <div class="trainer-avatar">
                    ${escapeHTML(initials)}
                </div>

                <span class="availability ${availabilityClass}">
                    ${escapeHTML(availability)}
                </span>
            </div>

            <h3>${escapeHTML(trainer.name)}</h3>

            <p class="trainer-email">
                ${escapeHTML(trainer.email)}
            </p>

            <span class="specialization">
                ${escapeHTML(trainer.specialization)}
            </span>

            <div class="trainer-details">

                <div class="detail-item">
                    <p>EXPERIENCE</p>
                    <strong>${escapeHTML(trainer.experienceYears)} Years</strong>
                </div>

                <div class="detail-item">
                    <p>PHONE NUMBER</p>
                    <strong>${escapeHTML(trainer.phone)}</strong>
                </div>

                <div class="detail-item">
                    <p>GENDER</p>
                    <strong>Not stored</strong>
                </div>

                <div class="detail-item">
                    <p>SPECIALIZATION</p>
                    <strong>${escapeHTML(trainer.specialization)}</strong>
                </div>

            </div>

            <p class="trainer-description">
                Additional description not stored in database.
            </p>

            <div class="trainer-actions">
                <button class="edit-btn" data-id="${trainer.id}">
                    Edit Details
                </button>

                <button class="delete-btn" data-id="${trainer.id}">
                    Delete
                </button>
            </div>
        `;

        trainerGrid.appendChild(card);
    });

    document.getElementById("emptyState").classList.toggle(
        "show",
        filteredTrainers.length === 0
    );

    updateStatistics();
}

// OPEN ADD MODAL

function openAddModal() {
    editingTrainerId = null;
    trainerForm.reset();

    document.getElementById("modalTitle").textContent = "Add New Trainer";

    document.getElementById("trainerAvailability").value = "Available";

    formMessage.textContent = "";

    trainerModal.classList.add("show");
}

// CLOSE MODAL

function hideModal() {
    trainerModal.classList.remove("show");
    trainerForm.reset();
    editingTrainerId = null;
    formMessage.textContent = "";
}

addTrainerBtn.addEventListener("click", openAddModal);

closeModal.addEventListener("click", hideModal);
cancelModal.addEventListener("click", hideModal);

trainerModal.addEventListener("click", function (event) {
    if (event.target === trainerModal) {
        hideModal();
    }
});

// ADD / UPDATE TRAINER

trainerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("trainerName").value.trim();
    const email = document.getElementById("trainerEmail").value.trim().toLowerCase();
    const phone = document.getElementById("trainerPhone").value.trim();
    const specialization = document.getElementById("trainerSpecialization").value;
    const experienceYears = Number(
        document.getElementById("trainerExperience").value
    );
    const availability =
        document.getElementById("trainerAvailability").value;

    const emailExists = trainers.some(function (trainer) {
        return (trainer.email || "").toLowerCase() === email &&
            trainer.id !== editingTrainerId;
    });

    if (emailExists) {
        formMessage.style.color = "#ff8585";
        formMessage.textContent = "This email is already registered!";
        return;
    }

    if (!name || !email || !specialization || experienceYears < 0) {
        formMessage.style.color = "#ff8585";
        formMessage.textContent = "Please enter valid trainer details.";
        return;
    }

    // MATCH JAVA BACKEND FIELDS

    const trainerData = {
        name: name,
        email: email,
        phone: phone,
        specialization: specialization,
        experienceYears: experienceYears,
        status: availability === "Available" ? "Active" : "Inactive"
    };

    try {
        if (editingTrainerId !== null) {
            await apiRequest(
                API_URL + "/" + editingTrainerId,
                "PUT",
                trainerData
            );

            alert("Trainer updated successfully!");
        } else {
            await apiRequest(API_URL, "POST", trainerData);

            alert("New trainer added successfully!");
        }

        await loadTrainers();
        hideModal();

    } catch (error) {
        console.error("Save Error:", error);

        formMessage.style.color = "#ff8585";
        formMessage.textContent =
            "Unable to save trainer. Please check the details.";
    }
});

// EDIT / DELETE BUTTONS

trainerGrid.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) return;

    const trainerId = Number(button.dataset.id);

    if (button.classList.contains("edit-btn")) {
        editTrainer(trainerId);
    }

    if (button.classList.contains("delete-btn")) {
        deleteTrainer(trainerId);
    }
});

// EDIT TRAINER

function editTrainer(trainerId) {
    const trainer = trainers.find(item => item.id === trainerId);

    if (!trainer) return;

    editingTrainerId = trainerId;

    document.getElementById("modalTitle").textContent =
        "Edit Trainer Details";

    document.getElementById("trainerName").value = trainer.name || "";
    document.getElementById("trainerEmail").value = trainer.email || "";
    document.getElementById("trainerPhone").value = trainer.phone || "";

    document.getElementById("trainerSpecialization").value =
        trainer.specialization || "";

    document.getElementById("trainerExperience").value =
        trainer.experienceYears ?? 0;

    document.getElementById("trainerGender").value = "";

    document.getElementById("trainerAvailability").value =
        getAvailability(trainer);

    document.getElementById("trainerDescription").value = "";

    formMessage.textContent = "";

    trainerModal.classList.add("show");
}

// DELETE TRAINER

async function deleteTrainer(trainerId) {
    const trainer = trainers.find(item => item.id === trainerId);

    if (!trainer) return;

    const confirmDelete = confirm(
        "Are you sure you want to delete " + trainer.name + "?"
    );

    if (!confirmDelete) return;

    try {
        await apiRequest(API_URL + "/" + trainerId, "DELETE");

        trainers = trainers.filter(item => item.id !== trainerId);

        displayTrainers();

        alert("Trainer deleted successfully!");

    } catch (error) {
        console.error("Delete Error:", error);

        alert("Unable to delete trainer. Error: " + error.message);
    }
}

// SEARCH AND FILTERS

searchInput.addEventListener("input", displayTrainers);

specializationFilter.addEventListener("change", displayTrainers);

availabilityFilter.addEventListener("change", displayTrainers);

// MOBILE SIDEBAR

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", function () {
    sidebar.classList.toggle("open");
});

document.querySelectorAll(".side-link").forEach(function (link) {
    link.addEventListener("click", function () {
        sidebar.classList.remove("open");
    });
});

// INITIAL LOAD

loadTrainers();

console.log("FitLife Trainer Management Connected to Live API!");
