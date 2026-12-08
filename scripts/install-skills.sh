#!/bin/sh
# Copies skills/ so OpenCode (and Claude-compatible agents) discover them.
set -e
cd "$(dirname "$0")/.."
for d in .opencode/skill .claude/skills; do mkdir -p "$d"; cp -R skills/. "$d"/; done
echo "Skills installed in .opencode/skill and .claude/skills"
