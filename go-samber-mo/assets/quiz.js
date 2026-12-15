// Shared quiz widget. Markup:
// <form class="quiz"><fieldset data-answer="b" data-why="explanation"><legend>Q</legend>
//   <label><input type="radio" name="q1" value="a"> ...</label> ... <div class="fb"></div></fieldset></form>
// A label may hold a <pre> code snippet. Feedback is immediate; the explanation shows either way.
// Optional <p class="score"></p> anywhere: counts first attempts only, so changing an answer doesn't inflate it.
const quizScore = { asked: 0, right: 0, total: document.querySelectorAll('.quiz fieldset').length };
const showScore = () => document.querySelectorAll('.score').forEach(el => {
  el.innerHTML = `First-try score: ${quizScore.right} / ${quizScore.asked} answered (${quizScore.total} questions)` +
    `<span class="score-bar"><i style="width:${100 * quizScore.asked / quizScore.total}%"></i>` +
    `<b style="width:${100 * quizScore.right / quizScore.total}%"></b></span>`;
});
document.querySelectorAll('.quiz fieldset').forEach(fs => {
  fs.addEventListener('change', e => {
    const fb = fs.querySelector('.fb');
    const ok = e.target.value === fs.dataset.answer;
    if (!fs.dataset.tried) { fs.dataset.tried = '1'; quizScore.asked++; if (ok) quizScore.right++; showScore(); }
    fb.className = 'fb';
    void fb.offsetWidth; // restart the feedback animation on every answer
    fb.className = 'fb ' + (ok ? 'good' : 'bad');
    fs.classList.remove('shake', 'pop'); void fs.offsetWidth; fs.classList.add(ok ? 'pop' : 'shake');
    fb.textContent = (ok ? 'Right. ' : 'Not quite. ') + (fs.dataset.why || '');
  });
});
showScore();
