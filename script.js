const projectsData = [
  {
    title: "Responsive Club Landing Page",
    description: "A mobile-first community webpage featuring semantic HTML5 landmarks, accessible media captions, and a responsive workshop schedule table.",
    tech: "HTML5, CSS3, WCAG",
    image: "images/project1.jpg",
    alt: "Screenshot preview of the Responsive Club Landing Page project"
  },
  {
    title: "Interactive Form & Validation Demo",
    description: "An accessible registration interface demonstrating HTML5 validation attributes, custom error guidance, and visible keyboard focus indicators.",
    tech: "HTML5 Forms, CSS, Accessibility",
    image: "images/project2.jpg",
    alt: "Screenshot preview of the Interactive Form and Validation Demo project"
  },
  {
    title: "UI/UX Redesign & Dark Mode Card Grid",
    description: "A modern card-based interface with CSS Grid, Flexbox navigation, and dynamic theme switching tested across mobile and desktop viewports.",
    tech: "CSS Grid, JavaScript DOM",
    image: "images/project3.jpg",
    alt: "Screenshot preview of the UI UX Redesign and Dark Mode Card Grid project"
  }
];

function renderProjects(projectList) {
  const gallery = document.getElementById("project-gallery");
  gallery.innerHTML = "";

  for (let i = 0; i < projectList.length; i++) {
    const item = projectList[i];
    const card = document.createElement("article");
    card.className = "project-card";

    card.innerHTML = `
      <img src="${item.image}" alt="${item.alt}" width="400" height="240" loading="lazy">
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <span class="tech-tag">${item.tech}</span>
    `;

    gallery.appendChild(card);
  }
}

function syncProjectDataWithJSON() {
  const serialized = JSON.stringify(projectsData);
  const parsedProjects = JSON.parse(serialized);
  renderProjects(parsedProjects);

  const jsonStatus = document.getElementById("json-status");
  jsonStatus.textContent = "Loaded " + parsedProjects.length + " projects via JSON data.";
}

const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

function toggleMobileMenu() {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("open");
}

menuToggle.addEventListener("click", toggleMobileMenu);

const navLinks = primaryNav.querySelectorAll("a");
for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && primaryNav.classList.contains("open")) {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  }
});

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-theme");
  const isDark = document.body.classList.contains("dark-theme");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
});

const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const confirmCheck = document.getElementById("confirm-check");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");
  const checkError = document.getElementById("check-error");

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  checkError.textContent = "";
  formFeedback.style.display = "none";

  let isValid = true;

  if (nameInput.value.trim().length < 2) {
    nameError.textContent = "Please enter your name (at least 2 characters).";
    isValid = false;
  }

  if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
    emailError.textContent = "Please enter a valid email address (e.g., name@example.com).";
    isValid = false;
  }

  if (messageInput.value.trim().length < 10) {
    messageError.textContent = "Please enter a message with at least 10 characters.";
    isValid = false;
  }

  if (!confirmCheck.checked) {
    checkError.textContent = "Please check the confirmation box before submitting.";
    isValid = false;
  }

  if (isValid) {
    formFeedback.style.display = "block";
    formFeedback.textContent = "Thank you, " + nameInput.value.trim() + "! Your message has been validated and recorded.";
    contactForm.reset();
  }
});

syncProjectDataWithJSON();
