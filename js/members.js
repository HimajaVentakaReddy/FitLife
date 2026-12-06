
const API_URL = "https://fitlife-1-znar.onrender.com/api/members";

const memberModal = document.getElementById("memberModal");
const memberForm = document.getElementById("memberForm");
const addMemberBtn = document.getElementById("addMemberBtn");
const closeModal = document.getElementById("closeModal");
const cancelModal = document.getElementById("cancelModal");
const tableBody = document.getElementById("membersTableBody");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const planFilter = document.getElementById("planFilter");
const formMessage = document.getElementById("formMessage");

let members = [];
let editingMemberId = null;

const today = new Date();

const localDate =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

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

// LOAD MEMBERS

async function loadMembers() {
    try {
        members = await apiRequest(API_URL) || [];
        displayMembers();
    } catch (error) {
        console.error("Load Error:", error);
        alert("Unable to load members. Please refresh the page.");
    }
}

// MEMBER STATUS

function getMemberStatus(member) {
    if (member.status === "Pending") return "Pending";

    if (member.expiryDate && member.expiryDate < localDate) {
        return "Expired";
    }

    return member.status || "Active";
}

// STATISTICS

function updateStatistics() {
    const active = members.filter(m => getMemberStatus(m) === "Active").length;
    const expired = members.filter(m => getMemberStatus(m) === "Expired").length;
    const pending = members.filter(m => getMemberStatus(m) === "Pending").length;

    document.getElementById("totalMembers").textContent = members.length;
    document.getElementById("activeMembers").textContent = active;
    document.getElementById("expiredMembers").textContent = expired;
    document.getElementById("pendingMembers").textContent = pending;
}

// DATE FORMAT

function formatDate(date) {
    if (!date) return "-";

    const parts = date.split("-");

    return parts.length === 3
        ? parts[2] + "/" + parts[1] + "/" + parts[0]
        : date;
}

// SAFE TEXT

