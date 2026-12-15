# samber/mo Resources

## Knowledge

- [samber/mo README](https://github.com/samber/mo)
  Official overview, every type and method with playground links. Use for: API surface, quick examples.
- [pkg.go.dev: github.com/samber/mo](https://pkg.go.dev/github.com/samber/mo)
  Generated API docs with exact signatures. Use for: checking what a method really takes and returns.
- [samber/mo source: option.go](https://github.com/samber/mo/blob/main/option.go)
  Short, readable implementation. Use for: settling "what does this actually do?" (e.g. `Map` returning None).
- [Go tutorial: Getting started with generics](https://go.dev/doc/tutorial/generics)
  Official, hands-on intro to type parameters and constraints. Use for: the generics needed to read `mo`.
- [Go blog: An Introduction To Generics](https://go.dev/blog/intro-generics)
  Official explanation of type parameters, type sets, inference. Use for: deeper "why" behind the syntax.
- [Type parameters proposal: No parameterized methods](https://go.googlesource.com/proposal/+/refs/heads/master/design/43651-type-parameters.md#No-parameterized-methods)
  Why Go methods can't declare their own type parameters. Use for: why `mo` has `option.Map` as a function.

## Wisdom (Communities)

- [r/golang](https://www.reddit.com/r/golang/)
  Large, moderated Go community. Use for: "is mo idiomatic here?" design debates.
- [Gophers Slack](https://invite.slack.golangbridge.org/)
  Official-ish Go community chat (#generics, #newbies). Use for: quick real-time feedback.
- [samber/mo issues & discussions](https://github.com/samber/mo/issues)
  The maintainer's own tracker. Use for: bugs, missing helpers, API intent.

## Gaps
- No high-trust long-form guide on *when* to adopt mo in real Go codebases; gather this from community discussion.
