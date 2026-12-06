
// ==============================
// FITLIFE LOGIN AND REGISTER
// ==============================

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


// SWITCH TO REGISTRATION

registerTab.addEventListener("click", function () {

    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    formTitle.textContent = "JOIN FITLIFE!";
    formSubtitle.textContent =
        "Create your account and start your transformation.";

});


// SHOW AND HIDE PASSWORD

const passwordButtons =
    document.querySelectorAll(".toggle-password");

passwordButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const targetId = button.getAttribute("data-target");

        const passwordInput = document.getElementById(targetId);

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            button.textContent = "Hide";

        } else {

            passwordInput.type = "password";
            button.textContent = "Show";

        }

    });

});


// LOGIN FORM

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value;

    const password =
        document.getElementById("loginPassword").value;

    const message = document.getElementById("loginMessage");

    if (!email || !password) {

        message.style.color = "#ff7777";
        message.textContent = "Please enter all login details.";

        return;

    }

    message.style.color = "#b5f532";
    message.textContent =
        "Login form validated! Backend authentication will be connected later.";

});


// REGISTRATION FORM

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();

    const email =
        document.getElementById("registerEmail").value;

    const password =
        document.getElementById("registerPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const message =
        document.getElementById("registerMessage");

    if (name.length < 3) {

        message.style.color = "#ff7777";
        message.textContent = "Please enter a valid full name.";

        return;

    }

    if (password.length < 8) {

        message.style.color = "#ff7777";
        message.textContent =
            "Password must contain at least 8 characters.";

        return;

    }

    if (password !== confirmPassword) {

        message.style.color = "#ff7777";
        message.textContent = "Passwords do not match.";

        return;

    }

    message.style.color = "#b5f532";
    message.textContent =
        "Registration form validated! Account creation will be connected to Java backend later.";

});


// FORGOT PASSWORD MESSAGE

document.getElementById("forgotPassword")
    .addEventListener("click", function (event) {

        event.preventDefault();

        alert("Password recovery will be implemented with the backend.");

    });


// WELCOME MESSAGE

console.log("FitLife Authentication Page Loaded!");

