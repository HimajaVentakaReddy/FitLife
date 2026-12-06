
// ==========================================
// FITLIFE WORKOUT MANAGEMENT SYSTEM
// ==========================================


// GET HTML ELEMENTS

const workoutModal = document.getElementById("workoutModal");
const workoutForm = document.getElementById("workoutForm");
const workoutGrid = document.getElementById("workoutGrid");

const addWorkoutBtn = document.getElementById("addWorkoutBtn");
const closeModal = document.getElementById("closeModal");
const cancelModal = document.getElementById("cancelModal");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const levelFilter = document.getElementById("levelFilter");

const formMessage = document.getElementById("formMessage");

let editingWorkoutId = null;


// CURRENT DATE

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });


// SAMPLE WORKOUTS

const demoWorkouts = [

    {
        id: 1,
        name: "Full Body Strength",
        category: "Strength",
        level: "Beginner",
        duration: 45,
        calories: 300,
        trainer: "Vikram Sharma",
        status: "Active",
        description: "A complete beginner-friendly strength program."
    },

    {
        id: 2,
        name: "Power Yoga",
        category: "Yoga",
        level: "Intermediate",
        duration: 60,
        calories: 250,
        trainer: "Sneha Reddy",
        status: "Active",
        description: "Improve flexibility, balance and mental focus."
    },

    {
        id: 3,
        name: "HIIT Cardio Blast",
        category: "Cardio",
        level: "Advanced",
        duration: 30,
        calories: 400,
        trainer: "Arjun Kumar",
        status: "Active",
        description: "High intensity interval training for endurance."
    },

    {
        id: 4,
        name: "CrossFit Challenge",
        category: "CrossFit",
        level: "Advanced",
        duration: 50,
        calories: 500,
        trainer: "Rahul Verma",
        status: "Active",
        description: "Functional exercises to improve overall fitness."
    },

    {
        id: 5,
        name: "Dance Fitness",
        category: "Zumba",
        level: "Beginner",
        duration: 40,
        calories: 350,
        trainer: "Priya Nair",
        status: "Active",
        description: "Enjoy energetic dance workouts and stay active."
    },

    {
        id: 6,
        name: "Muscle Building",
        category: "Strength",
        level: "Intermediate",
        duration: 55,
        calories: 380,
        trainer: "Vikram Sharma",
        status: "Inactive",
        description: "Build muscle through structured resistance training."
    }

];


// LOAD WORKOUTS

let workouts = JSON.parse(localStorage.getItem("fitlifeWorkouts"));

if (!Array.isArray(workouts)) {

    workouts = demoWorkouts;

    saveWorkouts();

}


// SAVE WORKOUTS

function saveWorkouts() {

    localStorage.setItem(
        "fitlifeWorkouts",
        JSON.stringify(workouts)
    );

}


// ESCAPE DISPLAYED TEXT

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


// WORKOUT CATEGORY ICONS

function getWorkoutIcon(category) {

    const icons = {
        Strength: "🏋",
        Cardio: "🏃",
        Yoga: "🧘",
        CrossFit: "⚡",
        Zumba: "💃"
    };

    return icons[category] || "💪";

}


// LOAD TRAINERS FROM MEMBER MANAGEMENT STORAGE

function loadTrainerOptions() {

    const trainerSelect = document.getElementById("workoutTrainer");

    const previousValue = trainerSelect.value;

    trainerSelect.innerHTML = '<option value="">Select Trainer</option>';

    const trainers = JSON.parse(
        localStorage.getItem("fitlifeTrainers")
    ) || [];

    if (trainers.length === 0) {

        const option = document.createElement("option");

        option.value = "Not assigned";
        option.textContent = "No trainers registered yet";

        trainerSelect.appendChild(option);

        return;
    }

    trainers.forEach(function (trainer) {

        const option = document.createElement("option");

        option.value = trainer.name;
        option.textContent = trainer.name;

        trainerSelect.appendChild(option);

    });

    trainerSelect.value = previousValue;

}


// UPDATE STATISTICS

function updateStatistics() {

    const strength = workouts.filter(function (workout) {
        return workout.category === "Strength";
    }).length;

    const beginners = workouts.filter(function (workout) {
        return workout.level === "Beginner";
    }).length;

    const duration = workouts.reduce(function (total, workout) {
        return total + Number(workout.duration);
    }, 0);

    document.getElementById("totalWorkouts").textContent =
        workouts.length;

    document.getElementById("strengthCount").textContent =
        strength;

    document.getElementById("beginnerCount").textContent =
        beginners;

    document.getElementById("totalDuration").textContent =
        duration;

}


// DISPLAY WORKOUTS

