
const currentUser = JSON.parse(
    localStorage.getItem("fitlifeUser") || "null"
);

if (!currentUser) {
    alert("Please login first.");
    window.location.replace("auth.html");
} else if (
    String(currentUser.role || "").toUpperCase() !== "ADMIN"
) {
    alert("Access denied! Only administrators can open this page.");
    window.location.replace("index.html");
}
