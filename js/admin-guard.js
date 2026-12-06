
(() => {
    const user = JSON.parse(
        localStorage.getItem("fitlifeUser") || "null"
    );

    if (!user) {
        location.replace("auth.html");
        return;
    }

    const role = String(user.role || "MEMBER")
        .trim()
        .toUpperCase();

    const page = location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    const memberPages = [
        "member-dashboard.html",
        "trainers.html",
        "workouts.html",
        "payments.html"
    ];

    const isMemberPage = memberPages.includes(page);

    if (role === "ADMIN") {
        return;
    }

    if ((role === "MEMBER" || role === "USER") && isMemberPage) {
        document.documentElement.classList.add("member-mode");
        return;
    }

    alert("Admin access required!");
    location.replace("member-dashboard.html");
})();
