package option0001

import (
	"testing"

	"github.com/samber/mo"
)

func TestFindUser(t *testing.T) {
	if FindUser(1).IsAbsent() {
		t.Error("FindUser(1): want Some, got None")
	}
	if FindUser(99).IsPresent() {
		t.Error("FindUser(99): want None, got Some")
	}
}

func TestDisplayName(t *testing.T) {
	cases := map[int]string{1: "gopher", 2: "anonymous", 3: "anonymous", 99: "unknown"}
	for id, want := range cases {
		if got := DisplayName(id); got != want {
			t.Errorf("DisplayName(%d) = %q, want %q", id, got, want)
		}
	}
}

func TestNicknameLength(t *testing.T) {
	cases := map[int]mo.Option[int]{1: mo.Some(6), 2: mo.None[int](), 99: mo.None[int]()}
	for id, want := range cases {
		if got := NicknameLength(id); !got.Equal(want) {
			t.Errorf("NicknameLength(%d) = %v, want %v", id, got, want)
		}
	}
}
