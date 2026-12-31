#!/bin/sh
# Refresh the gh-pages branch (what GitHub Pages serves) from the built site.
set -e
cd "$(dirname "$0")/.."
d=$(mktemp -d); cp -r site/index.html site/voice site/street "$d/"; touch "$d/.nojekyll"
export GIT_INDEX_FILE="$d/.idx"
git --work-tree="$d" add -f index.html voice street .nojekyll
c=$(git commit-tree "$(git write-tree)" -p "$(git fetch -q origin gh-pages && git rev-parse FETCH_HEAD)" -m "Built site for GitHub Pages")
git push origin "$c:refs/heads/gh-pages"
