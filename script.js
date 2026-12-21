const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();

// Enable resume download automatically when assets/resume.pdf is added.
const resumeLink = document.querySelector("#resume-link");
if (resumeLink) {
  fetch("assets/resume.pdf", { method: "HEAD" })
    .then((response) => {
      if (response.ok) {
        resumeLink.href = "assets/resume.pdf";
        resumeLink.download = "Azam-Ansari-Resume.pdf";
        resumeLink.textContent = "Download my resume ↓";
      }
    })
    .catch(() => {
      // Keep the setup instruction visible if no resume file is present.
    });
}
