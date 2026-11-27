const menuButton = document.querySelector('#menuButton');
const nav = document.querySelector('#nav');
const languageSwitcher = document.querySelector('#languageSwitcher');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}

menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

async function setLanguage(language) {
  const dictionary = await loadLanguage(language);
  if (!dictionary) return;
  document.documentElement.lang = language;
  document.title = dictionary.page_title;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });
  localStorage.setItem('portfolio-language', language);
}

const savedLanguage = localStorage.getItem('portfolio-language') || 'es';
languageSwitcher.value = savedLanguage;
setLanguage(savedLanguage);
languageSwitcher.addEventListener('change', (event) => setLanguage(event.target.value));

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealElements = document.querySelectorAll('.reveal');
if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((element) => element.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
}

document.querySelector('#currentYear').textContent = new Date().getFullYear();

