// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const tabs = document.getElementById('tabs');

menuToggle.addEventListener('click', () => {
  const isOpen = tabs.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// Ferme le menu mobile après un clic sur un onglet
tabs.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Met en surbrillance l'onglet correspondant à la section visible
const sections = document.querySelectorAll('main .section');
const navLinks = document.querySelectorAll('.tab');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.style.borderBottomColor =
            link.getAttribute('href') === `#${id}` ? 'var(--accent)' : 'transparent';
          link.style.color =
            link.getAttribute('href') === `#${id}` ? 'var(--text)' : '';
        });
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px' }
);

sections.forEach((section) => observer.observe(section));

// Révélation en fondu des sections au scroll
const revealTargets = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealTargets.forEach((el) => revealObserver.observe(el));
