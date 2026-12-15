# Mission: samber/mo in my own Go project

## Why
Use `samber/mo` in a personal Go project to model "maybe missing" values and fallible operations explicitly, instead of nil pointers and scattered `(T, bool)` / `(T, error)` checks.

_Provisional: refine once we know what the project is (see NOTES.md)._

## Success looks like
- Read any `mo` signature (type parameters included) without guessing
- Choose correctly between `Option`, `Result`, `Either` and plain Go for a given function
- Convert at the boundary: `(T, bool)`, `*T`, `(T, error)` in and out of `mo` types
- Chain transformations that change type (`option.Map`, `result` helpers) without nested `if`s
- Know when *not* to use `mo` (and say why)

## Constraints
- Comfortable with Go, but has not used generics yet: teach the generics needed, just in time
- Some prior exposure to Option/Result types, in Go only

## Out of scope
- `IO`, `Task`, `State`, `Future` until Option/Result/Either are solid
- Category theory vocabulary beyond what the API names require
