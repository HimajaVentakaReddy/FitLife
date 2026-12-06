
const STORAGE_KEY = "fitlifeMemberships";

let memberships = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const modal = document.getElementById("membershipModal");
const form = document.getElementById("membershipForm");
const memberSelect = document.getElementById("memberName");
const planSelect = document.getElementById("membershipPlan");

const planPrices = {
    "Monthly": 1000,
    "Quarterly": 2700,
    "Half-Yearly": 5000,
    "Yearly": 9000
};

const planMonths = {
    "Monthly": 1,
    "Quarterly": 3,
    "Half-Yearly": 6,
    "Yearly": 12
};

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function getToday() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function addMonths(dateString, months) {
    const date = new Date(dateString + "T00:00:00");
    const originalDay = date.getDate();

    date.setDate(1);
    date.setMonth(date.getMonth() + months);

    const lastDay = new Date(
        date.getFullYear(),
        date.getMonth() + 1,
        0
    ).getDate();

    date.setDate(Math.min(originalDay, lastDay));
    date.setDate(date.getDate() - 1);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function calculateEndDate() {
    const start = document.getElementById("startDate").value;
    const plan = planSelect.value;

    if (!start || !plan) return;

    const end = addMonths(start, planMonths[plan]);

    document.getElementById("endDate").value = end;
    document.getElementById("pricePreview").textContent =
        "₹" + planPrices[plan].toLocaleString("en-IN");
}

function getMembershipStatus(item) {
    const today = getToday();

    if (item.startDate > today) {
        return "Pending";
    }

    if (item.endDate < today) {
        return "Expired";
    }

    return "Active";
}

function saveMemberships() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memberships));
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
    document.getElementById("totalCount").textContent = memberships.length;

    document.getElementById("activeCount").textContent =
        memberships.filter(item => getMembershipStatus(item) === "Active").length;

    document.getElementById("expiredCount").textContent =
        memberships.filter(item => getMembershipStatus(item) === "Expired").length;

    document.getElementById("pendingCount").textContent =
        memberships.filter(item => getMembershipStatus(item) === "Pending").length;
}

function displayMemberships() {
    const table = document.getElementById("membershipTable");

    const search = document.getElementById("searchInput").value.toLowerCase();
    const statusFilter = document.getElementById("statusFilter").value;

    const filtered = memberships.filter(item => {
        const status = getMembershipStatus(item);

        const matchesSearch =
            item.member.toLowerCase().includes(search) ||
            item.plan.toLowerCase().includes(search);

        const matchesStatus =
            statusFilter === "All" || status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="7" class="empty-row">No memberships found.</td>
            </tr>`;

        updateStats();
        return;
    }

    table.innerHTML = filtered.map(item => {
        const status = getMembershipStatus(item);

        return `
            <tr>
                <td class="member-cell">${escapeHTML(item.member)}</td>
                <td>${escapeHTML(item.plan)}</td>
                <td>₹${Number(item.price).toLocaleString("en-IN")}</td>
                <td>${escapeHTML(item.startDate)}</td>
                <td>${escapeHTML(item.endDate)}</td>
                <td>
                    <span class="status status-${status}">${status}</span>
                </td>
                <td>
                    <button class="action-btn" onclick="editMembership('${item.id}')">Edit</button>
                    <button class="action-btn" onclick="renewMembership('${item.id}')">Renew</button>
                    <button class="action-btn delete-btn" onclick="deleteMembership('${item.id}')">Delete</button>
                </td>
            </tr>
        `;
    }).join("");

    updateStats();
}

function openModal() {
    form.reset();

    document.getElementById("membershipId").value = "";
    document.getElementById("modalTitle").textContent = "Add Membership";

    loadMembers();

    document.getElementById("startDate").value = getToday();

    calculateEndDate();
    modal.classList.add("show");
}

function closeModal() {
    modal.classList.remove("show");
}

document.getElementById("addMembershipBtn").addEventListener("click", openModal);

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancelModalBtn").addEventListener("click", closeModal);

planSelect.addEventListener("change", calculateEndDate);

document.getElementById("startDate").addEventListener("change", calculateEndDate);

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("membershipId").value;
    const plan = planSelect.value;
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;

    if (!memberSelect.value || !startDate || !endDate) {
        alert("Please fill in all required fields.");
        return;
    }

    const duplicate = memberships.some(item =>
        item.member === memberSelect.value &&
        item.id !== id &&
        getMembershipStatus(item) !== "Expired"
    );

    if (duplicate) {
        alert("This member already has a non-expired membership.");
        return;
    }

    const membership = {
        id: id || Date.now().toString(),
        member: memberSelect.value,
        plan: plan,
        price: planPrices[plan],
        startDate: startDate,
        endDate: endDate
    };

    if (id) {
        const index = memberships.findIndex(item => item.id === id);

        if (index !== -1) {
            memberships[index] = membership;
        }
    } else {
        memberships.push(membership);
    }

    saveMemberships();
    displayMemberships();
    closeModal();

    alert(id ? "Membership updated successfully!" : "Membership added successfully!");
});

function editMembership(id) {
    const item = memberships.find(membership => membership.id === id);

    if (!item) return;

    loadMembers();

    document.getElementById("membershipId").value = item.id;
    memberSelect.value = item.member;
    planSelect.value = item.plan;
    document.getElementById("startDate").value = item.startDate;

    calculateEndDate();

    document.getElementById("modalTitle").textContent = "Edit Membership";
    modal.classList.add("show");
}

function renewMembership(id) {
    const item = memberships.find(membership => membership.id === id);

    if (!item) return;

    if (!confirm(`Renew ${item.member}'s ${item.plan} membership?`)) {
        return;
    }

    const today = getToday();

    let newStartDate = today;

    if (item.endDate >= today) {
        const nextDay = new Date(item.endDate + "T00:00:00");
        nextDay.setDate(nextDay.getDate() + 1);

        const year = nextDay.getFullYear();
        const month = String(nextDay.getMonth() + 1).padStart(2, "0");
        const day = String(nextDay.getDate()).padStart(2, "0");

        newStartDate = `${year}-${month}-${day}`;
    }

    item.startDate = newStartDate;
    item.endDate = addMonths(newStartDate, planMonths[item.plan]);

    saveMemberships();
    displayMemberships();

    alert("Membership renewed successfully!");
}

function deleteMembership(id) {
    if (!confirm("Are you sure you want to delete this membership?")) {
        return;
    }

    memberships = memberships.filter(item => item.id !== id);

    saveMemberships();
    displayMemberships();
}

document.getElementById("searchInput").addEventListener("input", displayMemberships);

document.getElementById("statusFilter").addEventListener("change", displayMemberships);

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        closeModal();
    }
});

loadMembers();
displayMemberships();
