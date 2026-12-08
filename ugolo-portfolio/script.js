/*
  PERSONALISE THIS FILE BEFORE PUBLISHING:
  1. Add your real email address.
  2. Add your WhatsApp number in international format, without + or spaces.
  3. Add each project's live Vercel URL and exact GitHub repository URL.
*/

const portfolioConfig = {
  email: "ugoloevidence41@gmail.com",
  whatsappNumber: "2349124382983", // Example format: 2348012345678
  projects: [
    {
      name: "Math4Kids",
      category: "Educational web app",
      description: "An interactive maths learning experience designed to make practising maths more engaging.",
      technologies: ["React", "TypeScript", "Vite"],
      visual: "math",
      liveUrl: "https://math4kids-opal.vercel.app/", // Paste the deployed project URL here
      codeUrl: "https://github.com/UgoloEvidence/Math4kids.git"  // Paste the exact GitHub repository URL here
    },
    {
      name: "Talkora",
      category: "Language & translation",
      description: "A language translation project focused on a simple interface and a clear user experience.",
      technologies: ["React", "Vite", "Python"],
      visual: "talk",
      liveUrl: "",
      codeUrl: ""
    },
    {
      name: "BizFlow",
      category: "Business web app",
      description: "A business-focused interface designed to organise useful tools and information in one place.",
      technologies: ["React", "Vite", "Tailwind CSS"],
      visual: "biz",
      liveUrl: "",
      codeUrl: ""
    }
  ]
};

const projectGrid = document.querySelector("#projectGrid");

function createMockup() {
  return `
    <div class="project-mock" aria-hidden="true">
      <div class="mock-top"><i></i><i></i><i></i></div>
      <div class="mock-title"></div>
      <div class="mock-line"></div>
      <div class="mock-line short"></div>
      <div class="mock-boxes"><i></i><i></i><i></i></div>
    </div>
  `;
}

function renderProjects() {
  if (!projectGrid) return;

  projectGrid.innerHTML = portfolioConfig.projects.map((project) => {
    const liveLink = project.liveUrl
      ? `<a href="${escapeHTML(project.liveUrl)}" target="_blank" rel="noreferrer">Live preview ↗</a>`
      : `<span class="disabled-link">Live preview coming soon</span>`;

    const codeLink = project.codeUrl
      ? `<a href="${escapeHTML(project.codeUrl)}" target="_blank" rel="noreferrer">Source code ↗</a>`
      : `<span class="disabled-link">Repository link to be added</span>`;

    return `
      <article class="project-card">
        <div class="project-visual ${escapeHTML(project.visual)}">
          ${createMockup()}
        </div>
        <div class="project-content">
          <span class="project-category">${escapeHTML(project.category)}</span>
          <h3>${escapeHTML(project.name)}</h3>
          <p>${escapeHTML(project.description)}</p>
          <div class="tag-list">
            ${project.technologies.map((tech) => `<span>${escapeHTML(tech)}</span>`).join("")}
          </div>
          <div class="project-links">${liveLink}${codeLink}</div>
        </div>
      </article>
    `;
  }).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function setupContactLinks() {
  const emailButton = document.querySelector("#emailButton");
  const whatsappButton = document.querySelector("#whatsappButton");

  if (emailButton && portfolioConfig.email && !portfolioConfig.email.includes("YOUR_EMAIL")) {
    emailButton.href = `mailto:${portfolioConfig.email}?subject=${encodeURIComponent("Website project enquiry")}`;
  } else if (emailButton) {
    emailButton.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Add your email address in script.js before publishing your portfolio.");
    });
  }

  if (whatsappButton && /^\d{10,15}$/.test(portfolioConfig.whatsappNumber)) {
    const message = "Hello Ugolo, I saw your portfolio and would like to discuss a website project.";
    whatsappButton.href = `https://wa.me/${portfolioConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
  } else if (whatsappButton) {
    whatsappButton.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Add your WhatsApp number in script.js using international format, without + or spaces.");
    });
  }
}

function setupMobileMenu() {
  const toggle = document.querySelector("#menuToggle");
  const navLinks = document.querySelector("#navLinks");

  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

function setupActiveNavigation() {
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".nav-link");

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach((section) => observer.observe(section));
}

document.querySelector("#year").textContent = new Date().getFullYear();
renderProjects();
setupContactLinks();
setupMobileMenu();
setupActiveNavigation();
