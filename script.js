const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-mode");
  themeToggle.textContent = "☾";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  const isLight = document.body.classList.contains("light-mode");

  themeToggle.textContent = isLight ? "☾" : "☼";

  localStorage.setItem(
    "portfolio-theme",
    isLight ? "light" : "dark"
  );
});

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("show");

  menuToggle.textContent = nav.classList.contains("show")
    ? "✕"
    : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
    menuToggle.textContent = "☰";
  });
});

const greetingEl = document.getElementById("greeting");

if (greetingEl) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "صباح الخير" : hour < 18 ? "مساء الخير" : "مساء النور";
  greetingEl.textContent = greeting + "، أهلًا بك في ملفي";
}

function getProjectIllustration(category, icon) {
  let illustrationClass = "cyber-art";
  let symbol = icon || "⌑";

  if (category === "web") {
    illustrationClass = "web-art";
    symbol = "</>";
  }

  if (category === "design") {
    illustrationClass = "design-art";
    symbol = "✧";
  }

  if (category === "cybersecurity") {
    illustrationClass = "cyber-art";
    symbol = icon || "⌑";
  }

  return `
    <div class="project-art ${illustrationClass}">
      <div class="art-ring"></div>
      <div class="art-ring art-ring-two"></div>
      <div class="art-core">${escapeHTML(symbol)}</div>
    </div>
  `;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function createProjectCard(project) {
  const card = document.createElement("article");

  card.className = "project-card";
  card.dataset.category = project.category || "cybersecurity";

  const illustration = getProjectIllustration(
    project.category,
    project.icon
  );

  const title = escapeHTML(project.title || "");
  const description = escapeHTML(project.description || "");
  const category = escapeHTML(project.categoryName || "");

  const projectUrl = project.url || "";

  card.innerHTML = `
    <div class="project-visual">
      ${illustration}
    </div>

    <div class="project-content">
      <span class="project-category">${category}</span>

      <h3>${title}</h3>

      <p>${description}</p>

      ${
        projectUrl
          ? `<a class="project-link"
               href="${escapeHTML(projectUrl)}"
               target="_blank"
               rel="noopener noreferrer">
               استكشف المشروع ↗
             </a>`
          : `<span class="project-link project-no-link">
               مشروع أكاديمي
             </span>`
      }
    </div>
  `;

  return card;
}

const projectsContainer = document.getElementById("projects-container");

let allProjects = [];

async function loadProjects() {
  try {
    const response = await fetch("data/projects.json");

    if (!response.ok) {
      throw new Error("تعذر تحميل ملف المشاريع");
    }

    allProjects = await response.json();

    renderProjects(allProjects);

  } catch (error) {
    console.error("Projects loading error:", error);

    projectsContainer.innerHTML = `
      <p class="empty-message">تعذّر تحميل المشاريع.</p>
    `;
  }
}

function renderProjects(projects) {
  projectsContainer.innerHTML = "";

  if (!projects.length) {
    projectsContainer.innerHTML = `
      <p class="empty-message">
        لا توجد مشاريع في هذا التصنيف حاليًا.
      </p>
    `;
    return;
  }

  projects.forEach(project => {
    const card = createProjectCard(project);
    projectsContainer.appendChild(card);
  });
}

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    if (selectedFilter === "all") {
      renderProjects(allProjects);
      return;
    }

    const filteredProjects = allProjects.filter(project => {
      return project.category === selectedFilter;
    });

    renderProjects(filteredProjects);
  });
});

loadProjects();

document.documentElement.classList.add("js");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document
    .querySelectorAll(".section-heading, .info-card, .skill-card, .contact-card, .closing-quote, .about-visual")
    .forEach(el => {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });

  const navLinks = document.querySelectorAll(".nav a");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  document.querySelectorAll("main section[id]").forEach(section => spy.observe(section));
}
