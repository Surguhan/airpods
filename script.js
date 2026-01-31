document.addEventListener('DOMContentLoaded', () => {

  // Intersection Observer for Scroll Animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optional: Stop observing once visible if you want it to happen only once
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const scrollElements = document.querySelectorAll('.scroll-reveal');
  scrollElements.forEach((el) => observer.observe(el));

  // Parallax Effect (Subtle)
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;

    // Hero image parallax
    const heroImg = document.querySelector('.hero-img');
    if (heroImg) {
      heroImg.style.transform = `translateY(${scrolled * 0.1}px)`;
    }

    // Basic opacity fade for hero text on scroll
    const heroText = document.querySelector('.hero-content');
    if (heroText) {
      heroText.style.opacity = 1 - (scrolled / 700);
    }
  });
});
