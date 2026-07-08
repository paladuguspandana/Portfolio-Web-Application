/* =========================================================
   INIT
========================================================= */
document.getElementById('year').textContent = new Date().getFullYear();

/* =========================================================
   THEME TOGGLE (persisted)
========================================================= */
const root = document.documentElement;
const themeIcon = document.getElementById('themeIcon');
const savedTheme = localStorage.getItem('spandana-theme');

if (savedTheme === 'dark') {
  root.setAttribute('data-theme', 'dark');
  themeIcon.textContent = '◑';
}

document.getElementById('navToggle').addEventListener('click', () => {
  const isDark = root.getAttribute('data-theme') === 'dark';
  if (isDark) {
    root.removeAttribute('data-theme');
    themeIcon.textContent = '◐';
    localStorage.setItem('spandana-theme', 'light');
  } else {
    root.setAttribute('data-theme', 'dark');
    themeIcon.textContent = '◑';
    localStorage.setItem('spandana-theme', 'dark');
  }
});

/* =========================================================
   MOBILE NAV
========================================================= */
const navBurger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');

navBurger.addEventListener('click', () => {
  navBurger.classList.toggle('is-open');
  navLinks.classList.toggle('is-open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navBurger.classList.remove('is-open');
    navLinks.classList.remove('is-open');
  });
});

/* =========================================================
   SCROLL: nav shadow + progress pulse
========================================================= */
const nav = document.getElementById('nav');
const pulseProgress = document.getElementById('pulseProgress');

function onScroll() {
  nav.classList.toggle('is-scrolled', window.scrollY > 10);

  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  pulseProgress.style.width = pct + '%';
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.getElementById('scrollCue').addEventListener('click', () => {
  document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
});

/* =========================================================
   TYPING ANIMATION (hero role line)
========================================================= */
const roles = [
  'Full Stack Development Intern',
  'Building at DevAlpha Technologies',
  'JavaScript · HTML · CSS',
  'Turning tasks into shipped projects'
];
const typedEl = document.getElementById('typedRole');
let roleIndex = 0, charIndex = 0, isDeleting = false;

function typeLoop() {
  const current = roles[roleIndex];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    typedEl.textContent = roles[0];
    return;
  }

  if (isDeleting) {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
  } else {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
  }

  let delay = isDeleting ? 35 : 65;

  if (!isDeleting && charIndex === current.length) {
    delay = 1600;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 300;
  }

  setTimeout(typeLoop, delay);
}
typeLoop();

/* =========================================================
   SCROLL REVEAL (IntersectionObserver)
========================================================= */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('is-visible'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

/* =========================================================
   CONTACT FORM (validated, simulated send)
========================================================= */
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const submitLabel = document.getElementById('submitLabel');
const toast = document.getElementById('toast');

function setFieldError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(errorId);
  const wrapper = field.closest('.field');

  if (message) {
    wrapper.classList.add('has-error');
    errorEl.textContent = message;
  } else {
    wrapper.classList.remove('has-error');
    errorEl.textContent = '';
  }
}

function validateForm() {
  let valid = true;
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (name.length < 2) {
    setFieldError('name', 'nameError', 'Enter your full name.');
    valid = false;
  } else {
    setFieldError('name', 'nameError', '');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setFieldError('email', 'emailError', 'Enter a valid email address.');
    valid = false;
  } else {
    setFieldError('email', 'emailError', '');
  }

  if (message.length < 10) {
    setFieldError('message', 'messageError', 'Message should be at least 10 characters.');
    valid = false;
  } else {
    setFieldError('message', 'messageError', '');
  }

  return valid;
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('is-visible');
  setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  submitBtn.disabled = true;
  submitLabel.textContent = 'Sending…';

  // Simulated send — no backend wired up yet.
  setTimeout(() => {
    submitLabel.textContent = 'Send message';
    submitBtn.disabled = false;
    form.reset();
    showToast('Message sent — thanks, I\u2019ll reply soon.');
  }, 1100);
});

['name', 'email', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    const wrapper = document.getElementById(id).closest('.field');
    if (wrapper.classList.contains('has-error')) validateForm();
  });
});
