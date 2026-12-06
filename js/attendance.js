
const STORAGE_KEY = "fitlifeAttendance";

let attendanceRecords = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const modal = document.getElementById("attendanceModal");
const form = document.getElementById("attendanceForm");
const memberSelect = document.getElementById("memberName");

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function saveAttendance() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(attendanceRecords));
}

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

function updateStats() {
    document.getElementById("totalCount").textContent = attendanceRecords.length;

    document.getElementById("presentCount").textContent =
        attendanceRecords.filter(item => item.status === "Present").length;

    document.getElementById("absentCount").textContent =
        attendanceRecords.filter(item => item.status === "Absent").length;

    document.getElementById("lateCount").textContent =
        attendanceRecords.filter(item => item.status === "Late").length;
}

function displayAttendance() {
    const table = document.getElementById("attendanceTable");
    const search = document.getElementById("searchInput").value.toLowerCase();
    const date = document.getElementById("dateFilter").value;
    const status = document.getElementById("statusFilter").value;

    const filtered = attendanceRecords.filter(item => {
        const matchesSearch = item.member.toLowerCase().includes(search);
        const matchesDate = !date || item.date === date;
        const matchesStatus = status === "All" || item.status === status;

        return matchesSearch && matchesDate && matchesStatus;
    });

    if (filtered.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" class="empty-row">No attendance records found.</td>
            </tr>`;
        updateStats();
        return;
    }

    table.innerHTML = filtered.map(item => `
        <tr>
            <td class="member-cell">${escapeHTML(item.member)}</td>
            <td>${escapeHTML(item.date)}</td>
            <td>${escapeHTML(item.checkIn || "--")}</td>
            <td>${escapeHTML(item.checkOut || "--")}</td>
            <td>
                <span class="status status-${escapeHTML(item.status)}">
                    ${escapeHTML(item.status)}
                </span>
            </td>
            <td>
                <button class="action-btn" onclick="editAttendance('${item.id}')">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteAttendance('${item.id}')">Delete</button>
            </td>
        </tr>
    `).join("");

    updateStats();
}

function openModal() {
    form.reset();

    document.getElementById("attendanceId").value = "";
    document.getElementById("modalTitle").textContent = "Mark Attendance";
    document.getElementById("attendanceDate").value =
        new Date().toISOString().split("T")[0];

    loadMembers();
    modal.classList.add("show");
}

function closeModal() {
    modal.classList.remove("show");
}

document.getElementById("addAttendanceBtn").addEventListener("click", openModal);

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancelModalBtn").addEventListener("click", closeModal);

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("attendanceId").value;

    const record = {
        id: id || Date.now().toString(),
        member: memberSelect.value,
        date: document.getElementById("attendanceDate").value,
        checkIn: document.getElementById("checkIn").value,
        checkOut: document.getElementById("checkOut").value,
        status: document.getElementById("attendanceStatus").value
    };

    if (!record.member || !record.date) {
        alert("Please select a member and date.");
        return;
    }

    if (record.checkIn && record.checkOut && record.checkOut < record.checkIn) {
        alert("Check-out time cannot be earlier than check-in time.");
        return;
    }

    const duplicate = attendanceRecords.some(item =>
        item.member === record.member &&
        item.date === record.date &&
        item.id !== id
    );

    if (duplicate) {
        alert("Attendance for this member on this date already exists.");
        return;
    }

    if (id) {
        const index = attendanceRecords.findIndex(item => item.id === id);

        if (index !== -1) {
            attendanceRecords[index] = record;
        }
    } else {
        attendanceRecords.push(record);
    }

    saveAttendance();
    displayAttendance();
    closeModal();

    alert(id ? "Attendance updated successfully!" : "Attendance marked successfully!");
});

function editAttendance(id) {
    const record = attendanceRecords.find(item => item.id === id);

    if (!record) return;

    loadMembers();

    document.getElementById("attendanceId").value = record.id;
    memberSelect.value = record.member;
    document.getElementById("attendanceDate").value = record.date;
    document.getElementById("checkIn").value = record.checkIn;
    document.getElementById("checkOut").value = record.checkOut;
    document.getElementById("attendanceStatus").value = record.status;

    document.getElementById("modalTitle").textContent = "Edit Attendance";
    modal.classList.add("show");
}

function deleteAttendance(id) {
    if (!confirm("Are you sure you want to delete this attendance record?")) {
        return;
    }

    attendanceRecords = attendanceRecords.filter(item => item.id !== id);

    saveAttendance();
    displayAttendance();
}

document.getElementById("searchInput").addEventListener("input", displayAttendance);
document.getElementById("dateFilter").addEventListener("change", displayAttendance);
document.getElementById("statusFilter").addEventListener("change", displayAttendance);

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        closeModal();
    }
});

loadMembers();
displayAttendance();
