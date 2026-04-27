// Mobile menu toggle
const hamburger = document.querySelector('.c-hamburger');
const mobileMenu = document.querySelector('.c-mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('is-open');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('is-open'));
});

// Close mobile menu on outside click
document.addEventListener('click', e => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('is-open');
  }
});

// Show loading state on submit (Formspree handles the actual POST)
document.getElementById('inquiry-form').addEventListener('submit', e => {
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = '送出中…';
  btn.disabled = true;
});
