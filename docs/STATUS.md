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

## Not in this round (decided)

- **Google sign-in:** needs a Google Cloud OAuth client ID and secret from the account owner.
- **Payments and subscriptions:** no provider chosen yet.

## Open

- **Games in a database test:** the score route has not been run against a live Postgres database. Test it after deploying.
- **Browser coverage:** voice input works only in Chrome and Edge. Firefox and Safari can use typed chat.
- **Plan documents:** the checkboxes in `docs/plans/` were never ticked. Treat the list above as the current status.
