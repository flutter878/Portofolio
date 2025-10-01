document.addEventListener("DOMContentLoaded", () => {
  const themeToggleButton = document.querySelector(".theme-toggle");
  const currentTheme = localStorage.getItem("theme");
  const sunIcon = document.querySelector(".theme-toggle .sun");
  const moonIcon = document.querySelector(".theme-toggle .moon");

  function updateThemeIcons() {
    if (document.body.classList.contains("dark-mode")) {
      if (sunIcon) sunIcon.style.display = "none";
      if (moonIcon) moonIcon.style.display = "block";
    } else {
      if (sunIcon) sunIcon.style.display = "block";
      if (moonIcon) moonIcon.style.display = "none";
    }
  }

  // Periksa tema yang tersimpan di localStorage saat halaman dimuat
  if (currentTheme === "dark") {
    document.body.classList.add("dark-mode");
  }
  updateThemeIcons();
  // set initial aria-pressed for accessibility
  if (themeToggleButton) themeToggleButton.setAttribute('aria-pressed', document.body.classList.contains('dark-mode') ? 'true' : 'false');

  // Tambahkan event listener ke tombol toggle
  themeToggleButton.addEventListener("click", () => {
    // Toggle kelas .dark-mode pada body
    document.body.classList.toggle("dark-mode");
    updateThemeIcons();
    if (themeToggleButton) themeToggleButton.setAttribute('aria-pressed', document.body.classList.contains('dark-mode') ? 'true' : 'false');

    // Simpan preferensi tema baru ke localStorage
    let theme = "light";
    if (document.body.classList.contains("dark-mode")) {
      theme = "dark";
    }
    localStorage.setItem("theme", theme);
  });

  console.log("Portfolio script loaded and theme is set!");

  // Smooth scroll for nav links (supports header offset)
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;
      const headerOffset = document.querySelector(".navbar").offsetHeight || 0;
      const elementPosition =
        target.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset - 16;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    });
  });

  /* -------------------------
       Snow effect (canvas)
    ------------------------- */
  const snowToggle = document.getElementById("snow-toggle");
  const SNOW_KEY = "pref_snow_on";
  let snowOn = localStorage.getItem(SNOW_KEY) === "true";

  // create canvas element
  const canvas = document.createElement("canvas");
  canvas.id = "snow-canvas";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  // snow particles
  const flakes = [];
  const MAX_FLAKES = 120;

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createFlake() {
    return {
      x: rand(0, canvas.width),
      y: rand(-canvas.height, 0),
      r: rand(1, 4),
      d: rand(0.5, 1.5),
      vx: rand(-0.5, 0.5),
      vy: rand(0.3, 1.2),
    };
  }

  for (let i = 0; i < MAX_FLAKES; i++) flakes.push(createFlake());

  let snowAnimId = null;

  function drawSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.beginPath();
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
    }
    ctx.fill();

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.x += f.vx * f.d;
      f.y += f.vy * f.d;
      if (f.y > canvas.height + 5) {
        flakes[i] = createFlake();
        flakes[i].y = -5;
      }
    }
    snowAnimId = requestAnimationFrame(drawSnow);
  }

  function startSnow() {
    if (!snowAnimId) drawSnow();
    document.body.classList.add("snow-on");
    snowToggle.setAttribute("aria-pressed", "true");
    localStorage.setItem(SNOW_KEY, "true");
  }

  function stopSnow() {
    if (snowAnimId) {
      cancelAnimationFrame(snowAnimId);
      snowAnimId = null;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    document.body.classList.remove("snow-on");
    snowToggle.setAttribute("aria-pressed", "false");
    localStorage.setItem(SNOW_KEY, "false");
  }

  // attach toggle
  if (snowToggle) {
    snowToggle.addEventListener("click", () => {
      snowOn = !snowOn;
      if (snowOn) startSnow();
      else stopSnow();
    });
  }

  // initialize state
  if (snowOn) startSnow();
  else stopSnow();

  /* -------------------------
     Project filters
  ------------------------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const tags = card.dataset.tags ? card.dataset.tags.split(",") : ["all"];
        if (filter === "all" || tags.includes(filter)) {
          card.style.display = "";
          card.classList.add("animate");
          requestAnimationFrame(() => card.classList.add("visible"));
        } else {
          card.style.display = "none";
          card.classList.remove("visible");
        }
      });
    });
  });

  /* -------------------------
     Clients carousel (simple auto scroll)
  ------------------------- */
  const carousel = document.querySelector(".clients-carousel");
  if (carousel) {
    let scrollPos = 0;
    const speed = 1; // px per tick
    setInterval(() => {
      scrollPos += speed;
      if (scrollPos > carousel.scrollWidth - carousel.clientWidth)
        scrollPos = 0;
      carousel.scrollTo({ left: scrollPos });
    }, 20);
  }

  /* -------------------------
     Lightbox modal for project images
  ------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxContent = document.querySelector(".lightbox-content");
  const lightboxClose = document.querySelector(".lightbox-close");
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      // open lightbox with project details
      const clone = card.cloneNode(true);
      lightboxContent.innerHTML = "";
      lightboxContent.appendChild(clone);
      lightbox.setAttribute("aria-hidden", "false");
    });
  });
  if (lightboxClose) {
    lightboxClose.addEventListener("click", () =>
      lightbox.setAttribute("aria-hidden", "true")
    );
  }
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.setAttribute("aria-hidden", "true");
  });

  /* -------------------------
     Contact form (client-side only)
  ------------------------- */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const status = document.getElementById("form-status");
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const name = formData.get("name");
      const email = formData.get("email");
      const message = formData.get("message");
      if (!name || !email || !message) {
        status.textContent = "Mohon lengkapi semua bidang.";
        return;
      }
      // fallback: open mailto
      const subject = encodeURIComponent("Pesan dari portofolio: " + name);
      const body = encodeURIComponent(
        message + "\n\nDari: " + name + " <" + email + ">"
      );
      window.location.href = `mailto:nama@contoh.com?subject=${subject}&body=${body}`;
      status.textContent = "Membuka aplikasi email...";
    });
  }

  /* -------------------------
     Print resume
  ------------------------- */
  const printBtn = document.getElementById("print-resume");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  /* -------------------------
     Language toggle (simple)
  ------------------------- */
  const langSelect = document.getElementById("lang-select");
  if (langSelect) {
    langSelect.addEventListener("change", () => {
      const val = langSelect.value;
      if (val === "en") {
        // simple content swaps
        document.querySelector(".subtitle").textContent =
          "Front-End Developer & UI/UX Enthusiast";
        document.querySelector("#about h2").textContent = "About Me";
        document.querySelector("#contact h2").textContent = "Contact Me";
      } else {
        document.querySelector(".subtitle").textContent =
          "Front-End Developer & UI/UX Enthusiast";
        document.querySelector("#about h2").textContent = "Tentang Saya";
        document.querySelector("#contact h2").textContent = "Hubungi Saya";
      }
    });
  }

  /* -------------------------
     Simple scroll animations
  ------------------------- */
  const animElems = document.querySelectorAll(".animate");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.15 }
  );
  animElems.forEach((el) => obs.observe(el));

  /* -------------------------
     Analytics placeholder
  ------------------------- */
  // If you want analytics, add your script here (GA/Matomo). This is a placeholder.
  function analyticsPlaceholder() {
    // window.dataLayer = window.dataLayer || [];
  }
  analyticsPlaceholder();
});
