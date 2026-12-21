// TIME-BASED GREETING

const greeting = document.getElementById("greeting");

const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good morning";
}
else if (hour < 17) {
    greeting.textContent = "Good afternoon";
}
else {
    greeting.textContent = "Good evening";
}


// DARK MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light";
    }
    else {
        themeBtn.textContent = "Dark";
    }

});


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// CLOSE MOBILE MENU AFTER CLICK

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

    });

});


// CONTACT FORM VALIDATION

const form = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name.length < 2) {

        formMessage.textContent = "Enter a valid name.";

        return;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Enter a valid email.";

        return;

    }

    if (message.length < 10) {

        formMessage.textContent =
            "Message must have at least 10 characters.";

        return;

    }

    formMessage.textContent =
        "Thank you, " + name +
        "! Your message is ready to send.";

    form.reset();

});


// AUTOMATIC YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// CONSOLE MESSAGE

console.log("Welcome to Jasmin's Portfolio!");