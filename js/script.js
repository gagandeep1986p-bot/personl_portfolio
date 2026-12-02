console.log("script.js loaded");

// =========================
// Dark Mode
// =========================
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

// =========================
// Mobile Menu
// =========================
function toggleMenu() {
    document.getElementById("menu").classList.toggle("show");
}

// =========================
// EmailJS Initialization
// =========================
emailjs.init("KGgt7XwB8d0R7IXMv");

// =========================
// Contact Form
// =========================
const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const btn = document.getElementById("send-btn");
        const successMessage = document.getElementById("success-message");

        const email = document.querySelector('input[name="from_email"]').value;

        // Email Validation
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!pattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        btn.innerHTML = "Sending...";
        btn.disabled = true;

        successMessage.innerHTML = "";

        emailjs.sendForm(
            "service_6bqk28j",
            "template_0pb69qr",
            this
        )

        .then(function () {

            btn.innerHTML = "Send Message";
            btn.disabled = false;

            successMessage.style.color = "green";
            successMessage.innerHTML = "✔ Message Sent Successfully!";

            contactForm.reset();

        })

        .catch(function (error) {

            btn.innerHTML = "Send Message";
            btn.disabled = false;

            successMessage.style.color = "red";
            successMessage.innerHTML = "❌ Failed to send message.";

            console.log(error);

        });

    });

}

// =========================
// Hire Me Button
// =========================
const hireBtn = document.getElementById("hire-btn");

if (hireBtn) {

    hireBtn.addEventListener("click", function () {

        emailjs.send(
            "service_6bqk28j",
            "template_0pb69qr",
            {
                from_name: "Portfolio Visitor",
                from_email: "hireme@click.com",
                message: "Someone clicked the Hire Me button on your portfolio website."
            }
        )

        .then(function () {

            alert("Thank you for your interest!");

            document.getElementById("contact").scrollIntoView({
                behavior: "smooth"
            });

        })

        .catch(function (error) {

            console.log(error);

        });

    });

}