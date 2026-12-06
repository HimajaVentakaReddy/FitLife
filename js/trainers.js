
// ==========================================
// FITLIFE TRAINER MANAGEMENT SYSTEM
// ==========================================


// GET HTML ELEMENTS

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

let editingTrainerId = null;


// CURRENT DATE

const today = new Date();

document.getElementById("currentDate").textContent =
    today.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });


// DEMO TRAINERS

const demoTrainers = [

    {
        id: 1,
        name: "Vikram Sharma",
        email: "vikram@fitlife.com",
        phone: "9876543210",
        specialization: "Strength Training",
        experience: 5,
        gender: "Male",
        availability: "Available",
        description: "Expert in strength training and muscle building."
    },

    {
        id: 2,
        name: "Sneha Reddy",
        email: "sneha@fitlife.com",
        phone: "9876543211",
        specialization: "Yoga",
        experience: 4,
        gender: "Female",
        availability: "Available",
        description: "Certified yoga instructor focusing on flexibility."
    },

    {
        id: 3,
        name: "Arjun Kumar",
        email: "arjun@fitlife.com",
        phone: "9876543212",
        specialization: "Cardio",
        experience: 6,
        gender: "Male",
        availability: "Unavailable",
        description: "Specialist in cardio fitness and endurance."
    },

    {
        id: 4,
        name: "Priya Nair",
        email: "priya@fitlife.com",
        phone: "9876543213",
        specialization: "Zumba",
        experience: 3,
        gender: "Female",
        availability: "Available",
        description: "Energetic Zumba trainer with group fitness experience."
    },

    {
        id: 5,
        name: "Rahul Verma",
        email: "rahul@fitlife.com",
        phone: "9876543214",
        specialization: "CrossFit",
        experience: 7,
        gender: "Male",
        availability: "Available",
        description: "Experienced CrossFit and functional fitness coach."
    },

    {
        id: 6,
        name: "Ananya Rao",
        email: "ananya@fitlife.com",
        phone: "9876543215",
        specialization: "Nutrition",
        experience: 4,
        gender: "Female",
        availability: "Unavailable",
        description: "Provides nutrition guidance and healthy diet planning."
    }

];


// LOAD TRAINERS FROM BROWSER STORAGE

let trainers = JSON.parse(localStorage.getItem("fitlifeTrainers"));

if (!Array.isArray(trainers)) {

    trainers = demoTrainers;

    saveTrainers();

}


// SAVE TRAINERS

function saveTrainers() {

    localStorage.setItem(
        "fitlifeTrainers",
        JSON.stringify(trainers)
    );

}


