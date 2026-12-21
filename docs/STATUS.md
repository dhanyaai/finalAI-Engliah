# HiKid web app — feature status

Last updated: 2026-12-21 (branch `complete-features`).

## Done

- **Accounts:** sign-up, sign-in, sign-out, and password reset with a recovery code (`/api/auth/recover`).
- **Parent area:** family settings, PIN, daily limits, and learner profiles.
- **Progress:** lesson completion, minutes, streak, and skill scores.
- **Lessons:** built-in story scenes and quick checks. Lessons with an approved video now play it.
  - Supports Mux HLS streams (via hls.js), direct MP4/WebM files, and YouTube or Vimeo embeds.
  - Only `https://` links are used.
- **Pip voice practice:** Hold to speak and Auto listen (Chrome or Edge), with typed chat as a fallback.
  - Fixed: a sentence was sent twice when Chrome gave a final result after an interim one.
  - Shows a notice on browsers without voice input.
- **Topic suggestions:** when a conversation is empty, or after two minutes of quiet, Pip offers topic buttons. Nothing is sent to the AI until the child picks one.
- **Word games:** Word Scramble and Sentence Builder run on the page. Each child's best score and number of plays are saved to their progress record (`POST /api/family/children/:childId/games/:gameId/score`).
- **Voice games (existing):** Animal Name Chain and Word Chain, played with Pip.

- **Courses and lesson order:** six levels (Pre-A1 to C1) with 198 lessons in unit order. Each learner must finish a lesson before the next one opens. The server enforces this too (`409 Finish the previous lesson first`).
- **Placement:** a six-question quiz at sign-up sets the starting level (0–1 correct: Pre-A1 … 6 correct: C1).
- **Written content:** Pre-A1 (18), A1 (24), A2 (30), B1 (36), B2 (42) and C1 (48) lessons. All are drafts waiting for educator review; the app's approval flow is not yet used for them.
- **Speaking practice:** each lesson has Listen and Say-it activities. Say-it scores the child's speech against the target (pass at 60%).
- **Parent progress:** the Parent view (behind the PIN) shows each learner's level, lessons done, minutes, streak, skill scores and game bests.

## Not in this round (decided)

- **Google sign-in:** needs a Google Cloud OAuth client ID and secret from the account owner.
- **Payments and subscriptions:** no provider chosen yet.

## Open

- **Listening questions:** lessons have speaking activities only; no listening questions yet.
- **Age-specific content:** every lesson is shown to every age band.
- **Game scores on screen:** scores are saved, but the learner cannot see their best score in the game.
- **Lesson content review:** all written lessons are drafts; an educator must approve them.
- **Deploy check:** confirm the Droplet runs `complete-features`, `OPENAI_API_KEY` is set, and HTTPS works on `thekidsgenius.com`.

- **Games in a database test:** the score route has not been run against a live Postgres database. Test it after deploying.
- **Browser coverage:** voice input works only in Chrome and Edge. Firefox and Safari can use typed chat.
- **Plan documents:** the checkboxes in `docs/plans/` were never ticked. Treat the list above as the current status.
