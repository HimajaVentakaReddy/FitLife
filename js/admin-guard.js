
(() => {
    "use strict";

    let user = null;

    try {
        user = JSON.parse(localStorage.getItem("fitlifeUser") || "null");
    } catch (error) {
        user = null;
    }

    if (!user) {
        window.location.replace("auth.html");
        return;
    }

    const role = String(user.role || "MEMBER").trim().toUpperCase();

    const path = window.location.pathname.toLowerCase();

    // Admin has full access
    if (role === "ADMIN") {
        return;
    }

    // Pages available to normal members
    const allowedMemberPages = [
        "member-dashboard",
        "trainers",
        "workouts",
        "payments"
    ];

    const currentPage = path
        .split("/")
        .filter(Boolean)
        .pop()
        ?.replace(/\.html$/, "") || "member-dashboard";

    // Allow members on their dashboard and these three pages
    if (
        role === "MEMBER" &&
        allowedMemberPages.includes(currentPage)
    ) {
        document.documentElement.classList.add("member-mode");
        return;
    }

    // Block other pages
    alert("Admin access required!");
    window.location.replace("member-dashboard.html");
})();
