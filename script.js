// 1. Welcome message
document.addEventListener("DOMContentLoaded", function () {

    alert("Welcome to JISSUSBRAND! Explore your dream car.");

});


// 2. Display the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();


// 3. Contact form submission message
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const customerName = document.getElementById("name").value;

    document.getElementById("formMessage").textContent =
        "Thank you, " + customerName + "! Your enquiry has been recorded in this demo.";

    contactForm.reset();

});