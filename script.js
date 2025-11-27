// Add scroll reveal animation
const elements = document.querySelectorAll(".feature-card, .tool-item");

const revealOnScroll = () => {
  elements.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);

// Initial CSS setup
elements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "all 0.7s ease";
});

document.head.insertAdjacentHTML(
  "beforeend",
  `<style>.visible{opacity:1!important;transform:translateY(0)!important;}</style>`
);
