#!/bin/sh
# Join a scene prompt with the shared STYLE and NEG blocks into one paste-ready prompt.
# usage: ./images/build-prompt.sh images/prompts/home-hero.txt [| pbcopy]
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
SCENE="$1"
if [ -z "$SCENE" ] || [ ! -f "$SCENE" ]; then
  echo "usage: $0 <scene-prompt-file>" >&2
  exit 1
fi
if grep -q '\[' "$DIR/STYLE.txt" "$DIR/NEG.txt"; then
  echo "warning: STYLE.txt or NEG.txt still has [PLACEHOLDERS] to fill in" >&2
fi
printf '%s %s %s\n' "$(tr '\n' ' ' < "$SCENE")" "$(tr '\n' ' ' < "$DIR/STYLE.txt")" "$(tr '\n' ' ' < "$DIR/NEG.txt")"
