#!/usr/bin/env bash
# Checks that the site at $1 serves the landing page, a course, a lesson and a Markdown file as text.
# Used by pr.yml against the built image and by deploy.yml against the deployed service.
set -euo pipefail
base="${1%/}"
fail() { echo "FAIL: $*" >&2; exit 1; }

curl -fsS "$base/" | grep -q 'href="go-samber-mo/"' || fail "/ does not list go-samber-mo"
curl -fsS "$base/go-samber-mo/" | grep -q '<h1>' || fail "/go-samber-mo/ is not the course home"
lesson="$(cd "$(dirname "$0")/.." && ls go-samber-mo/lessons/*.html | head -1)"
curl -fsS -o /dev/null "$base/$lesson" || fail "$lesson not served"
type="$(curl -fsS -o /dev/null -w '%{content_type}' "$base/go-samber-mo/MISSION.md")"
[[ "$type" == text/plain* ]] || fail "MISSION.md served as $type"
curl -fsSI "$base/" | grep -qi '^x-robots-tag: noindex' || fail "no X-Robots-Tag header"
code="$(curl -s -o /dev/null -w '%{http_code}' "$base/.github/workflows/deploy.yml")"
[[ "$code" == 404 ]] || fail "dotfiles are served ($code)"
echo "OK: $base"
