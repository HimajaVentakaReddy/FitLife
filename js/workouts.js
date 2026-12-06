
const API_URL = "https://fitlife-1-znar.onrender.com/api/workouts";
const TRAINER_API_URL = "https://fitlife-1-znar.onrender.com/api/trainers";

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

let workouts = [];
let trainers = [];
let editingWorkoutId = null;

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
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
        trainers = await apiRequest(TRAINER_API_URL) || [];
        loadTrainerOptions();
    } catch (error) {
        console.error("Trainer Load Error:", error);
    }
}

// LOAD TRAINER OPTIONS

function loadTrainerOptions() {
    const trainerSelect = document.getElementById("workoutTrainer");

    const previousValue = trainerSelect.value;

    trainerSelect.innerHTML =
        '<option value="">Select Trainer</option>';

    trainers.forEach(function (trainer) {
        const option = document.createElement("option");

        option.value = trainer.id;
        option.textContent = trainer.name;

        trainerSelect.appendChild(option);
    });

    if (previousValue) {
        trainerSelect.value = previousValue;
    }
}

// LOAD WORKOUTS

async function loadWorkouts() {
    try {
        workouts = await apiRequest(API_URL) || [];
        displayWorkouts();
    } catch (error) {
        console.error("Workout Load Error:", error);
        alert("Unable to load workouts. Please refresh the page.");
    }
}

// GET TRAINER NAME

function getTrainerName(workout) {
    if (workout.trainer && workout.trainer.name) {
        return workout.trainer.name;
    }

    return "Not assigned";
}

// GET TRAINER ID

