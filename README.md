# Spot the Hallucination

A short interactive review exercise. Learners compare five AI-generated drafts with their source documents and decide what to flag, what is missing and what to approve. Plain HTML, CSS and JavaScript: no build step, no backend, no tracking, no outside services.

## Files

| File | What it holds | Edit it when |
| --- | --- | --- |
| `index.html` | The page structure and fixed wording (intro, buttons, headings) | Changing intro copy or button labels |
| `scenarios.js` | All five reviews (easiest to hardest), answer keys, feedback and the FACTS checklist | Changing, reordering or adding reviews |
| `script.js` | Behavior: marking, scoring, feedback, results, retry | Rarely |
| `styles.css` | The Blue Pencil look and both layouts | Changing colors, type or spacing |
| `assets/fonts/` | Newsreader and Public Sans, shipped locally (SIL Open Font License) | Never, unless you change fonts |
| `assets/img/ready-to-publish.webp` | Intro illustration by JD (desktop and tablet only; decorative) | Replacing the illustration |
| `CHANGELOG.md` | Version history | As the project changes |

## Editing a review

Open `scenarios.js`. The comment at the top explains every field. The short version:

1. Split the source and the draft into pieces where a learner should be able to tap. Each piece gets an id (`s1`, `s2`… for the source, `d1`, `d2`… for the draft).
2. Set the answer in `key`: draft ids to flag in `flags`, source ids the draft left out in `missing`. Leave both empty when the draft should be approved.
3. Write the feedback (`wording`, `impact`, `repair`) and a note in `notes` for every accurate piece a learner might wrongly mark.
4. Open `index.html` and play the review both ways: the right answer and a wrong one.

Adding a review means adding one more `{ … }` block to the list. Progress, scoring and results adjust on their own. If the count changes, update "Five drafts. Five decisions." and "Review 1 of 5" in `index.html`.

How learners mark text: every draft phrase and source sentence is a native checkbox inside the text. Selecting a draft phrase flags it as unsupported; selecting a source sentence identifies it as missing from the draft. Approve as written works only with no marks; Submit marks works only with at least one.

Feedback fields: `wording` points to the exact words or the missing condition, `impact` says what someone could do differently because of it, `repair` gives the fix, and `reveal` is an optional bold line (used for the omission). For the accurate draft, `wordingHeading` switches the first heading to "What the paraphrase preserved."

Scoring rule: a review counts as correct only when the learner's marks match the key exactly. Flagging an accurate phrase alongside the right one counts as a miss, and the feedback credits the catch.

## Previewing on your computer

Double-clicking `index.html` works in most browsers. If fonts look wrong, run a tiny local server from this folder instead: `python3 -m http.server`, then open http://localhost:8000.

## Hosting

Served by GitHub Pages from the `main` branch: https://petersheimhq.github.io/spot-the-hallucination/. Any static host works because the folder is self-contained.

## Embedding in Wix

1. In the Wix editor: Add › Embed code › Embed a site, and paste the hosted address.
2. Desktop: size the embed box to 16:9, for example 980 × 552. The exercise scales to fill it like a Storyline slide.
3. Mobile: in the mobile editor, make the box tall (about 900 px or more). Below 900 px wide, the exercise switches to a stacked, scrolling layout like Rise.

Avoid pasting the code into Wix's "Custom code" or an HTML iframe element as raw HTML: the files need to load from a real address.

## Accessibility notes

Keyboard: Tab moves through every phrase, sentence and button in reading order; Space selects or unselects text; Enter or Space presses buttons. "About this activity" returns to the intro from any screen, and Resume picks up where you left off. Focus moves to the verdict after submitting, to the task after continuing and to the score on the results screen. Correct and incorrect are shown with symbols and words, never color alone. Animations are off when the device asks for reduced motion.

All companies, people and figures are fictional. Fonts: Newsreader and Public Sans, SIL Open Font License (see `assets/fonts/`). Illustration © JD Petersheim.
