#!/usr/bin/env bash
set -eu
d=$(mktemp -d)
cd "$d"
git --version
probe() {
  local source="$1" key="$2" fmt="$3" target="$4" expected="$5" out
  git init -q --object-format="$fmt" "$target"
  if out=$(git -C "$target" fetch -q --depth=1 "$source" "$key" 2>&1); then
    git -C "$target" checkout -q --detach FETCH_HEAD
    test "$(git -C "$target" rev-parse HEAD)" = "$expected"
    echo "$target PASS"
  else echo "$target FAIL $out"; fi
}
for src in sha1 sha256; do
 git init -q -b main --object-format="$src" "$src"
 git -C "$src" -c user.name=Fixture -c user.email=fixture@example.invalid commit -q --allow-empty -m test
 id=$(git -C "$src" rev-parse HEAD)
 for dest in sha1 sha256; do
  probe "file://$d/$src" "$id" "$dest" "$src-to-$dest" "$id"
 done
done
if [ "${1:-}" = github ]; then
 url=https://github.com/teshvvv/daily-brief-skill.git
 id=7baf2c9bd55189582c8500a5ac09c6bb8eb585c75c687202c1721df23c0a8f92
 git ls-remote "$url" refs/pull/15/head refs/heads/review/planner-safety
 for fmt in sha1 sha256; do
 probe "$url" "$id" "$fmt" "github-id-$fmt" "$id"
 probe "$url" refs/pull/15/head "$fmt" "github-pr-$fmt" "$id"
 done
 git clone -q --depth=1 --branch review/planner-safety "$url" auto
 git -C auto rev-parse --show-object-format HEAD
fi
