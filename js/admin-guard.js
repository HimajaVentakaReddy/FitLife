
(() => {
    let user = null;

    try {
        user = JSON.parse(localStorage.getItem("fitlifeUser") || "null");
    } catch (error) {
        localStorage.removeItem("fitlifeUser");
    }

    if (!user) {
        window.location.replace("auth.html");
        return;
    }

    const role = String(user.role || "MEMBER").trim().toUpperCase();
    const page = window.location.pathname.split("/").pop().toLowerCase();

    // Pages normal members are allowed to access
    const memberPages = [
        "member-dashboard.html",
        "trainers.html",
        "workouts.html",
        "payments.html"
    ];

    // Admin can access every page
    if (role === "ADMIN") {
        return;
    }

    // Allow logged-in members to view these pages
    if (memberPages.includes(page)) {
        document.documentElement.classList.add("member-mode");
        return;
    }

    // Block members from admin-only pages
    alert("Admin access required!");
    window.location.replace("member-dashboard.html");
})();
