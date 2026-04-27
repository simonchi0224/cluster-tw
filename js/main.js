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

// Inquiry form — placeholder handler (wire to backend/Formspree later)
document.getElementById('inquiry-form').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = '已送出，我們會盡快回覆！';
  btn.disabled = true;
  btn.style.background = '#2e2e2e';
});
