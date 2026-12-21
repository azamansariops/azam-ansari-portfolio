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


// Clickable expertise and project cards expand into focused detail panels.
(() => {
  const cards = document.querySelectorAll(".expertise-card, .work-item");
  if (!cards.length) return;

  const layer = document.createElement("div");
  layer.className = "detail-layer";
  layer.innerHTML = `
    <section class="detail-window" role="dialog" aria-modal="true" aria-label="More details">
      <button class="detail-close" type="button" aria-label="Close details">×</button>
      <div class="detail-body"></div>
      <span class="detail-hint">Click outside or press Escape to close</span>
    </section>`;
  document.body.appendChild(layer);

  const panel = layer.querySelector(".detail-window");
  const body = layer.querySelector(".detail-body");
  const closeButton = layer.querySelector(".detail-close");
  let activeCard = null;
  let closeTimer = null;

  function closeDetails() {
    if (!layer.classList.contains("is-open")) return;
    layer.classList.remove("is-open");
    document.body.classList.remove("detail-active");
    window.setTimeout(() => {
      if (!layer.classList.contains("is-open")) {
        body.replaceChildren();
        if (activeCard) activeCard.classList.remove("is-opening");
        activeCard = null;
      }
    }, 360);
  }

  function openDetails(card) {
    if (layer.classList.contains("is-open")) closeDetails();
    activeCard = card;
    const clone = card.cloneNode(true);
    clone.classList.remove("reveal", "is-visible", "is-opening");
    clone.removeAttribute("tabindex");
    clone.removeAttribute("role");
    clone.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
    body.replaceChildren(clone);
    card.classList.add("is-opening");
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      layer.classList.add("is-open");
      document.body.classList.add("detail-active");
      closeButton.focus({ preventScroll: true });
    }, 230);
  }

  cards.forEach((card) => {
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-label", `Open details: ${card.querySelector("h3")?.textContent || "More information"}`);

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
    });

    card.addEventListener("click", () => openDetails(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDetails(card);
      }
    });
  });

  closeButton.addEventListener("click", closeDetails);
  layer.addEventListener("click", (event) => {
    if (event.target === layer) closeDetails();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDetails();
  });
})();


// Cinematic pointer response, magnetic controls, and number count-up.
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const visual = document.querySelector(".hero-visual");
  if (visual && !reduce && window.matchMedia("(pointer:fine)").matches) {
    visual.addEventListener("pointermove", (event) => {
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      visual.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
      visual.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
      visual.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
    });
    visual.addEventListener("pointerleave", () => {
      visual.style.transform = "perspective(1000px) rotateY(0) rotateX(0)";
    });
  }

  document.querySelectorAll(".expertise-card,.work-item").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
    });
  });

  const counters = document.querySelectorAll("[data-count]");
  if (counters.length && !reduce && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const node = entry.target;
        const target = Number(node.dataset.count);
        const suffix = node.dataset.suffix || "";
        const start = performance.now();
        const duration = 1100;
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          node.textContent = `${Math.round(target * eased)}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.unobserve(node);
      });
    }, { threshold: .65 });
    counters.forEach((node) => counterObserver.observe(node));
  }
})();


// Fine-pointer ambience: cursor light and restrained magnetic button response.
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer:fine)").matches;
  if (reduce || !finePointer) return;

  let frame = 0;
  window.addEventListener("pointermove", (event) => {
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    });
  }, { passive:true });

  document.querySelectorAll(".button-primary,.nav-cta").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const dx = (event.clientX - rect.left - rect.width / 2) / rect.width;
      const dy = (event.clientY - rect.top - rect.height / 2) / rect.height;
      button.style.transform = `translate(${dx * 4}px,${dy * 3}px)`;
    });
    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
})();


// CI/CD pipeline replay interaction.
(() => {
  const shell = document.querySelector(".architecture-shell");
  const replay = document.querySelector(".architecture-shell .pipeline-replay");
  if (!shell || !replay) return;
  replay.addEventListener("click", () => {
    shell.querySelectorAll(".architecture-node").forEach((node) => {
      node.style.animation = "none";
      void node.offsetWidth;
      node.style.animation = "";
    });
    shell.classList.remove("is-replaying");
    void shell.offsetWidth;
    shell.classList.add("is-replaying");
    replay.textContent = "↻ Replaying…";
    replay.disabled = true;
    window.setTimeout(() => {
      shell.classList.remove("is-replaying");
      replay.textContent = "↻ Replay flow";
      replay.disabled = false;
    }, 3600);
  });
})();
