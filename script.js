(function () {
  const root = document.documentElement;
  const fontDecBtn = document.getElementById("font-dec");
  const fontResetBtn = document.getElementById("font-reset");
  const fontIncBtn = document.getElementById("font-inc");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const loginBtn = document.getElementById("login-btn");
  const loginMenu = document.getElementById("login-menu");
  const mobileNavToggle = document.getElementById("mobile-nav-toggle");
  const navList = document.getElementById("nav-list");
  const clockEl = document.getElementById("live-clock");

  // Font-size accessibility controls
  let fontScale = 1;
  const applyFontScale = (scale) => {
    fontScale = Math.min(1.2, Math.max(0.85, Number(scale.toFixed(2))));
    root.style.setProperty("--font-scale", String(fontScale));

    [fontDecBtn, fontResetBtn, fontIncBtn].forEach((btn) => btn.classList.remove("active"));
    if (fontScale < 1) {
      fontDecBtn.classList.add("active");
    } else if (fontScale > 1) {
      fontIncBtn.classList.add("active");
    } else {
      fontResetBtn.classList.add("active");
    }
  };

  fontDecBtn.addEventListener("click", () => applyFontScale(fontScale - 0.08));
  fontResetBtn.addEventListener("click", () => applyFontScale(1));
  fontIncBtn.addEventListener("click", () => applyFontScale(fontScale + 0.08));

  // Dark / Light mode toggle
  themeToggleBtn.addEventListener("click", () => {
    root.classList.toggle("dark-mode");
  });

  // Dropdown management
  const closeAllDropdowns = () => {
    document.querySelectorAll(".dropdown-menu").forEach((menu) => {
      menu.hidden = true;
    });
    document.querySelectorAll("[aria-expanded='true']").forEach((trigger) => {
      if (trigger !== mobileNavToggle) {
        trigger.setAttribute("aria-expanded", "false");
      }
    });
  };

  loginBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = !loginMenu.hidden;
    closeAllDropdowns();
    loginMenu.hidden = isOpen;
    loginBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  document.querySelectorAll(".nav-dropdown-trigger").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const menu = trigger.nextElementSibling;
      const isOpen = !menu.hidden;
      closeAllDropdowns();
      menu.hidden = isOpen;
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  document.addEventListener("click", closeAllDropdowns);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllDropdowns();
    }
  });

  // Mobile menu toggle
  mobileNavToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("is-open");
    mobileNavToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Live footer timestamp
  const updateClock = () => {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = now.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  updateClock();
  setInterval(updateClock, 1000);
})();
