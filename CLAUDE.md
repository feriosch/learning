# Learning repo

One folder per topic, each a course built with the `/mattpocock-skills:teach` skill (the learner starts it; it can't be auto-invoked). Current course: `go-samber-mo/` (samber/mo, pinned in its `go.mod`); its entry page is `go-samber-mo/index.html`. A new course is also listed in the root `index.html`, the landing page of https://learning.nanders.app.

Before changing a course, read its `NOTES.md`: the learner's preferences and past decisions live there, and new ones get appended there.

## Lesson standard

Every lesson and every change to one meets all of these:

- **Verified.** Compile or run every snippet, answer option, lab output, puzzle and railway trace against the pinned version, in a scratch Go module outside the repo (copy the course `go.mod`/`go.sum`; `mo/result` needs testify listed). A wrong option must fail for the exact reason its feedback gives; quote real compiler errors.
- **Varied.** Each question gets its own setting (bakery, sensor, cinema…). Worked examples may stay on one running example (users, ports).
- **Interactive.** Score bar (`<p class="score">`) at top and bottom, a warm-up round on earlier lessons (from the second lesson on), at least one lab or stepper, a pipe builder where a pipeline fits, two spot-the-bug puzzles. Usage is in each `assets/*.js` header comment.
- **Fair quizzes.** Three options of similar length, numbered legends (`<span class="qn">`), a `data-why` on every question. `quiz.js` doesn't shuffle, so spread right answers evenly: shuffle positions within each block of three questions.
- **Readable code.** Lines under ~70 characters; comments on their own line, because a wrapped trailing comment reads as code. Load `code.js` before `spotbug.js`.
- **Linked.** Ends with "Read next" (a primary source) and a callout inviting follow-up questions. The previous lesson gets a "Next:" link, `index.html` lists the lesson, and the matching `reference/` cheat sheet gains its material.

Build pages with a throwaway Python generator: write `data-config` as `html.escape(json.dumps(cfg), quote=True)`. Generators stay out of the repo; edit the HTML in place for small changes.

## Checking

Use Playwright (headless Chromium) on every touched page:

- Answering each `data-answer` gives a full score.
- Every puzzle reveals its fix.
- No `pageerror` or console errors.
- Save screenshots to the scratchpad, never the repo.
- Measure layout numerically (`getBoundingClientRect`) and wait for animations before trusting a screenshot.

## Hosting

Every merge to `main` deploys the repo as it is to the Cloud Run service `nando-learning` (nando-server's ADR 0023), served at https://learning.nanders.app. Pages must work from any folder depth over HTTP as well as from disk: keep links relative. `deploy/check.sh <url>` checks a running copy; CI runs it on every PR (`.github/workflows/info.md`). The one-off GCP setup is nando-server#333.

## Git

The repo allows squash merges only.

- **Branches:** one branch and pull request per change, cut from `origin/main`.
- **Merging:** merge only after the learner says so.
- **Conflicts:** pull requests that each append to `NOTES.md` conflict. Merge `main` into the later branch and keep both sides.
