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

revealElements.forEach((el, index) => {
  el.style.transitionDelay = `${index * 100}ms`;
  revealObserver.observe(el);
});

const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) translateZ(0) translateY(-6px) rotateX(${y * 6}deg) rotateY(${x * 10}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(-6px) rotateX(0deg) rotateY(0deg)';
  });
});
