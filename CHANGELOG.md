# Changelog

## 0.3.2 — 2026-12-26
From JD's walkthrough of the website preview.
- New "Full screen" button on the intro, the reviews and the results (computers). Where the page that holds the activity doesn't allow full screen, the intro button opens the activity in its own tab instead.
- Fixed the small jump between screens. The footer never changed size: moving the keyboard focus to each new heading made the page around the activity scroll by up to 24 px. Focus now moves without scrolling. On phones the verdict still scrolls into view inside the activity.

## 0.3.1 — 2026-12-21
- Reviews run easiest to hardest instead of FACTS order (JD): Data-literacy course (A), Finance system outage (S), Benefits enrollment (F), Supplier agreement (T), Course reimbursement (C). The accurate draft is second again; the letters tie each review to the FACTS checklist, which stays in F-A-C-T-S order.

## 0.3.0 — 2026-12-21
JD's final content changes.
- New review 1, Benefits enrollment (F, Facts): the draft changes the enrollment closing date from November 13 to November 23. Type "Changed detail."
- Reviews now follow FACTS order: Benefits enrollment (F), Data-literacy course (A), Course reimbursement (C), Supplier agreement (T), Finance system outage (S). The accurate draft is now last.
- Every source has one more realistic sentence that the draft leaves out harmlessly (a courtesy line or background). Marking it explains "Not every omission is a problem" and doesn't score.
- Intro reads "Five drafts. Five decisions." Source text on desktop is 20 (draft stays 22) so five-sentence sources fit without scrolling.

## 0.2.5 — 2026-12-21
- Intro, desktop: the illustration moved into the left column beside the headline, like JD's earlier version. The headline breaks as "AI wrote it. / You’re accountable / for it." The left column is a little wider.
- "Three possible decisions" is now a serif heading (26 desktop, 22 px on phones) instead of small gray label text.

## 0.2.4 — 2026-12-21
Hero and reading size (steps 3 and 4 of the style pass JD approved).
- Intro: the headline is now "AI wrote it. You’re accountable for it." with "accountable" in blue italic. "Spot the Hallucination" is the page heading in the header bar, so the title no longer appears twice.
- Intro, desktop and tablet only: JD’s fountain-pen illustration sits above "Three possible decisions" (assets/img/ready-to-publish.webp, 57 KB, decorative, empty alt). Hidden on phones so Start stays near the top.
- Each review has a short topic title above its brief: Data-literacy course, Finance system outage, Supplier agreement, Course reimbursement. Titles never name the error type.
- Source and draft text about 13% larger on desktop (19.5 → 22) and about 17% larger on phones (17–18 → 20–21 px). Desktop stays within 23 so all four reviews fit their panels without scrolling.

## 0.2.3 — 2026-12-21
Two style ideas JD liked from an earlier version.
- Results checklist is now "Check the FACTS before you approve": Facts, Additions, Conditions, Tone, Stet, each with a large blue italic letter. Same five checks as before, reworded slightly. Each review in the results list shows the letter it practiced (A, S, T, C).
- A small blue pencil icon (drawn in code, no image file) sits beside "Spot the Hallucination" in the header on every screen.
- Phones: header spacing tightened so it stays on one line; the results header reads "Complete".

## 0.2.2 — 2026-12-20
JD's second round of mobile comments.
- Every screen now has the same header bar (title on the left). On phones it stays at the top while you scroll, and moving between screens fades the content in under it instead of jumping. Off with reduced motion.
- Intro banner toned down: light blue tint with dark blue text and a blue rule, instead of solid bright blue.
- Clear marks is now a bordered button. On phones both bottom bars use the same two-row layout, so the bar stays the same height before and after you submit.
- Phones: on the first review, a small "Scroll for more ↓" hint sits above the bottom bar. The arrow nudges four times (about 6 seconds), then rests; it disappears on the first scroll and is not shown again. With reduced motion it doesn't move.
- Phones: the header shows "About" and "Review N of 4" on one line (the progress ticks show on larger screens only; the button's full name stays "About this activity" for screen readers).
- Results: removed Copy checklist. The closing question is now introduced with "Before you pass along the next AI summary, ask:" instead of "Take this back to work". Header reads "All 4 reviewed".
- Review 2 brief: "Operations team’s channel" (lowercase team).

## 0.2.1 — 2026-12-20
JD's mobile review comments.
- Fixed: on phones the review screen's action bar grew to about half the screen. It is now a compact bar that stays at the bottom, like the feedback screen's.
- Review again now resets everything and returns to the intro instead of jumping to review 1.
- Intro: the opening line is a blue banner with white text; the three decisions are numbered 1–3 with their explanations indented under each example.
- Removed "4 reviews · about 3 minutes · nothing to sign up for" from the intro.

## 0.2.0 — 2026-12-20
Accessibility and clarity polish. Same four reviews, answer keys, scoring and retry.
- New: "About this activity" button on review and results screens returns to the intro; Start becomes "Resume review N of 4".
- Workspace instruction: "Compare the draft with its source. Flag an unsupported claim, identify missing information, or approve the draft as written."
- Approve button now reads "Approve as written"; "stet" stays only as an explained aside on the intro.
- Identifying missing information no longer needs a separate mode: source sentences are always selectable, with a short hint above them.
- Selectable text rebuilt as native checkboxes (was custom buttons): keyboard, touch and screen readers work natively.
- Unavailable buttons stay focusable and explain why (aria-disabled plus a text description) instead of disappearing from Tab order.
- Feedback rewritten: exact wording or missing condition, what someone could do differently, concise repair. Accurate draft says what the paraphrase preserved. Omission reveal: "Every sentence can be true. The message can still be misleading." Generic praise removed.
- Results end with "What might someone do differently if they read only the summary?" (also included in Copy checklist).
- Review 2 brief now says "Operations Team’s channel" (JD's comment).
- Accessibility fixes: one heading structure per screen, task before documents in reading order, text labels for selection, correctness and evidence, single announcement after submit, sticky action bar only on taller screens so it never hides focus, layouts checked at 320 px and at 200% and 400% zoom.

## 0.1.0 — 2026-12-20
First working version (MVP).
- Intro, four reviews with feedback, and results with a copyable five-point checklist.
- Three marks on every review: flag a draft phrase, mark missing context from the source, approve as written.
- Exact-match scoring, one score per review, locked after submitting. Review again resets everything.
- 16:9 scaling stage on desktop and tablet; stacked layout on phones and portrait screens.
- Fonts shipped locally; no outside requests.
