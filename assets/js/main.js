// Smooth scroll + active nav highlight
document.addEventListener('DOMContentLoaded', function () {
  const nav = document.getElementById('mainNav');

  // Scroll: add shadow to nav
  window.addEventListener('scroll', function () {
    nav.style.boxShadow = window.scrollY > 20
      ? '0 2px 16px rgba(0,0,0,.1)'
      : '0 1px 8px rgba(0,0,0,.06)';
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = nav.offsetHeight + 8;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      // Close mobile menu
      const menu = document.getElementById('navLinks');
      if (menu && menu.classList.contains('show')) {
        menu.classList.remove('show');
      }
    });
  });

  // Intersection observer for fade-in sections
  const sections = document.querySelectorAll('.pk-section');
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08 });
  sections.forEach(function (s) { observer.observe(s); });
});
