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

  // Tambahkan event listener ke tombol toggle
  themeToggleButton.addEventListener("click", () => {
    // Toggle kelas .dark-mode pada body
    document.body.classList.toggle("dark-mode");
    updateThemeIcons();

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
