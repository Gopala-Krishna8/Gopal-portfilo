// Default Starter Data
const defaultSkills = [
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express", category: "Backend" },
  { name: "MongoDB", category: "Database" },
  { name: "Python", category: "Programming" },
  { name: "Power BI", category: "Analytics" }
];

const defaultProjects = [
  {
    title: "Personal Portfolio Website",
    description: "Responsive multi-section portfolio with dynamic skills, projects, certifications, resume export, and validated contact form.",
    tech: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Task Manager App",
    description: "Full-stack to-do and task tracker allowing users to create, update, filter, and delete daily tasks with persistent storage.",
    tech: ["React", "Node.js", "MongoDB"]
  },
  {
    title: "Sales Insights Dashboard",
    description: "Interactive analytics dashboard visualizing monthly sales trends, regional performance, and KPI metrics.",
    tech: ["Power BI", "Python"]
  }
];

const defaultCerts = [
  {
    title: "Web Development Fundamentals",
    issuer: "Online Learning Platform",
    year: "2025"
  },
  {
    title: "Data Visualization with Power BI",
    issuer: "Online Learning Platform",
    year: "2026"
  }
];

// Load from localStorage or fallback to defaults
let skills = JSON.parse(localStorage.getItem("gopal_skills")) || defaultSkills;
let projects = JSON.parse(localStorage.getItem("gopal_projects")) || defaultProjects;
let certs = JSON.parse(localStorage.getItem("gopal_certs")) || defaultCerts;

function saveData() {
  localStorage.setItem("gopal_skills", JSON.stringify(skills));
  localStorage.setItem("gopal_projects", JSON.stringify(projects));
  localStorage.setItem("gopal_certs", JSON.stringify(certs));
}

// Render Functions
function renderAll() {
  renderSkills();
  renderProjects();
  renderCerts();
  updateAboutAndResume();
}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = "";
  skills.forEach((skill, idx) => {
    const card = document.createElement("div");
    card.className = "skill-card";
    card.innerHTML = `
      <button class="delete-btn" title="Remove skill" aria-label="Remove ${skill.name}">&times;</button>
      <h4>${escapeHTML(skill.name)}</h4>
      <span>${escapeHTML(skill.category)}</span>
    `;
    card.querySelector(".delete-btn").addEventListener("click", () => {
      skills.splice(idx, 1);
      saveData();
      renderAll();
    });
    grid.appendChild(card);
  });
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = "";
  projects.forEach((project, idx) => {
    const card = document.createElement("div");
    card.className = "card";
    const techTags = project.tech
      .map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`)
      .join("");
    card.innerHTML = `
      <button class="delete-btn" title="Remove project" aria-label="Remove ${project.title}">&times;</button>
      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.description)}</p>
      <div class="tech-list">${techTags}</div>
    `;
    card.querySelector(".delete-btn").addEventListener("click", () => {
      projects.splice(idx, 1);
      saveData();
      renderAll();
    });
    grid.appendChild(card);
  });
}

function renderCerts() {
  const grid = document.getElementById("certsGrid");
  grid.innerHTML = "";
  certs.forEach((cert, idx) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <button class="delete-btn" title="Remove certificate" aria-label="Remove ${cert.title}">&times;</button>
      <h3>${escapeHTML(cert.title)}</h3>
      <p>${escapeHTML(cert.issuer)}</p>
      <div class="tech-list"><span class="tech-tag">${escapeHTML(cert.year)}</span></div>
    `;
    card.querySelector(".delete-btn").addEventListener("click", () => {
      certs.splice(idx, 1);
      saveData();
      renderAll();
    });
    grid.appendChild(card);
  });
}

function updateAboutAndResume() {
  document.getElementById("aboutSkillsCount").textContent = skills.length;
  document.getElementById("aboutProjectsCount").textContent = projects.length;
  document.getElementById("aboutCertsCount").textContent = certs.length;

  document.getElementById("resumeSkillsList").textContent = skills.map(s => s.name).join(" • ");

  const projList = document.getElementById("resumeProjectsList");
  projList.innerHTML = projects
    .map(p => `<li><strong>${escapeHTML(p.title)}:</strong> ${escapeHTML(p.description)} <em>(${p.tech.map(escapeHTML).join(", ")})</em></li>`)
    .join("");

  const certList = document.getElementById("resumeCertsList");
  certList.innerHTML = certs
    .map(c => `<li><strong>${escapeHTML(c.title)}</strong> — ${escapeHTML(c.issuer)} (${escapeHTML(c.year)})</li>`)
    .join("");
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Mobile Menu Toggle
const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");
mobileToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Profile Photo Upload Preview
const profileImgInput = document.getElementById("profileImgInput");
const profileImgPreview = document.getElementById("profileImgPreview");
profileImgInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    profileImgPreview.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

// Modal Controls
function openModal(id) {
  document.getElementById(id).hidden = false;
}
function closeModal(id) {
  document.getElementById(id).hidden = true;
}

document.getElementById("openSkillModalBtn").addEventListener("click", () => openModal("skillModal"));
document.getElementById("openProjectModalBtn").addEventListener("click", () => openModal("projectModal"));
document.getElementById("openCertModalBtn").addEventListener("click", () => openModal("certModal"));

document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close")));
});

// Add Skill Submit
document.getElementById("addSkillForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("skillNameInput").value.trim();
  const category = document.getElementById("skillCategoryInput").value;
  if (!name) return;
  skills.push({ name, category });
  saveData();
  renderAll();
  e.target.reset();
  closeModal("skillModal");
});

// Add Project Submit
document.getElementById("addProjectForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("projectTitleInput").value.trim();
  const description = document.getElementById("projectDescInput").value.trim();
  const techRaw = document.getElementById("projectTechInput").value;
  const tech = techRaw.split(",").map(t => t.trim()).filter(Boolean);
  if (!title || !description || tech.length === 0) return;
  projects.push({ title, description, tech });
  saveData();
  renderAll();
  e.target.reset();
  closeModal("projectModal");
});

// Add Certificate Submit
document.getElementById("addCertForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("certTitleInput").value.trim();
  const issuer = document.getElementById("certIssuerInput").value.trim();
  const year = document.getElementById("certYearInput").value.trim();
  if (!title || !issuer || !year) return;
  certs.push({ title, issuer, year });
  saveData();
  renderAll();
  e.target.reset();
  closeModal("certModal");
});

// Print / Download Resume
document.getElementById("printResumeBtn").addEventListener("click", () => {
  window.print();
});

// Contact Form Validation
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const successBox = document.getElementById("formSuccess");

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successBox.hidden = true;

  let isValid = true;
  if (name.length < 2) {
    nameError.textContent = "Please enter your full name (at least 2 characters).";
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (message.length < 10) {
    messageError.textContent = "Please enter a message of at least 10 characters.";
    isValid = false;
  }

  if (isValid) {
    successBox.hidden = false;
    contactForm.reset();
  }
});

// Initial render
renderAll();
