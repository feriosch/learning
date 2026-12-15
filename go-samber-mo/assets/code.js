// Go syntax colouring and editor-style soft wrap for every <pre>, no dependencies.
// Each line becomes a block whose wrapped continuation is indented past the line's own
// indentation, so a wrapped comment never looks like a new line of code.
(() => {
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const token = /(\/\/.*$)|("(?:\\.|[^"\\])*"|`[^`]*`)|\b(func|return|if|else|for|range|var|const|type|package|import|struct|interface|map|chan|go|defer|switch|case|default|break|continue|nil|true|false)\b|\b(string|int|bool|error|any|byte|rune)\b|\b(\d+)\b/g;
  const kinds = ['cm', 'st', 'kw', 'ty', 'nu'];
  const colour = line => {
    let out = '', last = 0;
    line.replace(token, (m, ...groups) => {
      const at = groups[5];
      out += esc(line.slice(last, at)) + `<span class="tk-${kinds[groups.findIndex(g => g !== undefined)]}">${esc(m)}</span>`;
      last = at + m.length;
    });
    return out + esc(line.slice(last));
  };
  const highlight = pre => {
    if (pre.querySelector('*')) return; // already contains markup: leave it alone
    pre.classList.add('hl');
    pre.innerHTML = pre.textContent.replace(/\n$/, '').split('\n').map(line => {
      const indent = line.match(/^ */)[0].length + 4;
      return `<span class="ln" style="--hang:${indent}ch">${colour(line) || ' '}</span>`;
    }).join('');
  };
  window.highlightCode = highlight; // for components that write code after page load
  window.colourGo = colour;          // one line of Go → coloured HTML
  document.querySelectorAll('pre').forEach(highlight);
})();
