# Working on Puhutaan

Read README.md, PROJECT.md and TESTS.md before coding. Review CURRICULUM.md for lesson changes and DEPLOYMENT.md for releases.

- Treat every tracked file and GitHub log as public. Use fictional examples. Keep learner profiles, private prompts, credentials, progress and recordings outside the checkout. Never put personal handoffs in releases.
- Edit dist/ first. Keep the app free, buildless at runtime, friendly on iPhone and Mac, and usable without a login. Preserve relative paths for project URLs.
- Keep existing storage IDs, backup formats and paper IDs stable. Preserve unseen exams. Use synthetic data for tests and avoid revealing mock answers in explanations.
- Give short, natural instructions. Name the button to tap and make it clear when to pass the phone. Keep good contrast on light and dark cards.
- Run sh scripts/check.sh, commit the regenerated portable HTML with source changes and run the browser checks in TESTS.md when possible. Report any checks you could not run.
- For new files, review scripts/privacy.cjs. For web assets also review scripts/build.cjs, dist/sw.js, standalone.cjs and portability.cjs. Keep app.js last.
- Publishing scripts create public resources. Run them only when the owner requests publication. Do not select a licence on the owner's behalf.