function getTrainerId(workout) {
    return workout.trainer ? workout.trainer.id : "";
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

// CATEGORY ICONS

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

// STATISTICS

function updateStatistics() {
    const strength = workouts.filter(
        workout => workout.category === "Strength"
    ).length;

    const beginners = workouts.filter(
        workout => workout.difficultyLevel === "Beginner"
    ).length;

    const duration = workouts.reduce(function (total, workout) {
        return total + Number(workout.durationMinutes || 0);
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
        const trainerName = getTrainerName(workout);

        const matchesSearch =
            (workout.name || "").toLowerCase().includes(searchText) ||
            trainerName.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            workout.category === selectedCategory;

        const matchesLevel =
            selectedLevel === "all" ||
            workout.difficultyLevel === selectedLevel;

        return matchesSearch && matchesCategory && matchesLevel;
    });

    filteredWorkouts.forEach(function (workout) {
        const status = workout.status || "Active";

        const statusClass =
            status === "Active" ? "active-status" : "inactive-status";

        const card = document.createElement("div");

        card.className = "workout-card";

        card.innerHTML = `
            <div class="workout-card-top">

                <div class="workout-icon">
                    ${getWorkoutIcon(workout.category)}
                </div>

                <span class="status ${statusClass}">
                    ${escapeHTML(status)}
                </span>

            </div>

            <h3>${escapeHTML(workout.name)}</h3>

            <p class="workout-category">
                ${escapeHTML((workout.category || "").toUpperCase())}
            </p>

            <p class="workout-description">
                ${escapeHTML(workout.description || "No description provided.")}
            </p>

            <div class="workout-details">

                <div class="workout-detail">
                    <p>DURATION</p>
                    <strong>${escapeHTML(workout.durationMinutes)} Minutes</strong>
                </div>

                <div class="workout-detail">
                    <p>CALORIES</p>
                    <strong>Not recorded</strong>
                </div>

                <div class="workout-detail">
                    <p>DIFFICULTY</p>
                    <strong>${escapeHTML(workout.difficultyLevel)}</strong>
                </div>

                <div class="workout-detail">
                    <p>CATEGORY</p>
                    <strong>${escapeHTML(workout.category)}</strong>
                </div>

            </div>

            <p class="trainer-info">
                Assigned Trainer:
                <strong>${escapeHTML(getTrainerName(workout))}</strong>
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

async function openAddModal() {
    editingWorkoutId = null;

    workoutForm.reset();

    document.getElementById("modalTitle").textContent =
        "Add New Workout";

    document.getElementById("workoutStatus").value = "Active";

    formMessage.textContent = "";

    await loadTrainers();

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

// ADD / UPDATE WORKOUT

workoutForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("workoutName").value.trim();

    const category = document.getElementById("workoutCategory").value;

    const difficultyLevel = document.getElementById("workoutLevel").value;

    const durationMinutes = Number(
        document.getElementById("workoutDuration").value
    );

    const trainerId = Number(
        document.getElementById("workoutTrainer").value
    );

    const status = document.getElementById("workoutStatus").value;

    const description =
        document.getElementById("workoutDescription").value.trim();

    const duplicate = workouts.some(function (workout) {
        return (workout.name || "").toLowerCase() === name.toLowerCase() &&
            workout.id !== editingWorkoutId;
    });

    if (duplicate) {
        formMessage.style.color = "#ff8585";
        formMessage.textContent = "A workout with this name already exists!";
        return;
    }

    if (!name || !durationMinutes || durationMinutes <= 0) {
        formMessage.style.color = "#ff8585";
        formMessage.textContent = "Please enter a valid name and duration.";
        return;
    }

    if (!trainerId) {
        formMessage.style.color = "#ff8585";
        formMessage.textContent = "Please select a trainer.";
        return;
    }

    const workoutData = {
        name: name,
        category: category,
        difficultyLevel: difficultyLevel,
        durationMinutes: durationMinutes,
        description: description,
        status: status,
        trainer: {
            id: trainerId
        }
    };

    try {
        if (editingWorkoutId !== null) {
            await apiRequest(
                API_URL + "/" + editingWorkoutId,
                "PUT",
                workoutData
            );

            alert("Workout updated successfully!");
        } else {
            await apiRequest(API_URL, "POST", workoutData);

            alert("New workout added successfully!");
        }

        await loadWorkouts();
        hideModal();

    } catch (error) {
        console.error("Save Error:", error);

        formMessage.style.color = "#ff8585";
        formMessage.textContent =
            "Unable to save workout. Please check the details.";
    }
});

// EDIT / DELETE BUTTONS

workoutGrid.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) return;

    const workoutId = Number(button.dataset.id);

    if (button.classList.contains("edit-btn")) {
        editWorkout(workoutId);
    }

    if (button.classList.contains("delete-btn")) {
        deleteWorkout(workoutId);
    }
});

// EDIT WORKOUT

async function editWorkout(workoutId) {
    const workout = workouts.find(item => item.id === workoutId);

    if (!workout) return;

    editingWorkoutId = workoutId;

    await loadTrainers();

    document.getElementById("modalTitle").textContent =
        "Edit Workout";

    document.getElementById("workoutName").value = workout.name || "";

    document.getElementById("workoutCategory").value =
        workout.category || "";

    document.getElementById("workoutLevel").value =
        workout.difficultyLevel || "";

    document.getElementById("workoutDuration").value =
        workout.durationMinutes || "";

    document.getElementById("workoutCalories").value = "";

    document.getElementById("workoutTrainer").value =
        getTrainerId(workout);

    document.getElementById("workoutStatus").value =
        workout.status || "Active";

    document.getElementById("workoutDescription").value =
        workout.description || "";

    formMessage.textContent = "";

    workoutModal.classList.add("show");
}

// DELETE WORKOUT

async function deleteWorkout(workoutId) {
    const workout = workouts.find(item => item.id === workoutId);

    if (!workout) return;

    const confirmDelete = confirm(
        "Are you sure you want to delete " + workout.name + "?"
    );

    if (!confirmDelete) return;

    try {
        await apiRequest(API_URL + "/" + workoutId, "DELETE");

        workouts = workouts.filter(item => item.id !== workoutId);

        displayWorkouts();

        alert("Workout deleted successfully!");

    } catch (error) {
        console.error("Delete Error:", error);

        alert("Unable to delete workout. Error: " + error.message);
    }
}

// SEARCH AND FILTERS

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

// INITIAL LOAD

async function initializeWorkouts() {
    await loadTrainers();
    await loadWorkouts();
}

initializeWorkouts();

console.log("FitLife Workout Management Connected to Live API!");
