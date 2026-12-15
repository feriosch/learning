// Lesson 0002 exercise. Make one test green at a time:
//
//	go test -run TestLookupEnv  ./exercises/0002-result/
//	go test -run TestParsePort  ./exercises/0002-result/
//	go test -run TestListenAddr ./exercises/0002-result/
package result0002

import (
	"strconv"

	"github.com/samber/mo"
	"github.com/samber/mo/result"
)

// LookupEnv returns the value for key, or an error mentioning the key.
//
// Step 1: v, ok := env[key]
// Step 2: if !ok, return mo.Errf[string]("missing env var %s", key)
// Step 3: otherwise wrap v as a success.
func LookupEnv(env map[string]string, key string) mo.Result[string] {
	panic("TODO")
}

// ParsePort turns "8080" into 8080. It fails if s is not a number
// (keep strconv's own error, don't replace it) or is outside 1-65535.
//
// Step 1: strconv.Atoi(s) returns (int, error). Which constructor takes exactly that?
// Step 2: the range check goes int -> int. The method .FlatMap is enough here.
//
//	(Why can a method do it this time, when it couldn't in lesson 0001?)
func ParsePort(s string) mo.Result[int] {
	_ = strconv.Atoi // remove once used
	panic("TODO")
}

// ListenAddr reads PORT from env and returns ":8080", or the first error.
// Callers are plain Go, so this is the boundary: return (string, error).
//
// Step 1: start from LookupEnv(env, "PORT").
// Step 2: chain ParsePort. It can fail: Map or FlatMap?
// Step 3: format with fmt.Sprintf(":%d", port). It can't fail: Map or FlatMap?
// Step 4: leave mo with .Get().
func ListenAddr(env map[string]string) (string, error) {
	_ = result.Pipe2[string, int, string] // remove once used
	panic("TODO")
}
