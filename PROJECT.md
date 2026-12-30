# Architecture and release procedure

This project is a buildless static PWA. The dist folder is the complete source and web root. No package installation, server-side code, hosted database, tracking, paid model or external script is needed. The standalone file is generated. Always edit dist first.

## Local development

Use Node 22 or later for the app checks and packaging. The optional helper check uses Python 3.9+. All scripts use built-in modules. From the extracted root run

```sh
node verify.cjs
node standalone.cjs
node portability.cjs
python3 -B check_phone.py
```

Open Puhutaan-v2.7.0.html in a browser to inspect the portable version. For local PWA development serve dist at localhost from a loopback-only static server. Use an HTTPS origin on the phone for recording and installation. Preserve the relative file paths, JavaScript MIME types, manifest and service-worker scope. Do not serve the archive root.

## Source map

| File in dist | Responsibility |
|---|---|
| index.html, style.css | Layout, inline illustration and responsive presentation |
| course.js | Core course content, session schedules, links, check-ins and guide |
| vocabulary.js | Ordered 16 × 64 Finnish and English pairs |
| drills.js | Grammar, colloquial speech, partner instructions and question banks |
| mocks.js | Original exam scripts, texts, questions, distractors, answer keys and speaking turns |
| expansion.js, workbook.js | 24 topic modules and aligned mini lessons, drills, vocabulary and partner prompts |
| extraDE.js, extraFG.js | Four additional independent papers |
| route.js | Display order, CEFR filters, lesson bank assembly, quick guide and first visit |
| dialogue.js | 40 original conversation rows, each with a separate delayed task |
| conversation.js | Exchanges, delayed scheduling, sound pairs, object practice, repair phrases and activity summaries |
| trainer.js | Mini lessons, practice engine, adaptive cards, baseline quiz and partner mode |
| progress.js | Recommendations, analytics, unit checkpoints and Finnish society lessons |
| audio.js | On-device speech and local microphone recording |
| exams.js | Timers, paper lifecycle, assessor forms and readiness criteria |
| app.js | Routing, state persistence, import, merge, backup and startup |
| sw.js, app.webmanifest, icons | Offline cache, installation and branding |

The application uses ordered classic scripts sharing a single lexical scope. Load app.js last. Event handlers are inline. A new host must permit them or the next developer must convert them to addEventListener. The application does not send study answers to a server. Quiz answers reside in the client and can be inspected. This is a self-study tool.

The array EXCHANGES is aligned with exchangeOrder in conversation.js. This is a fixed mapping to storage IDs. If you reorder the curriculum, keep the mapping stable and update the order check in verify.cjs. Extra practice events use Listen & reply, New situation, Sound length and Object endings. Follow-ups are derived from events by local calendar day. They stay due after a miss until the learner self-reports success on a later day. They never enter exam evidence. Only initial audio exposures count in the first listening summary. Unfinished drills restart. Saved local recordings are associated with their unit and activity and a new take can replace an older one.

## Persistence contract

- localStorage keys are puhutaanFI-v1 for the old edition, puhutaanFI-v2 for current state and puhutaanFI-v2-undo for the last local pre-import snapshot. Backups have format and state properties. See parseData, merge, restore and rollback in app.js.
- Fields include unit, h, done, fields, deck, mine, logs, path, checked, events, papers, archive and backed. Unit storage indexes start at zero. Display numbers come from route in route.js. Keep storage order stable when changing the learning sequence. The optional openedUnit field records deliberate navigation. Legacy ratings are ordered speaking, reading, writing, listening. The three path indexes mean speaking with reading, writing with listening and speaking with writing.
- Unit phrase IDs use unit_index, vocabulary uses w plus unit_index and personal cards use p plus index. Keep unit and vocabulary order. Append content or migrate explicitly. Exercises use mode, unit and local index. Keep existing keys stable.
- IndexedDB database puhutaanClips stores takes in clips. Progress JSON excludes audio. Imported exam text remains available without the original audio.
- Paper step order is reading, listening, writing, speaking. Each has a wall-clock deadline, including after reload. Store and preserve paper IDs and set indexes. Avoid mutating old test material in place. Apply new data under new IDs with schema changes and updated tests.

## Hosting and settings

See [DEPLOYMENT.md](DEPLOYMENT.md) for the public workflow. The handwritten source lives in dist/. The builder copies an explicit file list to _site/ and stamps the worker and page with a version, revision and content digest. Use _site/ for release previews. Serving dist/ directly uses a fixed local worker version that can mask edits.

settings.js owns the optional local plan and the update notification. Name, goal, target year and partner preference use puhutaan-plan-v1. They stay separate from the progress export. Weekly hours still use the existing course state. Scripts execute in order with app.js last. Keep caches scoped to the registration URL. The install step fills the new cache before activation. A waiting worker accepts a user request on Today, checks for other tabs and avoids interrupting active work.

The optional Mac helper serves the standalone file on a trusted home network. Run `python3 serve_phone.py` and open its temporary address in iPhone Safari. HTTP is unencrypted and anyone on that network with the link can see the course. Press Control+C to stop it. Use HTTPS for recording and installation.

## Placement and navigation

dist/placement.js reads first attempts and check-ins. Starter ratings of at least 1 each and a mean of 1.25 suggest Unit 05. A mean of 2 plus at least 3 independent correct answers in each four-item section suggests Unit 09. Below 2 correct in either complete section suggests Unit 01. Only a sole starter log without prior unit activity can move the learner automatically. The extended check searches nine blocks. It requires five of six skills, including reading and listening and at least 2/3 for both productive tasks. Recheck after 14 days or check-ins on three different units. Keep the routeDraft, Route check events, starterPlaced and openedUnit fields stable.

app.js resolves paths from the script URL. Keep the tab names aligned with scripts/build.cjs and scripts/smoke.cjs. Run node scripts/build.cjs and serve _site locally to exercise the Pages paths.

## Editing lesson prompts

Use the stable unit ID for spokenModel and followUp in course.js. Keep the model aligned with the speaking task and the follow-up message aligned with the new situation. Use a specific person and a clear reason to speak or write. The listening introductions in dialogue.js follow display order. Placement tasks that refer to a notice need the notice on the same screen. Keep learner responses, review keys and exam content separate from sample answers.

## Resource catalogue

dist/resources.js maps stable IDs to a clip, a reading page, guided tasks and one original two-choice question. The skill order is speaking, reading, writing and listening. Resource IDs 0–3 use that order, 4 is Yle, 5–8 are the official demos and 9 onward index extraLinks. Append new extras so prior events keep their meanings.

Resource opened, Resource result and Resource check events share the local progress key, export format and merge rules. Opening a page never completes a session. The skill suggestion uses recent check-ins, placement, reading and listening errors and the latest self-reported results for the browsed unit. Focus pairs break ties. Mixed Yle scores and quick checks stay separate from placement and exam readiness.

Use HTTPS links with no learner details or referrer. Review the actual activity before adding a URL. Check its title, content, free access and embedded media. For the official Finnish demo, compare each link with the OPH preparation page. A successful response alone cannot establish that an exercise still runs.
