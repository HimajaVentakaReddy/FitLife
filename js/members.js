
// ==========================================
// FITLIFE MEMBER MANAGEMENT SYSTEM
// ==========================================


// GET HTML ELEMENTS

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

let editingMemberId = null;


// CURRENT DATE

const today = new Date();

const localDate = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

document.getElementById("currentDate").textContent =
    today.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });


// DEMO MEMBERS

const demoMembers = [

    {
        id: 1,
        name: "Rahul Kumar",
        email: "rahul@gmail.com",
        phone: "9876543210",
        gender: "Male",
        plan: "Premium",
        joinDate: "2026-01-10",
        expiryDate: "2027-01-10",
        status: "Active"
    },

    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        phone: "9876543211",
        gender: "Female",
        plan: "Elite",
        joinDate: "2026-02-15",
        expiryDate: "2027-02-15",
        status: "Active"
    },

    {
        id: 3,
        name: "Arjun Reddy",
        email: "arjun@gmail.com",
        phone: "9876543212",
        gender: "Male",
        plan: "Basic",
        joinDate: "2026-03-01",
        expiryDate: "2026-04-01",
        status: "Expired"
    },

    {
        id: 4,
        name: "Ananya Rao",
        email: "ananya@gmail.com",
        phone: "9876543213",
        gender: "Female",
        plan: "Premium",
        joinDate: "2026-04-10",
        expiryDate: "2027-04-10",
        status: "Active"
    },

    {
        id: 5,
        name: "Kiran Kumar",
        email: "kiran@gmail.com",
        phone: "9876543214",
        gender: "Male",
        plan: "Basic",
        joinDate: "2026-05-01",
        expiryDate: "2027-05-01",
        status: "Pending"
    }

];


// LOAD MEMBERS FROM BROWSER STORAGE

let members = JSON.parse(localStorage.getItem("fitlifeMembers"));

if (!Array.isArray(members)) {

    members = demoMembers;

    saveMembers();

}


// SAVE MEMBERS

function saveMembers() {

    localStorage.setItem(
        "fitlifeMembers",
        JSON.stringify(members)
    );

}


// GET AUTOMATIC MEMBERSHIP STATUS

function getMemberStatus(member) {

    if (member.status === "Pending") {
        return "Pending";
    }

    if (member.expiryDate < localDate) {
        return "Expired";
    }

    return "Active";

}


// UPDATE DASHBOARD STATISTICS

function updateStatistics() {

    const active = members.filter(function (member) {
        return getMemberStatus(member) === "Active";
    }).length;

    const expired = members.filter(function (member) {
        return getMemberStatus(member) === "Expired";
    }).length;

    const pending = members.filter(function (member) {
        return getMemberStatus(member) === "Pending";
    }).length;

    document.getElementById("totalMembers").textContent =
        members.length;

    document.getElementById("activeMembers").textContent =
        active;

    document.getElementById("expiredMembers").textContent =
        expired;

    document.getElementById("pendingMembers").textContent =
        pending;

}


// FORMAT DATE

function formatDate(date) {

    if (!date) {
        return "-";
    }

    const parts = date.split("-");

    return parts[2] + "/" + parts[1] + "/" + parts[0];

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


// DISPLAY MEMBERS

function displayMembers() {

    tableBody.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const selectedStatus = statusFilter.value;

    const selectedPlan = planFilter.value;


    const filteredMembers = members.filter(function (member) {

        const matchesSearch =
            member.name.toLowerCase().includes(searchText) ||
            member.email.toLowerCase().includes(searchText);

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


        const initials = member.name
            .split(" ")
            .map(function (word) {
                return word[0];
            })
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
                    ${status}
                </span>
            </td>

            <td>
                <div class="action-buttons">

                    <button class="action-btn edit"
                        data-id="${member.id}">
                        Edit
                    </button>

                    <button class="action-btn delete"
                        data-id="${member.id}">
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


// OPEN ADD MEMBER MODAL

function openAddModal() {

    editingMemberId = null;

    memberForm.reset();

    document.getElementById("modalTitle").textContent =
        "Add New Member";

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


// ADD BUTTON

addMemberBtn.addEventListener("click", openAddModal);


// CLOSE BUTTONS

closeModal.addEventListener("click", hideModal);

cancelModal.addEventListener("click", hideModal);


// CLOSE WHEN CLICKING OUTSIDE MODAL

memberModal.addEventListener("click", function (event) {

    if (event.target === memberModal) {
        hideModal();
    }

});


// SAVE MEMBER

memberForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name = document.getElementById("memberName").value.trim();

    const email = document.getElementById("memberEmail").value.trim().toLowerCase();

    const phone = document.getElementById("memberPhone").value.trim();

    const gender = document.getElementById("memberGender").value;

    const plan = document.getElementById("memberPlan").value;

    const joinDate = document.getElementById("joinDate").value;

    const expiryDate = document.getElementById("expiryDate").value;

    const status = document.getElementById("memberStatus").value;


    // CHECK EMAIL DUPLICATION

    const emailExists = members.some(function (member) {

        return member.email.toLowerCase() === email &&
            member.id !== editingMemberId;

    });


    if (emailExists) {

        formMessage.style.color = "#ff8585";

        formMessage.textContent =
            "This email is already registered!";

        return;

    }


    // CHECK DATE VALIDATION

    if (expiryDate <= joinDate) {

        formMessage.style.color = "#ff8585";

        formMessage.textContent =
            "Expiry date must be after the join date.";

        return;

    }


    const memberData = {

        id: editingMemberId || Date.now(),

        name: name,

        email: email,

        phone: phone,

        gender: gender,

        plan: plan,

        joinDate: joinDate,

        expiryDate: expiryDate,

        status: status

    };


    if (editingMemberId !== null) {

        const index = members.findIndex(function (member) {
            return member.id === editingMemberId;
        });

        members[index] = memberData;

        alert("Member details updated successfully!");

    } else {

        members.push(memberData);

        alert("New member added successfully!");

    }


    saveMembers();

    displayMembers();

    hideModal();

});


// EDIT AND DELETE MEMBER

tableBody.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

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

    const member = members.find(function (item) {
        return item.id === memberId;
    });

    if (!member) {
        return;
    }

    editingMemberId = memberId;

    document.getElementById("modalTitle").textContent =
        "Edit Member Details";

    document.getElementById("memberName").value = member.name;

    document.getElementById("memberEmail").value = member.email;

    document.getElementById("memberPhone").value = member.phone;

    document.getElementById("memberGender").value = member.gender;

    document.getElementById("memberPlan").value = member.plan;

    document.getElementById("joinDate").value = member.joinDate;

    document.getElementById("expiryDate").value = member.expiryDate;

    document.getElementById("memberStatus").value = member.status;

    formMessage.textContent = "";

    memberModal.classList.add("show");

}


// DELETE MEMBER

function deleteMember(memberId) {

    const member = members.find(function (item) {
        return item.id === memberId;
    });

    if (!member) {
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete " + member.name + "?"
    );

    if (!confirmDelete) {
        return;
    }

    members = members.filter(function (item) {
        return item.id !== memberId;
    });

    saveMembers();

    displayMembers();

    alert("Member deleted successfully!");

}


// SEARCH MEMBERS

searchInput.addEventListener("input", displayMembers);


// FILTER BY STATUS

statusFilter.addEventListener("change", displayMembers);


// FILTER BY PLAN

planFilter.addEventListener("change", displayMembers);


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

displayMembers();

console.log("FitLife Member Management Loaded Successfully!");

