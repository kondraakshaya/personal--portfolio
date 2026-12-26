const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = themeToggle.querySelector("span");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const backToTop = document.querySelector("#back-to-top");
const formFields = [
    document.querySelector("#name"),
    document.querySelector("#email"),
    document.querySelector("#message")
];

function setTheme(theme, savePreference = false) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-theme", isDark);
    themeIcon.textContent = isDark ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    if (savePreference) {
        localStorage.setItem("portfolio-theme", theme);
    }
}

const savedTheme = localStorage.getItem("portfolio-theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = savedTheme === "dark" || savedTheme === "light"
    ? savedTheme
    : systemPrefersDark ? "dark" : "light";
setTheme(initialTheme);

themeToggle.addEventListener("click", function () {
    const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
    setTheme(nextTheme, true);
});

function clearFieldError(field) {
    field.removeAttribute("aria-invalid");
    document.querySelector(`#${field.id}-error`).textContent = "";
}

function setFieldError(field, message) {
    field.setAttribute("aria-invalid", "true");
    document.querySelector(`#${field.id}-error`).textContent = message;
}

formFields.forEach(function (field) {
    field.addEventListener("input", function () {
        clearFieldError(field);
        formStatus.textContent = "";
        formStatus.classList.remove("success");
    });
});

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const errors = new Map();
    const [nameInput, emailInput, messageInput] = formFields;
    if (!nameInput.value.trim()) {
        errors.set(nameInput, "Please enter your name.");
    }
    if (!emailInput.value.trim()) {
        errors.set(emailInput, "Please enter your email address.");
    } else if (!emailInput.validity.valid) {
        errors.set(emailInput, "Please enter a valid email address.");
    }
    if (!messageInput.value.trim()) {
        errors.set(messageInput, "Please enter a message.");
    }

    formFields.forEach(clearFieldError);
    errors.forEach(function (message, field) {
        setFieldError(field, message);
    });
    formStatus.classList.remove("success");
    if (errors.size > 0) {
        formStatus.textContent = "Please correct the highlighted fields.";
        errors.keys().next().value.focus();
        return;
    }

    formStatus.textContent = "Your message passed the form checks, but this demo does not send messages.";
    formStatus.classList.add("success");
    contactForm.reset();
});

window.addEventListener("scroll", function () {
    backToTop.classList.toggle("visible", window.scrollY > 300);
});

backToTop.addEventListener("click", function () {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
    });
});
