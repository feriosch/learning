package result0002

import (
	"errors"
	"strconv"
	"strings"
	"testing"
)

func TestLookupEnv(t *testing.T) {
	env := map[string]string{"PORT": "8080"}
	if got := LookupEnv(env, "PORT"); got.OrElse("") != "8080" {
		t.Errorf("LookupEnv(PORT) = %v, want Ok(\"8080\")", got)
	}
	got := LookupEnv(env, "HOST")
	if got.IsOk() {
		t.Fatalf("LookupEnv(HOST) = %v, want an error", got)
	}
	if !strings.Contains(got.Error().Error(), "HOST") {
		t.Errorf("error %q should mention the key HOST", got.Error())
	}
}

func TestParsePort(t *testing.T) {
	if got := ParsePort("8080"); got.OrElse(0) != 8080 {
		t.Errorf("ParsePort(\"8080\") = %v, want Ok(8080)", got)
	}
	for _, bad := range []string{"0", "70000", "-1"} {
		if got := ParsePort(bad); got.IsOk() {
			t.Errorf("ParsePort(%q) = %v, want an error (out of range)", bad, got)
		}
	}
	var numErr *strconv.NumError
	if err := ParsePort("eighty").Error(); !errors.As(err, &numErr) {
		t.Errorf("ParsePort(\"eighty\") error = %v, want strconv's *NumError kept", err)
	}
}

func TestListenAddr(t *testing.T) {
	if got, err := ListenAddr(map[string]string{"PORT": "8080"}); got != ":8080" || err != nil {
		t.Errorf("ListenAddr(PORT=8080) = %q, %v; want \":8080\", nil", got, err)
	}
	if _, err := ListenAddr(map[string]string{}); err == nil || !strings.Contains(err.Error(), "PORT") {
		t.Errorf("ListenAddr(no PORT) error = %v, want one mentioning PORT", err)
	}
	var numErr *strconv.NumError
	if _, err := ListenAddr(map[string]string{"PORT": "eighty"}); !errors.As(err, &numErr) {
		t.Errorf("ListenAddr(PORT=eighty) error = %v, want strconv's *NumError passed through", err)
	}
}
