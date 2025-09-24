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
});
