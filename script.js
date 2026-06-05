const revealElements = document.querySelectorAll('.reveal');
const observerOptions = {
  root: null,
  rootMargin: '0px 0px -120px 0px',
  threshold: 0.15,
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach((el) => revealObserver.observe(el));
