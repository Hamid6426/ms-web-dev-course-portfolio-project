const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");
const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  themeToggle.textContent = theme === "dark" ? "Light" : "Dark";
}

navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  mainNav.classList.toggle("open");
});

themeToggle.addEventListener("click", () => {
  const currentTheme = root.dataset.theme === "dark" ? "dark" : "light";
  setTheme(currentTheme === "dark" ? "light" : "dark");
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  setTheme("dark");
} else {
  setTheme("light");
}

const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (mainNav.classList.contains("open")) {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
});

emailjs.init({
  publicKey: "DjSHy_FKqNfPpGYKL",
});

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const templateParams = {
      from_name: document.getElementById("name").value,
      from_email: document.getElementById("email").value,
      message: document.getElementById("message").value,
      to_email: "mianhamid6426@gmail.com",
    };

    emailjs
      .send("service_gmail", "template_contact", templateParams)
      .then(
        () => {
          alert("Message sent successfully!");
          contactForm.reset();
        },
        (error) => {
          alert("Failed to send message. Please try again.");
          console.error("EmailJS error:", error);
        }
      );
  });
}
