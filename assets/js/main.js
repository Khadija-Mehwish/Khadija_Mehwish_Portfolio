// Contact Form
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (
        name === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ) {
        formStatus.textContent = "Please fill in all fields.";
        formStatus.style.color = "red";
        return;
    }

    formStatus.textContent =
        "Thank you! Your message has been prepared.";

    formStatus.style.color = "green";

    contactForm.reset();

});


// Back To Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});


// Navbar Close on Mobile
const navLinks = document.querySelectorAll(".nav-link");
const navbarMenu = document.getElementById("navbarNav");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarMenu.classList.contains("show")) {

            const navbarCollapse =
                bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            navbarCollapse.hide();

        }

    });

});