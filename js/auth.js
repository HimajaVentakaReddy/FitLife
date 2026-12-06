
const API_URL = "https://fitlife-1-znar.onrender.com/api/auth";

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");

loginTab.addEventListener("click", () => {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    loginTab.classList.add("active");
    registerTab.classList.remove("active");
    formTitle.textContent = "WELCOME BACK!";
    formSubtitle.textContent = "Login to continue your fitness journey.";
});

registerTab.addEventListener("click", () => {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    registerTab.classList.add("active");
    loginTab.classList.remove("active");
    formTitle.textContent = "JOIN FITLIFE!";
    formSubtitle.textContent = "Create your account and start your transformation.";
});

document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", () => {
        const input = document.getElementById(button.dataset.target);
        input.type = input.type === "password" ? "text" : "password";
        button.textContent = input.type === "password" ? "Show" : "Hide";
    });
});

// LOGIN
loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    message.textContent = "Logging in...";
    message.style.color = "#b5f532";

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Invalid email or password.");
        }

        const role = String(data.role || "MEMBER").toUpperCase();

        localStorage.setItem("fitlifeUser", JSON.stringify({
            id: data.id,
            name: data.name,
            email: data.email,
            role: role
        }));

        message.textContent = "Login successful!";
        message.style.color = "#b5f532";

        setTimeout(() => {
            window.location.href =
                role === "ADMIN"
                    ? "admin-dashboard.html"
                    : "member-dashboard.html";
        }, 500);

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "#ff7777";
    }
});

// REGISTER - MEMBERS ONLY
registerForm.addEventListener("submit", async event => {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("registerMessage");

    if (name.length < 3) {
        message.textContent = "Enter a valid full name.";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    message.style.color = "#b5f532";
    message.textContent = "Creating account...";

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name,
                email,
                password,
                role: "MEMBER"
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed.");
        }

        message.style.color = "#b5f532";
        message.textContent = "Registration successful! Please login.";
        registerForm.reset();

        setTimeout(() => loginTab.click(), 1000);

    } catch (error) {
        message.style.color = "#ff7777";
        message.textContent = error.message;
    }
});

document.getElementById("forgotPassword").addEventListener("click", event => {
    event.preventDefault();
    alert("Password recovery is not available yet. Please contact the administrator.");
});

console.log("FitLife authentication ready.");
