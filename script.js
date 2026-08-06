// MIEJY13 — Digital Renaissance Studio Interactivity
(function () {
  const STORAGE_KEY = "miejy13-theme";
  const toggle = document.getElementById("themeToggle");
  const label = document.getElementById("themeLabel");
  const body = document.body;

  // Theme Management
  function applyTheme(theme) {
    const isDark = theme === "dark";
    body.classList.toggle("dark", isDark);
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
    if (label) {
      label.textContent = isDark ? "Dark" : "Light";
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  if (toggle) {
    toggle.addEventListener("click", function () {
      const nextTheme = body.classList.contains("dark") ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem(STORAGE_KEY, nextTheme);
    });

    toggle.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const nextTheme = body.classList.contains("dark") ? "light" : "dark";
        applyTheme(nextTheme);
        localStorage.setItem(STORAGE_KEY, nextTheme);
      }
    });
  }

  // Glassmorphic Experience Modal Interactivity
  const startBtn = document.getElementById("startBtn");
  const modal = document.getElementById("experienceModal");
  const modalClose = document.getElementById("modalClose");
  const modalDismissBtn = document.getElementById("modalDismissBtn");
  const modalExploreBtn = document.getElementById("modalExploreBtn");

  function openModal() {
    if (!modal) return;
    modal.classList.add("is-active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (startBtn) startBtn.focus();
  }

  if (startBtn) {
    startBtn.addEventListener("click", openModal);
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener("click", closeModal);

  if (modalExploreBtn) {
    modalExploreBtn.addEventListener("click", function () {
      closeModal();
      const marketplaceSection = document.getElementById("marketplace") || document.getElementById("home");
      if (marketplaceSection) {
        marketplaceSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && modal.classList.contains("is-active")) {
      closeModal();
    }
  });
})();
