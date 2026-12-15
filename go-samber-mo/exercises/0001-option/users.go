// Lesson 0001 exercise. Replace each panic("TODO") and run:
//
//	go test ./exercises/0001-option/
package option0001

import (
	"github.com/samber/mo"
)

type User struct {
	ID       int
	Nickname mo.Option[string] // not every user picked one
}

var users = map[int]User{
	1: {ID: 1, Nickname: mo.Some("gopher")},
	2: {ID: 2, Nickname: mo.None[string]()},
	3: {ID: 3}, // zero value: what is Nickname here?
}

// FindUser returns the user, or None if the id is unknown.
// Hint: a map lookup already gives you (value, ok).
func FindUser(id int) mo.Option[User] {
	return mo.Some(users[id])
}

// DisplayName returns the user's nickname, "anonymous" if they have none,
// or "unknown" if the user doesn't exist.
func DisplayName(id int) string {
	return mo.Some(users[id].Nickname.OrElse("anonymous")).OrElse("unknown")
}

// NicknameLength returns the length of the user's nickname, or None.
// It must change the type: Option[User] -> Option[string] -> Option[int].
// Hint: the method .Map can't do this (why?). Use option.FlatMap, then option.Map.
func NicknameLength(id int) mo.Option[int] {
	nickname := func(u User) mo.Option[string] { return u.Nickname }
	return mo.Some(users[id]).FlatMap(nickname)
}
