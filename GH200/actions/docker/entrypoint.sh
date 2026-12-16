#!/bin/sh
set -eu
student="$1"
case "$student" in
  ''|*[!a-zA-Z0-9\ _-]*) echo 'Invalid student' >&2; exit 1 ;;
esac
if [ "${#student}" -gt 40 ]; then
  echo 'Student is too long' >&2
  exit 1
fi
printf 'greeting=Hello, %s\n' "$student" >> "$GITHUB_OUTPUT"
