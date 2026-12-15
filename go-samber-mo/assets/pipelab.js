// Pipe builder: flip switches on each step of a pipeline and see whether it compiles.
// If it doesn't, show the real compiler error and why; if it does, draw it as a railway to run inputs.
// <figure class="pipelab" data-config='{"slots":[{"label":"parse","options":["result.FlatMap(parseInt)", ...]}],
//   "combos":{"0|1":{"ok":false,"code":"…","error":"…","why":["…"]},
//             "0|0":{"ok":true,"code":"…","warn":"optional","railway":{…railway.js config…}}}}'></figure>
// Every combo must come from compiling and running the real code. Needs railway.js; uses code.js if loaded.
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  document.querySelectorAll('.pipelab').forEach(fig => {
    const cfg = JSON.parse(fig.dataset.config);
    const pick = cfg.slots.map(() => 0);
    const tried = new Set(), total = Object.keys(cfg.combos).length;
    const working = Object.values(cfg.combos).filter(c => c.ok).length;
    fig.innerHTML = cfg.slots.map((s, i) => `
      <div class="lab-picker" role="radiogroup" aria-label="${esc(s.label)}"><span class="lab-label">${esc(s.label)}</span>
        ${s.options.map((o, j) => `<button type="button" role="radio" data-s="${i}" data-o="${j}"><code>${esc(o)}</code></button>`).join('')}
      </div>`).join('') + `
      <pre class="pl-code"></pre>
      <div class="pl-status" aria-live="polite"></div>
      <figure class="pl-rail"></figure>
      <p class="pl-progress"></p>`;
    const status = fig.querySelector('.pl-status'), rail = fig.querySelector('.pl-rail');
    const render = () => {
      const key = pick.join('|'), c = cfg.combos[key];
      tried.add(key);
      fig.querySelectorAll('.lab-picker button').forEach(b => {
        const on = pick[b.dataset.s] == b.dataset.o;
        b.classList.toggle('on', on); b.setAttribute('aria-checked', on);
      });
      const pre = fig.querySelector('.pl-code');
      pre.textContent = c.code; if (window.highlightCode) window.highlightCode(pre);
      fig.classList.toggle('broken', !c.ok);
      fig.classList.toggle('danger', !!c.warn);
      status.className = 'pl-status ' + (c.ok ? (c.warn ? 'warn' : 'good') : 'bad');
      status.innerHTML = c.ok
        ? `<strong>${c.warn ? '⚠ Compiles, but…' : '✓ Compiles.'}</strong> ${c.warn ? esc(c.warn) : 'Run an input through it:'}`
        : `<strong>✗ Doesn't compile.</strong><code class="pl-err">${esc(c.error)}</code>` +
          `<ul>${c.why.map(w => `<li>${esc(w)}</li>`).join('')}</ul>`;
      status.classList.remove('in'); void status.offsetWidth; status.classList.add('in');
      rail.hidden = !c.ok;
      if (c.ok) window.mountRailway(rail, c.railway);
      const found = [...tried].filter(k => cfg.combos[k].ok).length;
      fig.querySelector('.pl-progress').textContent =
        `Tried ${tried.size} of ${total} combinations · ${found} of ${working} that compile found`;
    };
    fig.querySelectorAll('.lab-picker button').forEach(b => b.addEventListener('click', () => { pick[b.dataset.s] = +b.dataset.o; render(); }));
    render();
  });
})();
