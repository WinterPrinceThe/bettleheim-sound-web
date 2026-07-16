// ===================== Año en el footer =====================
document.getElementById('year').textContent = new Date().getFullYear();

// ===================== Menú móvil =====================
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===================== Header con sombra al hacer scroll =====================
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(16,21,31,0.08)' : 'none';
}, { passive: true });

// ===================== Animación al aparecer en pantalla =====================
const revealEls = document.querySelectorAll('[data-aos]');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}

// ===================== Contador animado de estadísticas =====================
const statNums = document.querySelectorAll('.stat__num');

function animateCount(el) {
  const target = parseInt(el.getAttribute('data-count'), 10) || 0;
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

if ('IntersectionObserver' in window && statNums.length) {
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => statObserver.observe(el));
}

// ===================== Filtro de portafolio =====================
const filterButtons = document.querySelectorAll('.filter');
const workItems = document.querySelectorAll('.work');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    workItems.forEach(item => {
      const match = filter === 'all' || item.getAttribute('data-cat') === filter;
      item.classList.toggle('hidden', !match);
    });
  });
});

// ===================== Botón "play" de ejemplos (placeholder) =====================
document.querySelectorAll('.work__play').forEach(btn => {
  btn.addEventListener('click', () => {
    const title = btn.closest('.work').querySelector('h3').textContent;
    alert(`Reproduciendo ejemplo: "${title}"\n\nReemplaza esta acción con tu video/audio real (por ejemplo, incrustando un reproductor o enlazando a YouTube/Vimeo/Spotify).`);
  });
});
