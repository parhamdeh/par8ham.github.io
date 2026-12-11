// ===== Theme Toggle =====
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

// ===== Mobile Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ===== Reveal on Scroll =====
const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach(el => observer.observe(el));

// ===== Active Nav Link =====
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage) {
    link.classList.add('active');
  }
});

// ===== Contact Form (Formspree AJAX) =====
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.textContent = 'Sending...';
    formStatus.style.color = 'var(--text-muted)';

    const data = new FormData(contactForm);
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        formStatus.textContent = '✅ Message sent successfully! I\'ll get back to you soon.';
        formStatus.style.color = 'var(--green-600)';
        contactForm.reset();
      } else {
        formStatus.textContent = '❌ Something went wrong. Please try again or email me directly.';
        formStatus.style.color = '#e74c3c';
      }
    } catch {
      formStatus.textContent = '❌ Network error. Please try again or email me directly.';
      formStatus.style.color = '#e74c3c';
    }
  });
}

// ===== Language Switch (EN / FA) =====
const langToggle = document.getElementById('langToggle');

function applyLang(lang) {
  const isFa = lang === 'fa';
  document.documentElement.setAttribute('dir', isFa ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', isFa ? 'fa' : 'en');

  document.querySelectorAll('[data-en][data-fa]').forEach((el) => {
    el.textContent = isFa ? el.getAttribute('data-fa') : el.getAttribute('data-en');
  });

  document.querySelectorAll('[data-en-placeholder][data-fa-placeholder]').forEach((el) => {
    el.setAttribute(
      'placeholder',
      isFa ? el.getAttribute('data-fa-placeholder') : el.getAttribute('data-en-placeholder')
    );
  });

  if (langToggle) {
    langToggle.textContent = isFa ? 'EN' : 'FA';
  }

  localStorage.setItem('lang', lang);
}

const savedLang = localStorage.getItem('lang') || 'en';
applyLang(savedLang);

if (langToggle) {
  langToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('lang');
    applyLang(current === 'fa' ? 'en' : 'fa');
  });
}