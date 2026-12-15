// Railway diagram: watch a value travel through a pipeline of steps.
// <figure class="railway" data-config='{"top":"Some","bottom":"None","steps":["FindUser(id)", ...],
//   "inputs":[{"label":"id = 1","trace":["Some(User 1)", ...]},
//             {"label":"id = 99","trace":[{"b":"None"}]}]}'></figure>
// trace[i] is the value after steps[i]: a string stays on the top track, {"b": "..."} drops to the
// bottom track, and every later step is skipped. Add "neutral": true when the bottom track is a
// legitimate case (Either's Left) rather than a failure. An input with "start": "bottom" begins on the
// bottom track (e.g. an Either that is already a Left). Values must come from running the real code.
// Other components can draw one with window.mountRailway(figure, config); calling it again redraws.
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));

  const mount = (fig, cfg) => {
    if (fig._rwObserver) fig._rwObserver.disconnect();
    fig.classList.add('railway');
    const n = cfg.steps.length, cols = n + 2;
    fig.classList.toggle('neutral', !!cfg.neutral);
    const cells = lane => Array.from({ length: cols }, (_, c) =>
      `<div class="rw-cell rw-c${lane}" style="grid-column:${c + 2};grid-row:${lane}"><i class="rw-dot"></i><span class="rw-v"></span></div>`).join('');
    fig.innerHTML = `
      <div class="rw-controls">${cfg.inputs.map((inp, i) => `<button type="button" data-i="${i}">${esc(inp.label)}</button>`).join('')}</div>
      <div class="rw-board" style="--cols:${cols}">
        <div class="rw-st" style="grid-column:2">input</div>
        ${cfg.steps.map((s, i) => `<div class="rw-st" style="grid-column:${i + 3}"><code>${esc(s).replace(/([.(])/g, "<wbr>$1")}</code></div>`).join('')}
        <div class="rw-st" style="grid-column:${cols + 1}">result</div>
        <div class="rw-name" style="grid-row:2">${esc(cfg.top)}</div>
        <div class="rw-name rw-nb" style="grid-row:3">${esc(cfg.bottom)}</div>
        <div class="rw-line rw-top" style="grid-row:2"></div>
        <div class="rw-line rw-bottom" style="grid-row:3"></div>
        ${cells(2)}${cells(3)}
        <div class="rw-token" hidden></div>
      </div>
      <figcaption class="rw-caption" aria-live="polite">Pick an input to run it through the pipeline.</figcaption>`;

    const board = fig.querySelector('.rw-board');
    const token = fig.querySelector('.rw-token');
    const st = [...fig.querySelectorAll('.rw-st')];
    const lane = { top: [...board.querySelectorAll('.rw-cell')].slice(0, cols), bottom: [...board.querySelectorAll('.rw-cell')].slice(cols) };
    const caption = fig.querySelector('.rw-caption');
    let run = 0;

    let at = null;
    const place = () => {
      if (!at) return;
      const dot = lane[at.where][at.col].querySelector('.rw-dot');
      const d = dot.getBoundingClientRect(), bd = board.getBoundingClientRect();
      token.style.left = d.left - bd.left + d.width / 2 + 'px';
      token.style.top = d.top - bd.top + d.height / 2 + 'px';
    };
    fig._rwObserver = new ResizeObserver(place); // window resizes and values that wrap both move the dots
    fig._rwObserver.observe(board);
    const move = (col, where, value) => {
      const cell = lane[where][col];
      at = { col, where }; place();
      token.className = 'rw-token ' + where;
      if (value !== undefined) { const v = cell.querySelector('.rw-v'); v.textContent = value; cell.classList.add('shown'); }
    };

    fig.querySelectorAll('button').forEach(btn => btn.addEventListener('click', async () => {
      const me = ++run, inp = cfg.inputs[btn.dataset.i];
      fig.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === btn));
      st.forEach(s => s.classList.remove('ok', 'fail', 'skip'));
      board.querySelectorAll('.rw-cell').forEach(c => c.classList.remove('shown'));
      let where = inp.start === 'bottom' ? 'bottom' : 'top', last = inp.label, failedAt = where === 'bottom' ? 'input' : null;
      token.hidden = false; token.classList.add('instant'); move(0, where, inp.label);
      await wait(30); token.classList.remove('instant');
      caption.textContent = `Running ${inp.label}…`;
      for (let i = 0; i < n; i++) {
        await wait(650); if (me !== run) return;
        if (where === 'bottom') { st[i + 1].classList.add('skip'); move(i + 1, 'bottom'); continue; }
        const v = inp.trace[i];
        if (typeof v === 'object') {
          move(i + 1, 'top'); await wait(450); if (me !== run) return;
          where = 'bottom'; failedAt = cfg.steps[i]; last = v.b;
          st[i + 1].classList.add('fail'); move(i + 1, 'bottom', v.b);
        } else { last = v; st[i + 1].classList.add('ok'); move(i + 1, 'top', v); }
      }
      await wait(650); if (me !== run) return;
      move(cols - 1, where, last);
      caption.textContent = !failedAt ? `${inp.label} → ${last}. Every step ran.`
        : cfg.neutral ? `${inp.label} → ${last}. It's on the ${cfg.bottom} track, so later steps left it untouched.`
        : `${inp.label} → ${last}. It left the top track at ${failedAt}; later steps never ran.`;
    }));
  };
  window.mountRailway = mount;
  document.querySelectorAll('.railway[data-config]').forEach(fig => mount(fig, JSON.parse(fig.dataset.config)));
})();
