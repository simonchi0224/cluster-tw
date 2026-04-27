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

// Submit form via fetch, stay on page
document.getElementById('inquiry-form').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = '送出中…';
  btn.disabled = true;

  try {
    const res = await fetch('https://formspree.io/f/mlgakowq', {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });

    if (res.ok) {
      form.reset();
      btn.style.display = 'none';
      form.querySelector('.c-form-note').style.display = 'none';
      document.getElementById('form-success').style.display = 'block';
    } else {
      btn.textContent = '送出失敗，請直接 Email 聯絡我們';
      btn.disabled = false;
    }
  } catch {
    btn.textContent = '送出失敗，請直接 Email 聯絡我們';
    btn.disabled = false;
  }
});
