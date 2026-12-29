// 1. Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Fade sections in while scrolling
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll("section:not(#home)").forEach((section) => {
  section.classList.add("fade");
  observer.observe(section);
});
