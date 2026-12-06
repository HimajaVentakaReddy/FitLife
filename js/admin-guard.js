
(() => {
    let user;

    try {
        user = JSON.parse(localStorage.getItem("fitlifeUser") || "null");
    } catch (e) {
        user = null;
    }

    if (!user) {
        window.location.replace("auth.html");
        return;
    }

    const role = String(user.role || "MEMBER").trim().toUpperCase();

    const page = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    // Admin can access everything
    if (role === "ADMIN") {
        return;
    }

    // Normal members can access these pages
    const memberAllowed = [
        "member-dashboard.html",
        "trainers.html",
        "workouts.html",
        "payments.html"
    ];

    if (memberAllowed.includes(page)) {
        document.documentElement.classList.add("member-mode");
        return;
    }

    alert("This page is available only to administrators.");
    window.location.replace("member-dashboard.html");
})();
