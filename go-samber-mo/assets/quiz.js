// Shared quiz widget. Markup:
// <form class="quiz"><fieldset data-answer="b" data-why="explanation"><legend>Q</legend>
//   <label><input type="radio" name="q1" value="a"> ...</label> ... <div class="fb"></div></fieldset></form>
// A label may hold a <pre> code snippet. Feedback is immediate; the explanation shows either way.
// Optional <p class="score"></p> anywhere: counts first attempts only, so changing an answer doesn't inflate it.
// Review queue: a question missed on the first try is saved in localStorage (with its page and HTML) and
// shows up on the course home page (index.html); answering it right on the first try removes it.
const REVIEW_KEY = 'samber-mo-course:missed';
const review = {
  load() { try { return JSON.parse(localStorage.getItem(REVIEW_KEY)) || {}; } catch { return {}; } },
  save(all) { try { localStorage.setItem(REVIEW_KEY, JSON.stringify(all)); } catch { /* storage blocked: review just stays empty */ } },
};
const remember = (fs, ok) => {
  const all = review.load();
  const id = fs.dataset.reviewId || location.pathname.split('/').pop() + '#' + fs.querySelector('input').name;
  if (ok) delete all[id];
  else if (!fs.dataset.reviewId) { // in a lesson: store a clean copy of the question
    const copy = fs.cloneNode(true);
    copy.removeAttribute('data-tried'); copy.classList.remove('shake', 'pop', 'fx', 'fx-in');
    copy.querySelector('.fb').textContent = ''; copy.querySelector('.fb').className = 'fb';
    copy.querySelectorAll('input').forEach(i => i.removeAttribute('checked'));
    all[id] = { lesson: document.title, page: location.pathname.split('/').pop(), html: copy.outerHTML, at: Date.now() };
  }
  review.save(all);
};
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
    if (!fs.dataset.tried) { fs.dataset.tried = '1'; quizScore.asked++; if (ok) quizScore.right++; showScore(); remember(fs, ok); }
    fb.className = 'fb';
    void fb.offsetWidth; // restart the feedback animation on every answer
    fb.className = 'fb ' + (ok ? 'good' : 'bad');
    fs.classList.remove('shake', 'pop'); void fs.offsetWidth; fs.classList.add(ok ? 'pop' : 'shake');
    fb.textContent = (ok ? 'Right. ' : 'Not quite. ') + (fs.dataset.why || '');
  });
});
showScore();