// SAFELY DISPLAY TEXT

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (character) {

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


// UPDATE TRAINER STATISTICS

function updateStatistics() {

    const available = trainers.filter(function (trainer) {
        return trainer.availability === "Available";
    }).length;

    const unavailable = trainers.filter(function (trainer) {
        return trainer.availability === "Unavailable";
    }).length;

    const specializations = new Set(
        trainers.map(function (trainer) {
            return trainer.specialization;
        })
    );

    document.getElementById("totalTrainers").textContent =
        trainers.length;

    document.getElementById("availableTrainers").textContent =
        available;

    document.getElementById("unavailableTrainers").textContent =
        unavailable;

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
            trainer.name.toLowerCase().includes(searchText) ||
            trainer.email.toLowerCase().includes(searchText);

        const matchesSpecialization =
            selectedSpecialization === "all" ||
            trainer.specialization === selectedSpecialization;

        const matchesAvailability =
            selectedAvailability === "all" ||
            trainer.availability === selectedAvailability;

        return matchesSearch &&
            matchesSpecialization &&
            matchesAvailability;

    });


    filteredTrainers.forEach(function (trainer) {

        const initials = trainer.name
            .split(" ")
            .map(function (word) {
                return word[0];
            })
            .join("")
            .substring(0, 2)
            .toUpperCase();


        const availabilityClass =
            trainer.availability === "Available"
                ? "available"
                : "unavailable";


        const card = document.createElement("div");

        card.className = "trainer-card";

        card.innerHTML = `

            <div class="trainer-card-top">

                <div class="trainer-avatar">
                    ${escapeHTML(initials)}
                </div>

                <span class="availability ${availabilityClass}">
                    ${escapeHTML(trainer.availability)}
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
                    <strong>${escapeHTML(trainer.experience)} Years</strong>
                </div>

                <div class="detail-item">
                    <p>PHONE NUMBER</p>
                    <strong>${escapeHTML(trainer.phone)}</strong>
                </div>

                <div class="detail-item">
                    <p>GENDER</p>
                    <strong>${escapeHTML(trainer.gender)}</strong>
                </div>

                <div class="detail-item">
                    <p>SPECIALIZATION</p>
                    <strong>${escapeHTML(trainer.specialization)}</strong>
                </div>

            </div>


            <p class="trainer-description">
                ${escapeHTML(trainer.description || "No description provided.")}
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


// OPEN ADD TRAINER MODAL

function openAddModal() {

    editingTrainerId = null;

    trainerForm.reset();

    document.getElementById("modalTitle").textContent =
        "Add New Trainer";

    document.getElementById("trainerAvailability").value =
        "Available";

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


// ADD BUTTON

addTrainerBtn.addEventListener("click", openAddModal);


// CLOSE BUTTONS

closeModal.addEventListener("click", hideModal);

cancelModal.addEventListener("click", hideModal);


// CLICK OUTSIDE MODAL

trainerModal.addEventListener("click", function (event) {

    if (event.target === trainerModal) {
        hideModal();
    }

});


// SAVE TRAINER

trainerForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name = document.getElementById("trainerName").value.trim();

    const email = document.getElementById("trainerEmail").value.trim().toLowerCase();

    const phone = document.getElementById("trainerPhone").value.trim();

    const specialization = document.getElementById("trainerSpecialization").value;

    const experience = Number(document.getElementById("trainerExperience").value);

    const gender = document.getElementById("trainerGender").value;

    const availability = document.getElementById("trainerAvailability").value;

    const description = document.getElementById("trainerDescription").value.trim();


    // CHECK DUPLICATE EMAIL

    const emailExists = trainers.some(function (trainer) {

        return trainer.email.toLowerCase() === email &&
            trainer.id !== editingTrainerId;

    });


    if (emailExists) {

        formMessage.style.color = "#ff8585";

        formMessage.textContent =
            "This email is already registered!";

        return;

    }


    // TRAINER DETAILS

    const trainerData = {

        id: editingTrainerId || Date.now(),

        name: name,

        email: email,

        phone: phone,

        specialization: specialization,

        experience: experience,

        gender: gender,

        availability: availability,

        description: description

    };


    if (editingTrainerId !== null) {

        const index = trainers.findIndex(function (trainer) {
            return trainer.id === editingTrainerId;
        });

        trainers[index] = trainerData;

        alert("Trainer details updated successfully!");

    } else {

        trainers.push(trainerData);

        alert("New trainer added successfully!");

    }


    saveTrainers();

    displayTrainers();

    hideModal();

});


// EDIT AND DELETE TRAINERS

trainerGrid.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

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

    const trainer = trainers.find(function (item) {
        return item.id === trainerId;
    });

    if (!trainer) {
        return;
    }

    editingTrainerId = trainerId;

    document.getElementById("modalTitle").textContent =
        "Edit Trainer Details";

    document.getElementById("trainerName").value = trainer.name;

    document.getElementById("trainerEmail").value = trainer.email;

    document.getElementById("trainerPhone").value = trainer.phone;

    document.getElementById("trainerSpecialization").value =
        trainer.specialization;

    document.getElementById("trainerExperience").value =
        trainer.experience;

    document.getElementById("trainerGender").value = trainer.gender;

    document.getElementById("trainerAvailability").value =
        trainer.availability;

    document.getElementById("trainerDescription").value =
        trainer.description || "";

    formMessage.textContent = "";

    trainerModal.classList.add("show");

}


// DELETE TRAINER

function deleteTrainer(trainerId) {

    const trainer = trainers.find(function (item) {
        return item.id === trainerId;
    });

    if (!trainer) {
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete " + trainer.name + "?"
    );

    if (!confirmDelete) {
        return;
    }

    trainers = trainers.filter(function (item) {
        return item.id !== trainerId;
    });

    saveTrainers();

    displayTrainers();

    alert("Trainer deleted successfully!");

}


// SEARCH

searchInput.addEventListener("input", displayTrainers);


// SPECIALIZATION FILTER

specializationFilter.addEventListener("change", displayTrainers);


// AVAILABILITY FILTER

availabilityFilter.addEventListener("change", displayTrainers);


// MOBILE SIDEBAR

const menuToggle = document.getElementById("menuToggle");

const sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", function () {

    sidebar.classList.toggle("open");

});


// CLOSE SIDEBAR AFTER NAVIGATION

document.querySelectorAll(".side-link").forEach(function (link) {

    link.addEventListener("click", function () {

        sidebar.classList.remove("open");

    });

});


// INITIAL DISPLAY

displayTrainers();

console.log("FitLife Trainer Management Loaded Successfully!");

