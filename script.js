const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const toggleBtn = document.getElementById("toggleTheme");

// Toggle mobile menu
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show-nav");
});

// Toggle dark/light mode
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Change button icon
  toggleBtn.textContent =
    document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});
