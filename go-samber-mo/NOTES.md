# Notes

- Wants lessons in their own directory inside the `learning` repo (this folder).
- Mission is provisional: ask what the personal project is (domain, CLI/API/etc.) and tailor examples to it.
- Answered "Yes in Go only" to prior Option/Result experience: ask what they used (hand-rolled? mo itself? another lib?).
- Exercises are Go tests in `exercises/`; run with `go test ./exercises/...` from this folder.
- Teaching against mo v1.17.0 (pinned in go.mod).
- Lesson 0001 exercise: got stuck, asked for the answer. Misconception seen: thought `mo.Some(x)` checks presence; tried the method `.FlatMap` to change types. So lesson 0002 opens with retrieval on those, gives numbered steps per function, and a worked example of the same shape before the exercise (fade the scaffolding later).
- Asked good "why" questions (why FlatMap, why the double brackets): enjoys the reasoning behind the API. Keep explaining design choices.
- Repo only allows squash merges. Work on a branch from main, PR into main.
- Prefers choosing between code snippets in the HTML over writing code in exercise files (asked at lesson 0003), and wants many questions. From 0003 on: practice = code-choice quizzes (`assets/quiz.js` supports `<pre>` in answers and a first-try score). Verify every snippet: wrong options must fail for the stated reason.
- Visuals, animations and transitions help a lot (asked after lesson 0003). Every lesson should have at least one interactive diagram: `assets/railway.js` (value travelling through a pipeline; traces must come from running the real code), `assets/stepper.js` (frame-by-frame diagrams, `.mbox` boxes for Option/Result), `assets/fx.js` (scroll reveal). Respect prefers-reduced-motion.
- Wrapped code comments were confusing. `assets/code.js` now colours Go and soft-wraps with a hanging indent, and wide screens give code blocks more room. Still keep code lines under ~70 chars where possible.
- Lesson 0004 (JSON + databases) was chosen without knowing the project; still ask what the project is. New reusable component: `assets/lab.js` (pick inputs, see verified outputs, flag traps).
