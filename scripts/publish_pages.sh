#!/bin/sh
# Refresh the gh-pages branch (what GitHub Pages serves) from the built site.
set -e
cd "$(dirname "$0")/.."
d=$(mktemp -d); cp -r site/index.html site/voice site/three.min.js site/three.LICENSE site/stage3d.js "$d/"; touch "$d/.nojekyll"
export GIT_INDEX_FILE="$d/.idx"
git --work-tree="$d" add -f index.html voice three.min.js three.LICENSE stage3d.js .nojekyll
c=$(git commit-tree "$(git write-tree)" -p "$(git fetch -q origin gh-pages && git rev-parse FETCH_HEAD)" -m "Built site for GitHub Pages")
git push origin "$c:refs/heads/gh-pages"
