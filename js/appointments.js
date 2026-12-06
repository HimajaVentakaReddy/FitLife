
const STORAGE_KEY = "fitlifeAppointments";

let appointments = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const memberSelect = document.getElementById("memberName");
const trainerSelect = document.getElementById("trainerName");
const workoutSelect = document.getElementById("workoutName");
const modal = document.getElementById("appointmentModal");
const form = document.getElementById("appointmentForm");

function saveAppointments() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Load members from Member Management, or use demo choices.
function loadMembers() {
    let members = JSON.parse(localStorage.getItem("fitlifeMembers")) || [];

    if (members.length === 0) {
        members = [
            { name: "Rahul Sharma" },
            { name: "Priya Reddy" },
            { name: "Arjun Kumar" },
            { name: "Sneha Rao" },
            { name: "Kiran Patel" }
        ];
    }

    memberSelect.innerHTML = members.map(member => {
        const name = member.name || member.fullName || member.memberName || "Unnamed Member";
        return `<option value="${escapeHTML(name)}">${escapeHTML(name)}</option>`;
    }).join("");
}

// Load trainers from Trainer Management.
function loadTrainers() {
    let trainers = JSON.parse(localStorage.getItem("fitlifeTrainers")) || [];

    if (trainers.length === 0) {
        trainers = [
            { name: "Vikram Sharma" },
            { name: "Sneha Reddy" },
            { name: "Arjun Kumar" },
            { name: "Priya Nair" },
            { name: "Rahul Verma" }
        ];
    }

    trainerSelect.innerHTML = trainers.map(trainer => {
        const name = trainer.name || trainer.fullName || trainer.trainerName;
        return `<option value="${escapeHTML(name)}">${escapeHTML(name)}</option>`;
    }).join("");
}

// Load workout programs from Workout Management.
function loadWorkouts() {
    let workouts = JSON.parse(localStorage.getItem("fitlifeWorkouts")) || [];

    if (workouts.length === 0) {
        workouts = [
            { name: "Full Body Strength" },
            { name: "Power Yoga" },
            { name: "HIIT Cardio Blast" },
            { name: "CrossFit Challenge" },
            { name: "Dance Fitness" },
            { name: "Muscle Building" }
        ];
    }

    workoutSelect.innerHTML = workouts.map(workout => {
        const name = workout.name || workout.workoutName || workout.title;
        return `<option value="${escapeHTML(name)}">${escapeHTML(name)}</option>`;
    }).join("");
}

function updateStats() {
    document.getElementById("totalCount").textContent = appointments.length;

    document.getElementById("scheduledCount").textContent =
        appointments.filter(item => item.status === "Scheduled").length;

    document.getElementById("completedCount").textContent =
        appointments.filter(item => item.status === "Completed").length;

    document.getElementById("cancelledCount").textContent =
        appointments.filter(item => item.status === "Cancelled").length;
}

function displayAppointments() {
    const table = document.getElementById("appointmentTable");
    const search = document.getElementById("searchInput").value.toLowerCase();
    const status = document.getElementById("statusFilter").value;

    const filtered = appointments.filter(item => {
        const matchesSearch =
            item.member.toLowerCase().includes(search) ||
            item.trainer.toLowerCase().includes(search) ||
            item.workout.toLowerCase().includes(search);

        const matchesStatus = status === "All" || item.status === status;

        return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" class="empty-row">No appointments found.</td>
            </tr>`;
        updateStats();
        return;
    }

    table.innerHTML = filtered.map(item => `
        <tr>
            <td class="member-cell">${escapeHTML(item.member)}</td>
            <td>${escapeHTML(item.trainer)}</td>
            <td>${escapeHTML(item.workout)}</td>
            <td class="date-cell">
                ${escapeHTML(item.date)}<br>
                ${escapeHTML(item.time)}
            </td>
            <td>
                <span class="status status-${escapeHTML(item.status)}">
                    ${escapeHTML(item.status)}
                </span>
            </td>
            <td>
                <button class="action-btn" onclick="editAppointment('${item.id}')">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteAppointment('${item.id}')">Delete</button>
            </td>
        </tr>
    `).join("");

    updateStats();
}

function openModal() {
    form.reset();
    document.getElementById("appointmentId").value = "";
    document.getElementById("modalTitle").textContent = "New Appointment";
    document.getElementById("appointmentDate").min =
        new Date().toISOString().split("T")[0];

    loadMembers();
    loadTrainers();
    loadWorkouts();

    modal.classList.add("show");
}

function closeModal() {
    modal.classList.remove("show");
}

document.getElementById("addAppointmentBtn").addEventListener("click", openModal);

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancelModalBtn").addEventListener("click", closeModal);

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("appointmentId").value;

    const appointment = {
        id: id || Date.now().toString(),
        member: memberSelect.value,
        trainer: trainerSelect.value,
        workout: workoutSelect.value,
        date: document.getElementById("appointmentDate").value,
        time: document.getElementById("appointmentTime").value,
        status: document.getElementById("appointmentStatus").value
    };

    if (!appointment.member || !appointment.trainer || !appointment.workout) {
        alert("Please select a member, trainer and workout.");
        return;
    }

    if (id) {
        const index = appointments.findIndex(item => item.id === id);

        if (index !== -1) {
            appointments[index] = appointment;
        }
    } else {
        appointments.push(appointment);
    }

    saveAppointments();
    displayAppointments();
    closeModal();

    alert(id ? "Appointment updated successfully!" : "Appointment booked successfully!");
});

function editAppointment(id) {
    const appointment = appointments.find(item => item.id === id);

    if (!appointment) return;

    loadMembers();
    loadTrainers();
    loadWorkouts();

    document.getElementById("appointmentId").value = appointment.id;
    memberSelect.value = appointment.member;
    trainerSelect.value = appointment.trainer;
    workoutSelect.value = appointment.workout;
    document.getElementById("appointmentDate").value = appointment.date;
    document.getElementById("appointmentTime").value = appointment.time;
    document.getElementById("appointmentStatus").value = appointment.status;

    document.getElementById("modalTitle").textContent = "Edit Appointment";
    modal.classList.add("show");
}

function deleteAppointment(id) {
    if (!confirm("Are you sure you want to delete this appointment?")) {
        return;
    }

    appointments = appointments.filter(item => item.id !== id);

    saveAppointments();
    displayAppointments();
}

document.getElementById("searchInput").addEventListener("input", displayAppointments);
document.getElementById("statusFilter").addEventListener("change", displayAppointments);

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        closeModal();
    }
});

// Initial page setup.
loadMembers();
loadTrainers();
loadWorkouts();
displayAppointments();
