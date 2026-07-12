// Lazy Loading for Images

// Check if IntersectionObserver is supported
if ('IntersectionObserver' in window) {
  const lazyImages = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });
  
  lazyImages.forEach(img => imageObserver.observe(img));
} else {
  // Fallback for older browsers
  const lazyImages = document.querySelectorAll('img[data-src]');
  lazyImages.forEach(img => {
    img.src = img.dataset.src;
    img.removeAttribute('data-src');
  });
}

// Lazy loading for background images
if ('IntersectionObserver' in window) {
  const lazyBackgrounds = document.querySelectorAll('[data-bg-src]');
  
  const bgObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        element.style.backgroundImage = `url('${element.dataset.bgSrc}')`;
        element.removeAttribute('data-bg-src');
        element.classList.add('bg-loaded');
        observer.unobserve(element);
      }
    });
  });
  
  lazyBackgrounds.forEach(el => bgObserver.observe(el));
}

// Preload images on mouse hover
document.addEventListener('mouseover', (e) => {
  if (e.target.tagName === 'A' && e.target.href) {
    // Preload likely images on the target page if needed
  }
});
