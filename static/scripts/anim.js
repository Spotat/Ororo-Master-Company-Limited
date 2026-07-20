document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".fade-in-up");

  function handleScroll() {
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (!card.classList.contains("active") && rect.top < window.innerHeight) {
        card.classList.add("active");
      }
    });

    // Stop listening if all cards are animated
    if ([...cards].every(card => card.classList.contains("active"))) {
      window.removeEventListener("scroll", handleScroll);
    }
  }

  window.addEventListener("scroll", handleScroll);
});


function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let count = 0;
    const increment = target / 200; // adjust speed

    const updateCount = () => {
      count += increment;
      if (count < target) {
        counter.innerText = Math.ceil(count);
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target + (counter.innerText.includes('%') ? '%' : '+');
      }
    };
    updateCount();
  });
}

// Run once when stats section enters viewport
let hasRun = false;
window.addEventListener('scroll', () => {
  const statsSection = document.querySelector('.stats-section');
  const rect = statsSection.getBoundingClientRect();
  if (!hasRun && rect.top < window.innerHeight && rect.bottom >= 0) {
    animateCounters();
    hasRun = true;
  }
});
