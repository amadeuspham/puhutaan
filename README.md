# Puhutaan · Finnish for everyday life and YKI

Practise Finnish in 40 units from A1 to B1. Listen to everyday speech, work on both sides of a conversation, review phrases and try seven unofficial timed practice papers.

**Start learning** with [the first session](START-HERE.md). To publish your own copy, follow [the GitHub Pages guide](DEPLOYMENT.md). No account, payment or API key is required to study.

## Run on your Mac

Open `Puhutaan-v2.7.0.html` in a browser to use the standalone app. For the installable version, use Node.js 22+ and Python 3.9+ from the project root.

```sh
sh scripts/check.sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory _site
```

Open [the local app](http://127.0.0.1:8000/). Stop the server with Control+C. The app uses local scripts and browser storage. The checks above use only built-in libraries.

## Develop

1. Edit `dist/`. This is the source. The root HTML and `_site/` are generated.
2. Run `sh scripts/check.sh` after edits. It checks files, lessons, contrast, backups, the offline cache and the phone helper. It rebuilds both editions.
3. Refresh the local app. If you see an update, return to **Today → Update now**. For immediate edits during development, use a fresh browser profile with service workers bypassed.
4. Review the diff, including the regenerated HTML, then commit both. Push to a branch for review or to `main` to publish.

GitHub Actions runs browser checks before deployment. See [TESTS.md](TESTS.md) to reproduce them. For the code map and storage rules, read [PROJECT.md](PROJECT.md). Coding assistants should read [AGENTS.md](AGENTS.md).

## Privacy and learning material

The repository, examples, exam questions and answer keys are public. Keep personal notes, recordings and progress exports outside this folder. The app stores study data locally and provides [manual backups](BACKUP.md). A hosting provider can log requests. Other pages you host on the same origin can share browser storage. Use a trusted origin and fictional details in exercises.

See [the syllabus](CURRICULUM.md) and [sources](SOURCES.md). This independent learning tool cannot certify a YKI grade. Check official guidance before booking a test.

## Where to start

Open **Progress → Check my level** after your starter tasks to see which unit to try next. See [How to study](CURRICULUM.md) for the details. Each tab has its own bookmark on GitHub Pages. The portable edition uses links like `#today`.

The source is available under the [MIT licence](LICENSE).

## Find a free exercise

Open **Resources** or follow the link in your lesson. You can browse another unit without switching lessons. Use **Save my result** when you return from a site. Quick checks save automatically and work offline. Go to **Progress → Resource practice** to review them. The external sites need internet and open in a new tab.
