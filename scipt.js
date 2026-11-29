// 1. DARK MODE TOGGLE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "🌙 Dark Mode";
    } else {
        themeToggle.textContent = "☀ Light Mode";
    }

});


// 2. FORM HANDLING

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nama = document.getElementById("nama").value;

    formMessage.textContent =
        "Halo " + nama + ", pesan Anda berhasil terkirim!";

    contactForm.reset();

});


// 3. SMOOTH SCROLL

const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = link.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});
