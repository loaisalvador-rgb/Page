document.getElementById('year').textContent = new Date().getFullYear();

// close mobile menu after clicking a link
document.querySelectorAll('.nav nav a').forEach(a =>
  a.addEventListener('click', () => document.body.classList.remove('menu-open'))
);
