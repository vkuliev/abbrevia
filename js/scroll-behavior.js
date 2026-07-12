// Smooth Scrolling Enhancement

// Detect if user prefers reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  // Scroll to top smoothly on page load if there's a hash
  if (window.location.hash) {
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
    setTimeout(() => {
      const element = document.querySelector(window.location.hash);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 100);
  }

  // Parallax effect on hero section
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    const heroVisual = heroSection.querySelector('.hero-visual');
    if (heroVisual) {
      window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroBottom = heroSection.offsetHeight;
        
        if (scrolled < heroBottom) {
          const offset = scrolled * 0.5;
          heroVisual.style.transform = `translateY(${offset}px)`;
        }
      });
    }
  }
}

// Scroll progress indicator (optional enhancement)
window.addEventListener('scroll', () => {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  
  // You can use this value to update a progress indicator if desired
  // e.g., document.querySelector('.scroll-progress').style.width = scrolled + '%';
});
