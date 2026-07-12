// Main Application JavaScript

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', () => {
    const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
    mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
    navLinks.setAttribute('aria-expanded', !isExpanded);
  });
}

// Close mobile menu when a link is clicked
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
  item.addEventListener('click', () => {
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    navLinks.setAttribute('aria-expanded', 'false');
  });
});

// Smooth Scroll Behavior (for browsers that don't support it natively)
if (!window.CSS || !window.CSS.supports('scroll-behavior', 'smooth')) {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-slideUp');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll(
  '.about-card, .experience-card, .methodology-card, .metric-card, .value-card'
).forEach(card => {
  observer.observe(card);
});

// Form Handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    // Form will be handled by Formspree
    // Add any custom validation here if needed
  });
}

// Active Navigation Link
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 200) {
      currentSection = section.getAttribute('id');
    }
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === currentSection) {
      link.classList.add('active');
    }
  });
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
  // Close mobile menu with Escape key
  if (e.key === 'Escape' && mobileMenuToggle.getAttribute('aria-expanded') === 'true') {
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    navLinks.setAttribute('aria-expanded', 'false');
  }
});

// Performance: Log Lighthouse metrics
if ('web-vital' in window) {
  window.addEventListener('web-vital', (e) => {
    console.log(`${e.detail.name}:`, e.detail.value);
  });
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  // Add any initialization code here
  console.log('Abbrevia website loaded');
});
