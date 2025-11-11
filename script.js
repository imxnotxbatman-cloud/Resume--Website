// Simple fade-in animation
document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".animate-fadeIn");
  hero.style.opacity = 0;
  setTimeout(() => {
    hero.style.transition = "opacity 3s ease";
    hero.style.opacity = 1;
  }, 200);
});