function escapeHTML(value) {
    return String(value || "").replace(/[&<>"']/g, function (character) {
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

// DISPLAY MEMBERS

function displayMembers() {
    tableBody.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();
    const selectedStatus = statusFilter.value;
    const selectedPlan = planFilter.value;

    const filteredMembers = members.filter(function (member) {
        const matchesSearch =
            (member.name || "").toLowerCase().includes(searchText) ||
            (member.email || "").toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "all" ||
            getMemberStatus(member) === selectedStatus;

        const matchesPlan =
            selectedPlan === "all" ||
            member.plan === selectedPlan;

        return matchesSearch && matchesStatus && matchesPlan;
    });

    filteredMembers.forEach(function (member) {
        const status = getMemberStatus(member);

        const statusClass =
            status === "Active" ? "active-status" :
            status === "Expired" ? "expired-status" :
            "pending-status";

        const initials = (member.name || "M")
            .split(" ")
            .map(word => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <div class="member-info">
                    <div class="member-avatar">
                        ${escapeHTML(initials)}
                    </div>
                    <div>
                        <strong>${escapeHTML(member.name)}</strong>
                        <small>${escapeHTML(member.email)}</small>
                    </div>
                </div>
            </td>

            <td>${escapeHTML(member.phone)}</td>
            <td>${escapeHTML(member.plan)}</td>
            <td>${formatDate(member.joinDate)}</td>
            <td>${formatDate(member.expiryDate)}</td>

            <td>
                <span class="status ${statusClass}">
                    ${escapeHTML(status)}
                </span>
            </td>

            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" data-id="${member.id}">
                        Edit
                    </button>

                    <button class="action-btn delete" data-id="${member.id}">
                        Delete
                    </button>
                </div>
            </td>
        `;

        tableBody.appendChild(row);
    });

    document.getElementById("recordCount").textContent =
        filteredMembers.length + " Members";

    document.getElementById("emptyState").classList.toggle(
        "show",
        filteredMembers.length === 0
    );

    updateStatistics();
}

// OPEN ADD MODAL

function openAddModal() {
    editingMemberId = null;
    memberForm.reset();

    document.getElementById("modalTitle").textContent = "Add New Member";
    document.getElementById("memberStatus").value = "Active";
    document.getElementById("joinDate").value = localDate;
    document.getElementById("expiryDate").value = "";

    formMessage.textContent = "";
    memberModal.classList.add("show");
}

// CLOSE MODAL

function hideModal() {
    memberModal.classList.remove("show");
    memberForm.reset();
    editingMemberId = null;
    formMessage.textContent = "";
}

addMemberBtn.addEventListener("click", openAddModal);
closeModal.addEventListener("click", hideModal);
cancelModal.addEventListener("click", hideModal);

memberModal.addEventListener("click", function (event) {
    if (event.target === memberModal) hideModal();
});

// ADD / UPDATE MEMBER

memberForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("memberName").value.trim();
    const email = document.getElementById("memberEmail").value.trim().toLowerCase();
    const phone = document.getElementById("memberPhone").value.trim();
    const plan = document.getElementById("memberPlan").value;
    const joinDate = document.getElementById("joinDate").value;
    const expiryDate = document.getElementById("expiryDate").value;
    const status = document.getElementById("memberStatus").value;

    const emailExists = members.some(function (member) {
        return (member.email || "").toLowerCase() === email &&
            member.id !== editingMemberId;
    });

    if (emailExists) {
        formMessage.style.color = "#ff8585";
        formMessage.textContent = "This email is already registered!";
        return;
    }

    if (!joinDate || !expiryDate || expiryDate <= joinDate) {
        formMessage.style.color = "#ff8585";
        formMessage.textContent = "Expiry date must be after the join date.";
        return;
    }

    const memberData = {
        name: name,
        email: email,
        phone: phone,
        plan: plan,
        joinDate: joinDate,
        expiryDate: expiryDate,
        status: status
    };

    try {
        if (editingMemberId !== null) {
            await apiRequest(
                API_URL + "/" + editingMemberId,
                "PUT",
                memberData
            );

            alert("Member updated successfully!");
        } else {
            await apiRequest(API_URL, "POST", memberData);

            alert("New member added successfully!");
        }

        await loadMembers();
        hideModal();

    } catch (error) {
        console.error("Save Error:", error);
        formMessage.style.color = "#ff8585";
        formMessage.textContent = "Unable to save member. Please check the details.";
    }
});

// EDIT / DELETE BUTTONS

tableBody.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) return;

    const memberId = Number(button.dataset.id);

    if (button.classList.contains("edit")) {
        editMember(memberId);
    }

    if (button.classList.contains("delete")) {
        deleteMember(memberId);
    }
});

// EDIT MEMBER

function editMember(memberId) {
    const member = members.find(item => item.id === memberId);

    if (!member) return;

    editingMemberId = memberId;

    document.getElementById("modalTitle").textContent = "Edit Member Details";
    document.getElementById("memberName").value = member.name || "";
    document.getElementById("memberEmail").value = member.email || "";
    document.getElementById("memberPhone").value = member.phone || "";
    document.getElementById("memberPlan").value = member.plan || "";
    document.getElementById("joinDate").value = member.joinDate || "";
    document.getElementById("expiryDate").value = member.expiryDate || "";
    document.getElementById("memberStatus").value = member.status || "Active";

    formMessage.textContent = "";
    memberModal.classList.add("show");
}

// DELETE MEMBER

async function deleteMember(memberId) {
    const member = members.find(item => item.id === memberId);

    if (!member) return;

    const confirmDelete = confirm(
        "Are you sure you want to delete " + member.name + "?"
    );

    if (!confirmDelete) return;

    try {
        await apiRequest(API_URL + "/" + memberId, "DELETE");

        members = members.filter(item => item.id !== memberId);
        displayMembers();

        alert("Member deleted successfully!");

    } catch (error) {
        console.error("Delete Error:", error);
        alert("Unable to delete member. Error: " + error.message);
    }
}

// SEARCH AND FILTERS

searchInput.addEventListener("input", displayMembers);
statusFilter.addEventListener("change", displayMembers);
planFilter.addEventListener("change", displayMembers);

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

loadMembers();

console.log("FitLife Member Management Connected to Live API!");
