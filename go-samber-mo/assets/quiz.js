// Shared quiz widget. Markup:
// <form class="quiz"><fieldset data-answer="b" data-why="explanation"><legend>Q</legend>
//   <label><input type="radio" name="q1" value="a"> ...</label> ... <div class="fb"></div></fieldset></form>
// Feedback is immediate on selection; the explanation shows either way.
document.querySelectorAll('.quiz fieldset').forEach(fs => {
  fs.addEventListener('change', e => {
    const fb = fs.querySelector('.fb');
    const ok = e.target.value === fs.dataset.answer;
    fb.className = 'fb ' + (ok ? 'good' : 'bad');
    fb.textContent = (ok ? 'Right. ' : 'Not quite. ') + (fs.dataset.why || '');
  });
});
