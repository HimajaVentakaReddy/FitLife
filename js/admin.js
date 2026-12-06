
document.addEventListener("DOMContentLoaded", function () {

    // CHECK LOGIN
    const userData = localStorage.getItem("fitlifeUser");

    if (!userData) {
        window.location.href = "auth.html";
        return;
    }

    const user = JSON.parse(userData);

    // DISPLAY USER DETAILS
    document.getElementById("userName").textContent =
        user.name || "User";

    const role = (user.role || "MEMBER").toUpperCase();

    document.getElementById("userRole").textContent = role;

    // HIDE MEMBERS MANAGEMENT FOR GYM MEMBERS
    if (role !== "ADMIN") {
        document.getElementById("membersMenu").style.display = "none";
    }

    // LOGOUT
    document.getElementById("logoutBtn").addEventListener("click", function () {

        localStorage.removeItem("fitlifeUser");

        window.location.href = "auth.html";

    });

});
