
const STORAGE_KEY = "fitlifePayments";

let payments = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const modal = document.getElementById("paymentModal");
const form = document.getElementById("paymentForm");
const memberSelect = document.getElementById("memberName");
const planSelect = document.getElementById("membershipPlan");

const planPrices = {
    "Monthly": 1000,
    "Quarterly": 2700,
    "Half-Yearly": 5000,
    "Yearly": 9000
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

function savePayments() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payments));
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

function generateTransactionId() {
    return "FIT" + Date.now().toString().slice(-9);
}

function updateAmount() {
    const plan = planSelect.value;

    document.getElementById("paymentAmount").value = planPrices[plan] || "";
}

function updateStats() {
    const revenue = payments
        .filter(item => item.status === "Paid")
        .reduce((total, item) => total + Number(item.amount), 0);

    document.getElementById("revenueCount").textContent =
        "₹" + revenue.toLocaleString("en-IN");

    document.getElementById("totalCount").textContent = payments.length;

    document.getElementById("pendingCount").textContent =
        payments.filter(item => item.status === "Pending").length;

    document.getElementById("failedCount").textContent =
        payments.filter(item => item.status === "Failed").length;
}

function displayPayments() {
    const table = document.getElementById("paymentTable");

    const search = document.getElementById("searchInput").value.toLowerCase();
    const status = document.getElementById("statusFilter").value;
    const method = document.getElementById("methodFilter").value;

    const filtered = payments.filter(item => {
        const matchesSearch =
            item.member.toLowerCase().includes(search) ||
            item.transactionId.toLowerCase().includes(search);

        const matchesStatus = status === "All" || item.status === status;
        const matchesMethod = method === "All" || item.method === method;

        return matchesSearch && matchesStatus && matchesMethod;
    });

    if (filtered.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="8" class="empty-row">No payment records found.</td>
            </tr>`;

        updateStats();
        return;
    }

    table.innerHTML = filtered.map(item => `
        <tr>
            <td class="transaction-id">${escapeHTML(item.transactionId)}</td>
            <td class="member-cell">${escapeHTML(item.member)}</td>
            <td>${escapeHTML(item.plan)}</td>
            <td>₹${Number(item.amount).toLocaleString("en-IN")}</td>
            <td>${escapeHTML(item.method)}</td>
            <td>${escapeHTML(item.date)}</td>
            <td>
                <span class="status status-${escapeHTML(item.status)}">
                    ${escapeHTML(item.status)}
                </span>
            </td>
            <td>
                <button class="action-btn" onclick="editPayment('${item.id}')">Edit</button>
                <button class="action-btn delete-btn" onclick="deletePayment('${item.id}')">Delete</button>
            </td>
        </tr>
    `).join("");

    updateStats();
}

function openModal() {
    form.reset();

    document.getElementById("paymentId").value = "";
    document.getElementById("modalTitle").textContent = "Record Payment";

    loadMembers();

    document.getElementById("paymentDate").value =
        new Date().toISOString().split("T")[0];

    updateAmount();

    document.getElementById("transactionPreview").textContent =
        "Generated on save";

    modal.classList.add("show");
}

function closeModal() {
    modal.classList.remove("show");
}

document.getElementById("addPaymentBtn").addEventListener("click", openModal);

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancelModalBtn").addEventListener("click", closeModal);

planSelect.addEventListener("change", updateAmount);

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("paymentId").value;

    const amount = Number(document.getElementById("paymentAmount").value);

    if (!memberSelect.value || !amount || amount <= 0) {
        alert("Please enter valid payment details.");
        return;
    }

    const payment = {
        id: id || Date.now().toString(),
        transactionId: id
            ? payments.find(item => item.id === id).transactionId
            : generateTransactionId(),
        member: memberSelect.value,
        plan: planSelect.value,
        amount: amount,
        method: document.getElementById("paymentMethod").value,
        date: document.getElementById("paymentDate").value,
        status: document.getElementById("paymentStatus").value
    };

    if (id) {
        const index = payments.findIndex(item => item.id === id);

        if (index !== -1) {
            payments[index] = payment;
        }
    } else {
        payments.push(payment);
    }

    savePayments();
    displayPayments();
    closeModal();

    alert(id ? "Payment updated successfully!" : "Payment recorded successfully!");
});

function editPayment(id) {
    const payment = payments.find(item => item.id === id);

    if (!payment) return;

    loadMembers();

    document.getElementById("paymentId").value = payment.id;
    memberSelect.value = payment.member;
    planSelect.value = payment.plan;
    document.getElementById("paymentAmount").value = payment.amount;
    document.getElementById("paymentMethod").value = payment.method;
    document.getElementById("paymentDate").value = payment.date;
    document.getElementById("paymentStatus").value = payment.status;

    document.getElementById("transactionPreview").textContent =
        payment.transactionId;

    document.getElementById("modalTitle").textContent = "Edit Payment";

    modal.classList.add("show");
}

function deletePayment(id) {
    if (!confirm("Are you sure you want to delete this payment record?")) {
        return;
    }

    payments = payments.filter(item => item.id !== id);

    savePayments();
    displayPayments();
}

document.getElementById("searchInput").addEventListener("input", displayPayments);

document.getElementById("statusFilter").addEventListener("change", displayPayments);

document.getElementById("methodFilter").addEventListener("change", displayPayments);

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        closeModal();
    }
});

loadMembers();
displayPayments();
