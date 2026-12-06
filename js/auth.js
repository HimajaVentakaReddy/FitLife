
 // ======================================
 // FITLIFE LOGIN AND REGISTER
 // SPRING BOOT BACKEND
 // ======================================

const API_URL = "https://fitlife-1-znar.onrender.com/api/auth";

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");


// SWITCH TO LOGIN

loginTab.addEventListener("click", function () {

    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    formTitle.textContent = "WELCOME BACK!";
    formSubtitle.textContent =
        "Login to continue your fitness journey.";

});


// SWITCH TO REGISTER

registerTab.addEventListener("click", function () {

    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    formTitle.textContent = "JOIN FITLIFE!";
    formSubtitle.textContent =
        "Create your account and start your transformation.";

});


// SHOW / HIDE PASSWORD

document.querySelectorAll(".toggle-password").forEach(function (button) {

    button.addEventListener("click", function () {

        const input = document.getElementById(
            button.getAttribute("data-target")
        );

        if (input.type === "password") {
            input.type = "text";
            button.textContent = "Hide";
        } else {
            input.type = "password";
            button.textContent = "Show";
        }

    });

});


// LOGIN

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    if (!email || !password) {
        message.style.color = "#ff7777";
        message.textContent = "Please enter all login details.";
        return;
    }

    message.style.color = "#b5f532";
    message.textContent = "Logging in...";

    try {

        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Invalid email or password.");
        }

        // SAVE USER DETAILS AND ROLE

        const user = {
            id: data.id,
            name: data.name,
            email: data.email,
            role: (data.role || "MEMBER").toUpperCase()
        };

        localStorage.setItem("fitlifeUser", JSON.stringify(user));

        message.style.color = "#b5f532";
        message.textContent = "Login successful! Welcome to FitLife.";

        // REDIRECT TO EXISTING DASHBOARD

        setTimeout(function () {
            window.location.href = "admin-dashboard.html";
        }, 800);

    } catch (error) {

        message.style.color = "#ff7777";
        message.textContent =
            error.message || "Unable to connect to the server.";

    }

});


// REGISTER

registerForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("registerMessage");

    if (name.length < 3) {
        message.style.color = "#ff7777";
        message.textContent = "Please enter a valid full name.";
        return;
    }

    if (password.length < 8) {
        message.style.color = "#ff7777";
        message.textContent = "Password must contain at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.style.color = "#ff7777";
        message.textContent = "Passwords do not match.";
        return;
    }

    message.style.color = "#b5f532";
    message.textContent = "Creating your account...";

    try {

        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password,
                role: "MEMBER"
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed.");
        }

        message.style.color = "#b5f532";
        message.textContent =
            "Registration successful! You can now login.";

        registerForm.reset();

        setTimeout(function () {
            loginTab.click();
        }, 1500);

    } catch (error) {

        message.style.color = "#ff7777";
        message.textContent =
            error.message || "Unable to connect to the server.";

    }

});


// FORGOT PASSWORD

document.getElementById("forgotPassword")
    .addEventListener("click", function (event) {

        event.preventDefault();

        alert(
            "Password recovery is not available yet. Please contact the administrator."
        );

    });


// PAGE LOADED

console.log("FitLife Authentication Connected!");
