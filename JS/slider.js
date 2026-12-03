/* ============================================================
   PETCARE SLIDER & CAROUSEL MODULE
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Hero Banner Slider Bootstrap initialization with custom timing
  const heroCarousel = document.querySelector('#heroCarousel');
  if (heroCarousel) {
    new bootstrap.Carousel(heroCarousel, {
      interval: 4500,
      ride: 'carousel',
      pause: 'hover'
    });
  }

  // Testimonials Carousel initialization
  const testimonialCarousel = document.querySelector('#testimonialCarousel');
  if (testimonialCarousel) {
    new bootstrap.Carousel(testimonialCarousel, {
      interval: 5000,
      ride: 'carousel'
    });
  }
});
