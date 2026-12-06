
(() => {
    const user = JSON.parse(localStorage.getItem("fitlifeUser") || "null");

    if (!user) {
        location.replace("auth.html");
        return;
    }

    const role = String(user.role || "MEMBER").toUpperCase();
    const page = location.pathname.split("/").pop().toLowerCase();

    const memberAllowedPages = [
        "member-dashboard.html",
        "trainers.html",
        "workouts.html",
        "payments.html"
    ];

    if (role === "ADMIN") return;

    if (!memberAllowedPages.includes(page)) {
        alert("This page is available to administrators only.");
        location.replace("member-dashboard.html");
        return;
    }

    // MEMBER: hide common editing controls
    function makeReadOnly() {
        const blocked = /\b(add|edit|delete|remove|update|save|create)\b/i;

        document.querySelectorAll(
            "button, input[type='submit'], input[type='button'], .add-btn, .edit-btn, .delete-btn, .btn-add, .btn-edit, .btn-delete"
        ).forEach(element => {
            const label = [
                element.innerText,
                element.value,
                element.title,
                element.getAttribute("aria-label")
            ].filter(Boolean).join(" ");

            if (blocked.test(label) ||
                element.matches(".add-btn,.edit-btn,.delete-btn,.btn-add,.btn-edit,.btn-delete")) {
                element.style.display = "none";
            }
        });

        document.querySelectorAll("a").forEach(link => {
            if (blocked.test(link.innerText || "")) {
                link.style.display = "none";
            }
        });
    }

    document.addEventListener("DOMContentLoaded", makeReadOnly);
    makeReadOnly();

    new MutationObserver(makeReadOnly).observe(document.body, {
        childList: true,
        subtree: true
    });
})();
