// Pipe builder: flip switches on each step of a pipeline and see whether it compiles.
// If it doesn't, show the real compiler error and why; if it does, draw it as a railway to run inputs.
// <figure class="pipelab" data-config='{"slots":[{"label":"parse","options":["result.FlatMap(parseInt)", ...]}],
//   "combos":{"0|1":{"ok":false,"code":"…","error":"…","why":["…"]},
//             "0|0":{"ok":true,"code":"…","warn":"optional","railway":{…railway.js config…}}}}'></figure>
// Reorder mode: give "items":["step a", "step b", …] instead of "slots"; the steps can be dragged (or moved
// with ↑/↓) and combos are keyed by the order of item indexes, e.g. "2,0,1".
// Every combo must come from compiling and running the real code. Needs railway.js; uses code.js if loaded.
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  document.querySelectorAll('.pipelab').forEach(fig => {
    const cfg = JSON.parse(fig.dataset.config);
    const ordering = !!cfg.items;
    const pick = ordering ? (cfg.start || cfg.items.map((_, i) => i)) : cfg.slots.map(() => 0);
    const tried = new Set(), total = Object.keys(cfg.combos).length;
    const working = Object.values(cfg.combos).filter(c => c.ok).length;
    fig.innerHTML = (ordering ? '<ol class="pl-order"></ol>' : cfg.slots.map((s, i) => `
      <div class="lab-picker" role="radiogroup" aria-label="${esc(s.label)}"><span class="lab-label">${esc(s.label)}</span>
        ${s.options.map((o, j) => `<button type="button" role="radio" data-s="${i}" data-o="${j}"><code>${esc(o)}</code></button>`).join('')}
      </div>`).join('')) + `
      <pre class="pl-code"></pre>
      <div class="pl-status" aria-live="polite"></div>
      <figure class="pl-rail"></figure>
      <p class="pl-progress"></p>`;
    const status = fig.querySelector('.pl-status'), rail = fig.querySelector('.pl-rail');
    const list = fig.querySelector('.pl-order');
    const drawList = () => {
      list.innerHTML = pick.map((it, pos) => `<li draggable="true" data-pos="${pos}">
        <span class="pl-handle" aria-hidden="true">⠿</span><span class="pl-n">${pos + 1}</span><code>${esc(cfg.items[it])}</code>
        <button type="button" class="pl-up" aria-label="Move ${esc(cfg.items[it])} up" ${pos ? '' : 'disabled'}>↑</button>
        <button type="button" class="pl-down" aria-label="Move ${esc(cfg.items[it])} down" ${pos < pick.length - 1 ? '' : 'disabled'}>↓</button></li>`).join('');
    };
    const moveItem = (from, to) => {
      if (to < 0 || to >= pick.length || from === to) return;
      pick.splice(to, 0, pick.splice(from, 1)[0]);
      render(to, to < from ? '.pl-up' : '.pl-down');
    };
    if (ordering) {
      let dragFrom = null;
      list.addEventListener('dragstart', e => { dragFrom = +e.target.closest('li').dataset.pos; e.target.closest('li').classList.add('dragging'); });
      list.addEventListener('dragend', () => list.querySelectorAll('li').forEach(li => li.classList.remove('dragging', 'over')));
      list.addEventListener('dragover', e => {
        e.preventDefault();
        list.querySelectorAll('li').forEach(li => li.classList.toggle('over', li === e.target.closest('li')));
      });
      list.addEventListener('drop', e => { e.preventDefault(); const li = e.target.closest('li'); if (li && dragFrom !== null) moveItem(dragFrom, +li.dataset.pos); dragFrom = null; });
      list.addEventListener('click', e => {
        const li = e.target.closest('li'); if (!li) return;
        const pos = +li.dataset.pos;
        if (e.target.closest('.pl-up')) moveItem(pos, pos - 1);
        if (e.target.closest('.pl-down')) moveItem(pos, pos + 1);
      });
    }
    const render = (moved, dir) => {
      const key = pick.join(ordering ? ',' : '|'), c = cfg.combos[key];
      if (ordering) {
        drawList();
        if (moved !== undefined) {
          const li = list.children[moved]; li.classList.add('moved');
          const btn = li.querySelector(dir); // keep keyboard focus on the moved step
          (btn.disabled ? li.querySelector(dir === '.pl-up' ? '.pl-down' : '.pl-up') : btn).focus();
        }
      }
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
