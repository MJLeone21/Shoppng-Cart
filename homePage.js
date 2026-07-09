const authTabs = document.querySelectorAll("[data-auth]");
const loginPanel = document.getElementById("loginPanel");
const signupPanel = document.getElementById("signupPanel");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const loginMessage = document.getElementById("loginMessage");
const signupMessage = document.getElementById("signupMessage");

function showMessage(element, type, message) {
    element.className = `alert mt-3 mb-0 alert-${type}`;
    element.textContent = message;
    element.classList.remove("d-none");
}

function clearMessage(element) {
    element.className = "alert mt-3 mb-0 d-none";
    element.textContent = "";
}

authTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        authTabs.forEach((item) => item.classList.remove("active"));
        tab.classList.add("active");

        if (tab.dataset.auth === "signup") {
            loginPanel.classList.add("d-none");
            signupPanel.classList.remove("d-none");
        } else {
            signupPanel.classList.add("d-none");
            loginPanel.classList.remove("d-none");
        }
    });
});

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const valid = emailPattern.test(email) && password.length >= 6;

    if (valid) {
        showMessage(loginMessage, "success", "Login successful. Welcome back to Leone's Hyper market!");
    } else {
        showMessage(loginMessage, "danger", "Please enter a valid email and a password with at least 6 characters.");
    }
});

signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const termsCheck = document.getElementById("termsCheck").checked;

    const errors = [];
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fullName.length < 3) errors.push("Full name must be at least 3 characters.");
    if (!emailPattern.test(email)) errors.push("Enter a valid email address.");
    if (password.length < 8) errors.push("Password must be at least 8 characters.");
    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
        errors.push("Password must include one uppercase letter and one number.");
    }
    if (password !== confirmPassword) errors.push("Passwords do not match.");
    if (!termsCheck) errors.push("You must accept the terms and conditions.");

    if (errors.length === 0) {
        showMessage(signupMessage, "success", "Account created successfully. You can now log in.");
        signupForm.reset();
    } else {
        showMessage(signupMessage, "danger", errors.join(" "));
    }
});

loginForm.addEventListener("input", () => clearMessage(loginMessage));
signupForm.addEventListener("input", () => clearMessage(signupMessage));
