// Gentle scroll reveal for headings, figures, boxes and quiz questions. Skipped for reduced motion.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('fx-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('main h2, main figure, main .box, .quiz fieldset').forEach(el => {
    el.classList.add('fx'); io.observe(el);
  });
}
