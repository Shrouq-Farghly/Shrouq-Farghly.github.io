// Mobile menu
const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', links.classList.toggle('open'));
});

// Dark mode, saved in localStorage
const root = document.documentElement;
const saved = localStorage.getItem('theme');
if (saved) root.dataset.theme = saved;
document.querySelector('#theme').addEventListener('click', () => {
  const isDark = getComputedStyle(root).colorScheme === 'dark';
  root.dataset.theme = isDark ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
});

// Colored circle that follows the mouse on the photo
const photo = document.querySelector('#photo');
if (photo) {
  const layer = photo.querySelector('.x');
  photo.addEventListener('pointermove', (event) => {
    const box = photo.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    layer.style.clipPath = `circle(80px at ${x}px ${y}px)`;
  });
  photo.addEventListener('pointerleave', () => {
    layer.style.clipPath = 'circle(0)';
  });
}

// Project filter
const filterButtons = document.querySelectorAll('[data-filter]');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-cat]').forEach((card) => {
      card.hidden = filter !== 'all' && !card.dataset.cat.includes(filter);
    });
  });
});

// Contact form validation
const form = document.querySelector('#form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;
    ['name', 'email', 'message'].forEach((id) => {
      const value = document.getElementById(id).value.trim();
      let error = '';
      if (value === '') {
        error = 'This field is required.';
      } else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = 'Please enter a correct email.';
      }
      document.getElementById(id + '-error').textContent = error;
      if (error) valid = false;
    });
    const success = document.querySelector('#success');
    success.textContent = valid ? 'Thank you! Your message passed all checks.' : '';
    if (valid) form.reset();
  });
}