function displayWorkouts() {

    workoutGrid.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const selectedLevel = levelFilter.value;


    const filteredWorkouts = workouts.filter(function (workout) {

        const matchesSearch =
            workout.name.toLowerCase().includes(searchText) ||
            workout.trainer.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            workout.category === selectedCategory;

        const matchesLevel =
            selectedLevel === "all" ||
            workout.level === selectedLevel;

        return matchesSearch && matchesCategory && matchesLevel;

    });


    filteredWorkouts.forEach(function (workout) {

        const statusClass =
            workout.status === "Active"
                ? "active-status"
                : "inactive-status";


        const card = document.createElement("div");

        card.className = "workout-card";

        card.innerHTML = `

            <div class="workout-card-top">

                <div class="workout-icon">
                    ${getWorkoutIcon(workout.category)}
                </div>

                <span class="status ${statusClass}">
                    ${escapeHTML(workout.status)}
                </span>

            </div>


            <h3>${escapeHTML(workout.name)}</h3>

            <p class="workout-category">
                ${escapeHTML(workout.category.toUpperCase())}
            </p>


            <p class="workout-description">
                ${escapeHTML(workout.description)}
            </p>


            <div class="workout-details">

                <div class="workout-detail">
                    <p>DURATION</p>
                    <strong>${escapeHTML(workout.duration)} Minutes</strong>
                </div>

                <div class="workout-detail">
                    <p>CALORIES</p>
                    <strong>${escapeHTML(workout.calories)} Kcal*</strong>
                </div>

                <div class="workout-detail">
                    <p>DIFFICULTY</p>
                    <strong>${escapeHTML(workout.level)}</strong>
                </div>

                <div class="workout-detail">
                    <p>CATEGORY</p>
                    <strong>${escapeHTML(workout.category)}</strong>
                </div>

            </div>


            <p class="trainer-info">
                Assigned Trainer:
                <strong>${escapeHTML(workout.trainer)}</strong>
            </p>


            <div class="workout-actions">

                <button class="edit-btn" data-id="${workout.id}">
                    Edit Workout
                </button>

                <button class="delete-btn" data-id="${workout.id}">
                    Delete
                </button>

            </div>

        `;

        workoutGrid.appendChild(card);

    });


    document.getElementById("emptyState").classList.toggle(
        "show",
        filteredWorkouts.length === 0
    );

    updateStatistics();

}


// OPEN ADD MODAL

function openAddModal() {

    editingWorkoutId = null;

    workoutForm.reset();

    document.getElementById("modalTitle").textContent =
        "Add New Workout";

    document.getElementById("workoutStatus").value = "Active";

    formMessage.textContent = "";

    loadTrainerOptions();

    workoutModal.classList.add("show");

}


// CLOSE MODAL

function hideModal() {

    workoutModal.classList.remove("show");

    workoutForm.reset();

    editingWorkoutId = null;

    formMessage.textContent = "";

}


// BUTTON EVENTS

addWorkoutBtn.addEventListener("click", openAddModal);

closeModal.addEventListener("click", hideModal);

cancelModal.addEventListener("click", hideModal);


workoutModal.addEventListener("click", function (event) {

    if (event.target === workoutModal) {
        hideModal();
    }

});


// SAVE WORKOUT

workoutForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name = document.getElementById("workoutName").value.trim();

    const category = document.getElementById("workoutCategory").value;

    const level = document.getElementById("workoutLevel").value;

    const duration = Number(document.getElementById("workoutDuration").value);

    const calories = Number(document.getElementById("workoutCalories").value);

    const trainer = document.getElementById("workoutTrainer").value;

    const status = document.getElementById("workoutStatus").value;

    const description = document.getElementById("workoutDescription").value.trim();


    // CHECK DUPLICATE WORKOUT NAME

    const duplicate = workouts.some(function (workout) {

        return workout.name.toLowerCase() === name.toLowerCase() &&
            workout.id !== editingWorkoutId;

    });


    if (duplicate) {

        formMessage.style.color = "#ff8585";

        formMessage.textContent =
            "A workout with this name already exists!";

        return;

    }


    if (trainer === "Not assigned" || !trainer) {

        formMessage.style.color = "#ff8585";

        formMessage.textContent =
            "Please register a trainer before adding workouts.";

        return;

    }


    const workoutData = {

        id: editingWorkoutId || Date.now(),

        name: name,

        category: category,

        level: level,

        duration: duration,

        calories: calories,

        trainer: trainer,

        status: status,

        description: description

    };


    if (editingWorkoutId !== null) {

        const index = workouts.findIndex(function (workout) {
            return workout.id === editingWorkoutId;
        });

        if (index === -1) {
            return;
        }

        workouts[index] = workoutData;

        alert("Workout updated successfully!");

    } else {

        workouts.push(workoutData);

        alert("New workout added successfully!");

    }


    saveWorkouts();

    displayWorkouts();

    hideModal();

});


// EDIT AND DELETE BUTTONS

workoutGrid.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const workoutId = Number(button.dataset.id);

    if (button.classList.contains("edit-btn")) {

        editWorkout(workoutId);

    }

    if (button.classList.contains("delete-btn")) {

        deleteWorkout(workoutId);

    }

});


// EDIT WORKOUT

function editWorkout(workoutId) {

    const workout = workouts.find(function (item) {
        return item.id === workoutId;
    });

    if (!workout) {
        return;
    }

    editingWorkoutId = workoutId;

    loadTrainerOptions();

    document.getElementById("modalTitle").textContent =
        "Edit Workout";

    document.getElementById("workoutName").value = workout.name;

    document.getElementById("workoutCategory").value = workout.category;

    document.getElementById("workoutLevel").value = workout.level;

    document.getElementById("workoutDuration").value = workout.duration;

    document.getElementById("workoutCalories").value = workout.calories;

    document.getElementById("workoutTrainer").value = workout.trainer;

    document.getElementById("workoutStatus").value = workout.status;

    document.getElementById("workoutDescription").value =
        workout.description;

    formMessage.textContent = "";

    workoutModal.classList.add("show");

}


// DELETE WORKOUT

function deleteWorkout(workoutId) {

    const workout = workouts.find(function (item) {
        return item.id === workoutId;
    });

    if (!workout) {
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete " + workout.name + "?"
    );

    if (!confirmDelete) {
        return;
    }

    workouts = workouts.filter(function (item) {
        return item.id !== workoutId;
    });

    saveWorkouts();

    displayWorkouts();

    alert("Workout deleted successfully!");

}


// SEARCH AND FILTER EVENTS

searchInput.addEventListener("input", displayWorkouts);

categoryFilter.addEventListener("change", displayWorkouts);

levelFilter.addEventListener("change", displayWorkouts);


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


// INITIALIZE PAGE

loadTrainerOptions();

displayWorkouts();

console.log("FitLife Workout Management Loaded Successfully!");

