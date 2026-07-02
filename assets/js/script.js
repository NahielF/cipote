// Mobile menu toggle
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// Sticky header shadow
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(11,31,58,0.08)' : 'none';
});

// Vehicle filter tabs
const tabs = document.querySelectorAll('.tab');
const cars = document.querySelectorAll('.car-card');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    cars.forEach(car => {
      const show = filter === 'all' || car.dataset.cat === filter;
      car.style.display = show ? '' : 'none';
    });
  });
});

// Testimonial slider
const testimonials = document.querySelectorAll('.testimonial');
const dotsWrap = document.getElementById('testimonialDots');
let current = 0;

testimonials.forEach((_, i) => {
  const dot = document.createElement('button');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => showTestimonial(i));
  dotsWrap.appendChild(dot);
});

function showTestimonial(index) {
  testimonials.forEach(t => t.classList.remove('active'));
  dotsWrap.querySelectorAll('button').forEach(d => d.classList.remove('active'));
  testimonials[index].classList.add('active');
  dotsWrap.children[index].classList.add('active');
  current = index;
}

setInterval(() => {
  showTestimonial((current + 1) % testimonials.length);
}, 5000);

// Animated stat counters
const counters = document.querySelectorAll('[data-count]');
let counted = false;

function animateCounters() {
  if (counted) return;
  const statsBanner = document.querySelector('.stats-banner');
  const rect = statsBanner.getBoundingClientRect();
  if (rect.top > window.innerHeight || rect.bottom < 0) return;

  counted = true;
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.count, 10);
    const duration = 1500;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      counter.textContent = Math.floor(progress * target).toLocaleString('es-ES');
      if (progress < 1) requestAnimationFrame(tick);
      else counter.textContent = target.toLocaleString('es-ES');
    }
    requestAnimationFrame(tick);
  });
}
window.addEventListener('scroll', animateCounters);
animateCounters();

// Back to top button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Search form (demo only)
document.getElementById('searchBox').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('stock').scrollIntoView({ behavior: 'smooth' });
});

// Contact form (demo only)
document.querySelector('.contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('¡Gracias! Hemos recibido tu solicitud y nos pondremos en contacto contigo pronto.');
  e.target.reset();
});

// Newsletter form (demo only)
document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('¡Suscripción realizada con éxito!');
  e.target.reset();
});
