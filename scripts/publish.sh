#!/bin/sh
# One-time bootstrap for the freshly extracted public package on a personal Mac.
set -eu
cd "$(dirname "$0")/.."
export GH_HOST=github.com
if git rev-parse --git-dir >/dev/null 2>&1 || [ -e .git ]; then
 echo "Use a fresh extraction outside any existing Git repository. See DEPLOYMENT.md."
 exit 1
fi
for tool in git gh node python3; do
 command -v "$tool" >/dev/null || { echo "Install $tool first. See DEPLOYMENT.md."; exit 1; }
done
owner=$(gh api user --jq '.login')
id=$(gh api user --jq '.id')
repo="$owner/puhutaan"
sh scripts/check.sh
git init -b main
git config --local user.name "$owner"
git config --local user.email "$id+${owner}@users.noreply.github.com"
git add -- .
git ls-files --error-unmatch .github/workflows/pages.yml .gitignore >/dev/null
GITHUB_ACTIONS=true node scripts/privacy.cjs
git status --short
echo "Review the files above. This creates a PUBLIC repository and website for $repo."
printf 'Type the full owner/repository shown above to publish, or press Return to stop. '
read -r answer
if [ "$answer" != "$repo" ]; then
 echo "Stopped before committing or publishing. The local Git repository is ready."
 exit 0
fi
git commit -m "Initial public Puhutaan release"
gh repo create "$repo" --public --description "Finnish practice for everyday life and YKI"
git remote add origin "https://github.com/$repo.git"
pages(){
 gh api --method POST "repos/$repo/pages" -f build_type=workflow --silent
}
# Some accounts require a default branch before Pages can be enabled.
ready=0
if pages; then ready=1; fi
git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push -u origin main
if [ "$ready" = 0 ]; then
 if ! pages; then
  echo "Source pushed. Choose GitHub Actions in Settings > Pages, then run the workflow on main."
 fi
fi
echo "Check https://github.com/$repo/actions for the result and live link."
