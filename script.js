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

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Subtle scroll reveal. Content remains visible when reduced motion is preferred.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll(
    ".section-heading, .about-copy, .stats-grid, .expertise-card, .work-item, .timeline-item, .cert-card, .approach-step, .contact-panel"
  );
  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    if (element.classList.contains("expertise-card")) {
      element.style.transitionDelay = `${(index % 3) * 70}ms`;
    }
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealTargets.forEach((element) => observer.observe(element));
}

// Thin reading-progress indicator.
const progress = document.createElement("div");
progress.className = "scroll-progress";
progress.setAttribute("aria-hidden", "true");
document.body.appendChild(progress);

const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${percent}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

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
    .catch(() => {});
}
