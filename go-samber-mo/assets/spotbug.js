// Spot the bug: click the line that's wrong, then see what really happens and the fix.
// <figure class="spotbug" data-config='{"lines":["func …", …], "bug":[2], "happens":"verified output or error",
//   "why":"explanation", "fix":{"from":[1,2], "to":["new line", …]}}'></figure>
// "bug" lists every line that counts as the culprit. "happens" must come from running the code.
// Load code.js before this file to get coloured lines.
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const colour = s => (window.colourGo ? window.colourGo(s) : esc(s)) || ' ';
  document.querySelectorAll('.spotbug').forEach(fig => {
    const cfg = JSON.parse(fig.dataset.config);
    let misses = 0, done = false;
    // "to" lines are written without the outer indent, so strip it from the removed lines too.
    const base = cfg.lines[cfg.fix.from[0]].match(/^ */)[0].length;
    fig.innerHTML = `<p class="sb-prompt">Click the line with the bug.</p>
      <div class="sb-code">${cfg.lines.map((l, i) => `<button type="button" class="sb-line" data-i="${i}" style="--hang:${l.match(/^ */)[0].length + 4}ch">${colour(l)}</button>`).join('')}</div>
      <p class="sb-msg" aria-live="polite"></p>
      <div class="sb-reveal" hidden>
        <p><strong>What really happens:</strong></p><code class="sb-happens">${esc(cfg.happens)}</code>
        <p>${esc(cfg.why)}</p>
        <p><strong>The fix:</strong></p>
        <pre class="sb-diff">${cfg.fix.from.map(i => `<span class="del">- ${esc(cfg.lines[i].replace(new RegExp(`^ {0,${base}}`), '').trimEnd())}</span>`).join('')}${cfg.fix.to.map(l => `<span class="add">+ ${esc(l.trimEnd())}</span>`).join('')}</pre>
      </div>`;
    const msg = fig.querySelector('.sb-msg');
    const reveal = () => {
      done = true;
      cfg.bug.forEach(i => fig.querySelector(`.sb-line[data-i="${i}"]`).classList.add('right'));
      const r = fig.querySelector('.sb-reveal'); r.hidden = false; r.classList.add('in');
    };
    fig.querySelectorAll('.sb-line').forEach(btn => btn.addEventListener('click', () => {
      if (done) return;
      const i = +btn.dataset.i;
      if (cfg.bug.includes(i)) {
        msg.className = 'sb-msg good';
        msg.textContent = misses ? `Found it after ${misses} miss${misses > 1 ? 'es' : ''}.` : 'Found it on the first try!';
        reveal();
      } else {
        misses++;
        btn.classList.remove('wrong'); void btn.offsetWidth; btn.classList.add('wrong');
        msg.className = 'sb-msg bad';
        msg.innerHTML = 'Not this line. Try again.' + (misses >= 2 ? ' <button type="button" class="sb-show">Show me</button>' : '');
        msg.querySelector('.sb-show')?.addEventListener('click', () => { msg.className = 'sb-msg'; msg.textContent = 'Here it is:'; reveal(); });
      }
    }));
  });
})();
