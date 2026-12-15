// Stepper: a diagram shown one frame at a time, with transitions.
// <figure class="stepper"><div class="frame" data-caption="…">…</div> … </figure>
// Without JS (or when printing) every frame shows. Box visuals: <span class="mbox some">v</span>,
// <span class="mbox none"></span>, nest them for Option[Option[T]]; <span class="marrow">f</span>.
document.querySelectorAll('.stepper').forEach(fig => {
  const frames = [...fig.querySelectorAll('.frame')];
  let i = 0;
  const nav = document.createElement('div');
  nav.className = 'st-nav';
  nav.innerHTML = `<button type="button" class="st-prev" aria-label="Previous step">←</button>
    <span class="st-dots">${frames.map(() => '<i></i>').join('')}</span>
    <button type="button" class="st-next" aria-label="Next step">→</button>
    <p class="st-caption" aria-live="polite"></p>`;
  fig.append(nav);
  fig.classList.add('js');
  const dots = [...nav.querySelectorAll('.st-dots i')];
  const show = k => {
    i = Math.max(0, Math.min(frames.length - 1, k));
    frames.forEach((f, j) => f.classList.toggle('current', j === i));
    dots.forEach((d, j) => d.classList.toggle('on', j <= i));
    nav.querySelector('.st-caption').innerHTML = frames[i].dataset.caption || '';
    nav.querySelector('.st-prev').disabled = i === 0;
    nav.querySelector('.st-next').disabled = i === frames.length - 1;
  };
  nav.querySelector('.st-prev').onclick = () => show(i - 1);
  nav.querySelector('.st-next').onclick = () => show(i + 1);
  show(0);
});
