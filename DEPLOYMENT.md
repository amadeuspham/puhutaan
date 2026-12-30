# Publish on GitHub Pages

Use **only the public ZIP**. Extract it into an empty folder outside other repositories. Keep private notes and earlier project history elsewhere. Every committed file, including its history, will be public. The site needs no visitor sign-in.

## Fast setup on a personal Mac

You need Git, Node.js 22+, Python 3.9+ and GitHub CLI. If you use Homebrew, install missing tools with `brew install git node python gh`. Run the following in Terminal. If you extracted the ZIP in Finder, open Terminal in the folder containing README.md and start at the login step.

```sh
mkdir -p ~/Developer
unzip ~/Downloads/Puhutaan-Public-v2.7.0.zip -d ~/Developer
cd ~/Developer/Puhutaan
gh auth login --hostname github.com --git-protocol https --web
gh auth status
sh scripts/publish.sh
```

Confirm that the account shown is your personal GitHub account. The script runs local checks, starts a new Git history on `main`, uses the GitHub username and no-reply address for this repository and lists the staged files. To publish, type the exact owner and repository it shows. Press Return to stop before publishing.

The script creates a new public repository named **puhutaan**, enables Pages with GitHub Actions and pushes the initial commit. It never force-pushes or replaces an existing repository. If the name is taken, use the manual instructions below with a new name. After a partial setup, keep the local Git history and resume at the missing step.

## Manual setup or a different repository name

1. On GitHub, create an empty public repository under your personal account. Leave README, licence and .gitignore unchecked.
2. In a fresh extraction, run the commands below. If a local repository already exists from the script, skip initialization. Review your Git author email and staged files before committing. Skip the commit if it already exists.

```sh
sh scripts/check.sh
git init -b main
git add .
git status --short
git commit -m "Initial public Puhutaan release"
```

3. In the repository on GitHub choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. If the setting needs a first commit, push first and then select the source.
4. Copy the HTTPS address from the repository. Replace the example address below with yours. Check `git remote -v` and skip adding origin if it is already correct.

```sh
git remote add origin https://github.com/YOUR-USERNAME/puhutaan.git
git push -u origin main
```

5. Open **Actions → Test, publish and release**. If Pages was enabled after the first run, choose **Run workflow**, select **main** and run it again. The deployment job provides the live link, usually `https://YOUR-USERNAME.github.io/puhutaan/`. Open that link on the Mac and iPhone. No custom domain or stored personal access token is required.

## What happens on each push

- Pull requests to main run the checks with read-only repository access. They cannot publish through this workflow.
- Pushes to main and manual runs on main test the course, regenerate the HTML, check it matches Git, then exercise the app at phone and desktop widths. Only the tested `_site/` directory is uploaded. GitHub provides temporary Pages and identity permissions to the deploy job.
- The deployment check requests the public page, its build ID, worker, app and manifest. A failed pre-deployment check leaves the previous site in place. A failed check after publication flags the release for review. It does not roll back automatically.
- Each deployment has its own cache ID. Users can update from Today when a study activity is over. Close extra tabs if prompted. Fully closing and reopening the app can also activate a waiting update.

## Release a download

For the included version, first push the tested commit to main, then run

```sh
git tag v2.7.0
git push origin v2.7.0
```

A matching tag triggers checks and publishes a GitHub Release with a standalone HTML file, the public project ZIP and SHA-256 checksums. A tag alone does not change the live site. Keep personal handoffs separate from GitHub Releases. For future releases update VERSION, search for the previous version string in source, helper, tests and docs, regenerate the HTML and remove the superseded generated file. Use a new tag each time.

## Troubleshooting

- If the checks report a changed HTML file, run `sh scripts/check.sh` locally and commit the regenerated file.
- If Actions cannot publish, check Pages source, allowed Actions, and that the github-pages environment allows main. Check GitHub CLI authentication if a workflow file push is rejected.
- If a deployed change breaks the site, use `git revert BAD_COMMIT_SHA` on main and push. The usual checks run on the revert. Avoid clearing site data without first exporting progress.
- To keep deployment free, use a public repository and standard GitHub-hosted runners. The workflow needs no paid external service.

[GitHub Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [GitHub CLI](https://cli.github.com/)

## Tab links

The build writes nine static directories under _site. For a project named puhutaan, use /puhutaan/today/ or /puhutaan/learn/ and keep the trailing slash. The other paths end in practice/, review/, exams/, progress/, resources/, civics/ and data/. Each opens the tab directly on refresh. The service worker caches them under the same project scope. Keep the same host and browser profile for existing progress.
