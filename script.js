const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Replace these placeholders with your real deployed project URLs and GitHub profile.
const projectLinks = {
  pma: "",
  ventro: ""
};
document.querySelectorAll("[data-project]").forEach(link => {
  const url = projectLinks[link.dataset.project];
  if (url) { link.href = url; link.target = "_blank"; link.rel = "noopener noreferrer"; }
  else link.addEventListener("click", event => {
    event.preventDefault();
    alert("Add the deployed project URL in script.js before publishing.");
  });
});
document.querySelectorAll("[data-placeholder]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    alert("Add your GitHub profile URL in the footer before publishing.");
  });
});
