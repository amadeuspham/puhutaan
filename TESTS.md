# Testing Puhutaan

## Course regression coverage

- Node 24 simulated all 320 session views across 40 units, including optional sessions. Verified 1,312 distinct Finnish vocabulary entries, 162 core phrases, all unit routes, 5–7 hour budgets, quizzes and card reviews.
- Seven papers were exercised programmatically, including 294 distinct comprehension question stems and 98 different passages separate from study texts. Tested every timed section, two-play limits, 21 writing tasks, 56 speaking tasks with 112 turns, human review criteria, retries, evidence limits and duplicate paper handling across devices. These are software tests with synthetic answers.
- Rebuilt and ran the portable HTML in a simulated browser environment. Covered backup import, conflicts, re-import, undo, invalid data, missing voices, denied microphone and 35 simulated offline cache entries in the Pages build.
- Verified that the visible step durations sum to the planned time in all 320 session views. Chrome preview also confirmed the first visit, step headings and partner buttons.
- Node ran all 40 listening scripts, hidden-text handover, first and second replies, day transitions, retry after a missed follow-up, text fallback, backup round trips and practice score separation. Simulated six sound decisions and 24 object prompts. Confirmed an assisted first attempt cannot become an unassisted first answer through a later retry.
- Chrome preview covered Today and Practice, the partner-only script, hiding it again, the transcript comparison, the sound length choices and the grammar input. These tests check presentation and logic. They do not measure Finnish speech quality.
- In-memory HTTP requests verified that the optional home helper returns the exact HTML on its temporary route. Unrelated paths, invalid hosts, external addresses and writes were rejected. No real home network was used.

Run the commands in PROJECT.md to reproduce the automated checks.

## Still needs real-device validation

- Actual iOS and macOS Safari, Home Screen and Dock installation, real-device offline updates and OS cache eviction have not been independently tested.
- Verify natural Finnish voice quality, microphone permission, interrupted recording, replay, download and deletion on each device. If a local Finnish voice is absent, use the partner scripts. The browser may require headphones or another device for prompts.
- Test switching to airplane mode after opening the installed copy online, then reload a built-in exercise. Hosting or browser policies can restrict caching. External clips need internet.
- Move a backup both ways and check a written response and a reviewed card. Do not rely on an unverified single copy.
- Finnish exercises and unofficial mock questions are original teaching material. They have not been certified by YKI examiners. Exact matching may reject valid wording. Have a Finnish speaker review alternatives. No automatic speech proficiency or essay grading is claimed.

## Text contrast

Run `node contrast.cjs` to check the colours of labels and smaller text. Keep pale text inside dark cards. Check the Today page with a dark theme on the surrounding page too. In Chrome, the Today banner measured 7.74 to 1, the three Start here labels 9.37 to 1 and Suggested next 8.32 to 1. Check the day labels above and below each bar against the white chart background.

## Reproduce the checks

Run `sh scripts/check.sh` from the project root with Node 22+ and Python 3.9+. The privacy check compares files with an approved inventory and checks selected text patterns. It cannot recognise every personal detail. Review changes before pushing.

For browser tests, install Playwright outside the repository. These commands use the same test version as CI.

```sh
TOOLS=$(mktemp -d)
npm install --prefix "$TOOLS" --no-audit --no-fund --ignore-scripts playwright@1.58.2
"$TOOLS/node_modules/.bin/playwright" install chromium webkit
NODE_PATH="$TOOLS/node_modules" node tests/browser.cjs --webkit
```

The test server listens on loopback under a project subdirectory. Chromium and WebKit run at 1280 and 390 CSS pixels. Both cover onboarding, reload, navigation and partner practice. Chromium also checks offline reload and a waiting update during a lesson and timed paper. WebKit on Linux is a useful check, but physical Safari tests still matter. Run these on a clean profile with test data.

To verify a deployed version manually, run `node scripts/smoke.cjs https://YOUR-USERNAME.github.io/puhutaan/ "$(git rev-parse HEAD)"` from the published commit.

## Saved profiles and tabs

The check script runs tests/placement.cjs with synthetic saves. It checks recovery, preserved work, nine destinations, resuming a check and returning to Today. The browser suite opens each tab under a project path, reloads it and returns to Today. It also checks Back and Forward. After deployment scripts/smoke.cjs verifies the build ID on all nine routes.

The placement tests exercise every skill menu choice, including the default and automatic suggestion. They import the generated JSON twice, reload the saved state and check the skill pair. Separate cases cover earlier menu values, unreadable files, invalid JSON and storage limits.

Resource checks cover the 40 units, all four skills, direct links, score bounds, suggested practice, preserving placement, reload and repeat import. The browser test browses Unit 05, records practice, tries a quick check and verifies the active unit is unchanged. External hosts are checked separately so a temporary outage cannot block an app update.
