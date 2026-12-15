# Learning

My personal learning repo. Each folder is one topic I'm studying. Topics can be anything: programming languages and libraries, software architecture, investing, and so on.

Every topic is a small, self-contained course built with Claude Code's `/mattpocock-skills:teach` skill. It has interactive HTML lessons, cheat sheets, and practice that checks what I actually remember. The lessons are built around a goal I set, and the facts in them are checked against primary sources. For code topics, every snippet is run before it goes in a lesson.

## Topics

| Topic | What it covers | Start here |
|---|---|---|
| [`go-samber-mo/`](go-samber-mo/) | [samber/mo](https://github.com/samber/mo) for Go: Option, Result, Either, Do and Fold | [`index.html`](go-samber-mo/index.html) |

## Inside a topic

| Path | What it is |
|---|---|
| `index.html` | Course home: every lesson and cheat sheet, plus a list of questions I got wrong, to review |
| `lessons/` | Numbered HTML lessons with quizzes, diagrams and hands-on labs |
| `reference/` | Cheat sheets to keep open while working |
| `exercises/` | Hands-on practice, when the topic has any (for Go: `go test ./exercises/...`) |
| `MISSION.md` | Why I'm learning this and what success looks like |
| `RESOURCES.md` | The trusted sources lessons are checked against |
| `NOTES.md` | How I learn best, and decisions made along the way |
| `learning-records/` | Where I started and what changed |

Lessons are plain HTML files: open them straight from disk in a browser, with no server or build step.

## Adding a topic

1. Create a folder with a short kebab-case name, such as `software-architecture` or `investing-basics`.
2. In Claude Code, run `/mattpocock-skills:teach` and say what you want to learn and why.
3. Add the topic to the table above.

[`CLAUDE.md`](CLAUDE.md) holds the standard every lesson must meet. Claude reads it automatically.
