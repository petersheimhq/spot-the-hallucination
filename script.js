/*
  Spot the Hallucination — interaction logic
  ------------------------------------------
  Reads its content from scenarios.js (window.SCENARIOS, window.CHECKLIST).
  You shouldn't need to edit this file to change wording or add reviews.

  Flow: intro → review (select text, then submit; or approve) → feedback
  → next review … → results → Review again (back to the intro, reset). "About this activity" returns
  to the intro at any point; Resume picks up exactly where you left off.

  Selecting text: every draft phrase and source sentence is a native
  checkbox inside an inline label. Checked draft phrase = flagged as
  unsupported. Checked source sentence = identified as missing from the
  draft. Keyboard (Tab, Space), touch and screen readers work natively.

  Scoring rule: a review is correct only when the learner's marks match
  the answer key exactly (same flags, same missing sentences, or no marks
  and Approve). Each review is scored once and then locked.
*/
(function () {
  "use strict";

  var SCENARIOS = window.SCENARIOS || [];
  var CHECKLIST = window.CHECKLIST || [];
  var $ = function (id) { return document.getElementById(id); };

  var state;
  function freshState() {
    return { index: 0, flags: new Set(), missing: new Set(), locked: false, results: [], started: false, finished: false, screen: "intro" };
  }

  /* ---------- Small helpers ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  // A feedback label. The symbol is decoration; the words carry the meaning.
  function tag(kind, symbol, words) {
    var t = el("span", "tag " + kind);
    if (symbol) {
      var g = el("span", null, symbol + " ");
      g.setAttribute("aria-hidden", "true");
      t.appendChild(g);
    }
    t.appendChild(document.createTextNode(words));
    return t;
  }
  function sameSet(set, list) {
    if (set.size !== list.length) return false;
    return list.every(function (id) { return set.has(id); });
  }
  function show(id) {
    ["intro", "review", "results"].forEach(function (s) { $(s).hidden = s !== id; });
    if (id !== "intro") state.screen = id;
    window.scrollTo(0, 0);
  }
  // Focus without scrolling. A plain focus() inside an embed also scrolls the
  // website around it, which made the whole page jump on every new screen.
  function focusEl(node) {
    if (!node) return;
    node.focus({ preventScroll: true });
    // Phones scroll inside the activity, so bring the verdict into view there.
    if (node.id === "verdict") {
      var bar = document.querySelector("#review .bar").offsetHeight;
      var y = node.getBoundingClientRect().top + window.scrollY - bar - 16;
      window.scrollTo(0, Math.max(0, y));
    }
  }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }
  function setDisabled(btn, off) { btn.setAttribute("aria-disabled", String(!!off)); }
  function isDisabled(btn) { return btn.getAttribute("aria-disabled") === "true"; }

  // A selectable piece of text: a native checkbox in an inline label.
  function selectable(text, checked, onChange) {
    var label = el("label", "piece");
    var box = el("input", "pick");
    box.type = "checkbox";
    box.checked = checked;
    box.addEventListener("change", function () { onChange(box.checked); });
    label.appendChild(box);
    label.appendChild(el("span", "pt", text));
    return label;
  }

  /* ---------- Intro ---------- */
  function openIntro() {
    var resume = state.started && !state.finished;
    $("start").textContent = resume ? "Resume review " + (state.index + 1) + " of " + SCENARIOS.length : (state.finished ? "Start again" : "Start reviewing");
    show("intro");
    focusEl($("intro-title"));
  }
  function startOrResume() {
    if (state.started && !state.finished) {
      show("review");
      focusEl(state.locked ? $("verdict") : $("review-title"));
      return;
    }
    state = freshState();
    state.started = true;
    startReview(0);
  }

  /* ---------- Review screen ---------- */
  function startReview(i) {
    state.index = i;
    state.flags = new Set();
    state.missing = new Set();
    state.locked = false;

    var sc = SCENARIOS[i];
    $("review").classList.remove("is-feedback");
    $("progress-label").textContent = "Review " + (i + 1) + " of " + SCENARIOS.length;
    renderTicks();
    $("source-title").textContent = sc.sourceTitle;
    $("draft-channel").textContent = "for " + sc.channel;
    var rt = $("review-title");
    rt.textContent = "";
    if (sc.title) rt.appendChild(el("span", "task-title", sc.title));
    rt.appendChild(el("span", "task-brief-text", sc.brief));
    $("margin-review").hidden = false;
    $("margin-feedback").hidden = true;
    $("actions-review").hidden = false;
    $("actions-feedback").hidden = true;
    $("source-hint").hidden = false;
    $("draft-hint").hidden = false;
    $("status").textContent = "";

    renderDocs();
    updateControls();
    show("review");
    focusEl($("review-title"));
    maybeShowCue();
  }

  function renderTicks() {
    var box = $("ticks");
    box.textContent = "";
    SCENARIOS.forEach(function (_, i) {
      box.appendChild(el("i", i < state.index ? "done" : i === state.index ? "now" : ""));
    });
  }

  function renderDocs() {
    var sc = SCENARIOS[state.index];
    var src = $("source-text"), dft = $("draft-text");
    src.textContent = "";
    dft.textContent = "";
    sc.source.forEach(function (s, n) {
      if (n) src.appendChild(document.createTextNode(" "));
      src.appendChild(selectable(s.text, state.missing.has(s.id), function (on) { mark(state.missing, s.id, on); }));
    });
    sc.draft.forEach(function (d, n) {
      if (n) dft.appendChild(document.createTextNode(" "));
      dft.appendChild(selectable(d.text, state.flags.has(d.id), function (on) { mark(state.flags, d.id, on); }));
    });
  }

  function mark(set, id, on) {
    if (state.locked) return;
    if (on) set.add(id); else set.delete(id);
    updateControls();
  }

  function updateControls() {
    var marks = state.flags.size + state.missing.size;
    setDisabled($("submit"), state.locked || marks === 0);
    setDisabled($("approve"), state.locked || marks > 0);
    setDisabled($("clear"), state.locked || marks === 0);
    var t;
    if (!marks) t = "No marks yet. Approve the draft as written, or select text to mark it.";
    else {
      var parts = [];
      if (state.flags.size) parts.push(plural(state.flags.size, "phrase flagged as unsupported", "phrases flagged as unsupported"));
      if (state.missing.size) parts.push(plural(state.missing.size, "source sentence marked as missing", "source sentences marked as missing"));
      t = parts.join(", ") + ". Submit your marks, or clear them to approve instead.";
    }
    $("tally").textContent = t;
  }

  function clearMarks() {
    if (state.locked || isDisabled($("clear"))) return;
    state.flags.clear();
    state.missing.clear();
    renderDocs();
    updateControls();
    $("status").textContent = "All marks cleared.";
  }

  /* ---------- Submitting and feedback ---------- */
  function submit(approved) {
    if (state.locked) return;               // no double scoring
    var marks = state.flags.size + state.missing.size;
    if (approved && marks) return;          // approve only with no marks
    if (!approved && !marks) return;        // nothing to submit
    state.locked = true;

    var sc = SCENARIOS[state.index];
    var correct = sameSet(state.flags, sc.key.flags) && sameSet(state.missing, sc.key.missing);
    if (state.results[state.index] == null) state.results[state.index] = correct;
    renderFeedback(sc, correct);
  }

  function renderFeedback(sc, correct) {
    var key = sc.key, fix = sc.fix || {};
    var replace = fix.replace || {}, insertAfter = fix.insertAfter || {};
    $("review").classList.add("is-feedback");
    $("status").textContent = "";

    // Draft: the learner's marks judged, and the repair shown in place
    var dft = $("draft-text");
    dft.textContent = "";
    sc.draft.forEach(function (d, n) {
      if (n) dft.appendChild(document.createTextNode(" "));
      var isTarget = key.flags.indexOf(d.id) > -1, marked = state.flags.has(d.id);
      dft.appendChild(el("span", "piece" + (marked ? " flagged" : isTarget ? " target-miss" : ""), d.text));
      if (isTarget && marked) dft.appendChild(tag("ok", "✓", "You flagged this: unsupported"));
      else if (isTarget) dft.appendChild(tag("miss", "", "Missed: unsupported"));
      else if (marked) dft.appendChild(tag("over", "✕", "Your flag: this is accurate"));
      if (replace[d.id]) {
        dft.appendChild(document.createTextNode(" "));
        dft.appendChild(el("span", "sr", "Repair: "));
        dft.appendChild(el("ins", "fix", replace[d.id]));
      }
      if (insertAfter[d.id]) {
        dft.appendChild(document.createTextNode(" "));
        var c = el("span", "ins-caret", "‸");
        c.setAttribute("aria-hidden", "true");
        dft.appendChild(c);
        dft.appendChild(el("span", "sr", "Missing, add: "));
        dft.appendChild(el("ins", "fix", insertAfter[d.id]));
      }
    });

    // Source: evidence and missing-information results
    var src = $("source-text");
    src.textContent = "";
    sc.source.forEach(function (s, n) {
      if (n) src.appendChild(document.createTextNode(" "));
      var isTarget = key.missing.indexOf(s.id) > -1, marked = state.missing.has(s.id);
      var isEvidence = (sc.evidence || []).indexOf(s.id) > -1;
      src.appendChild(el("span", "piece" + (marked ? " marked" : (isTarget || isEvidence) ? " evidence" : ""), s.text));
      if (isTarget && marked) src.appendChild(tag("ok", "✓", "You marked this: missing from the draft"));
      else if (isTarget) src.appendChild(tag("miss", "", "Missed: left out of the draft"));
      else if (marked) src.appendChild(tag("over", "✕", "Your mark: the draft covers this"));
      if (isEvidence) src.appendChild(tag("ev", "", "Evidence: what the source says"));
    });
    $("source-hint").hidden = true;
    $("draft-hint").hidden = true;

    // Margin: verdict, notes on the learner's own marks, then the explanation
    var v = $("verdict");
    v.textContent = "";
    var g = el("span", "glyph", correct ? "✓" : "✕");
    g.setAttribute("aria-hidden", "true");
    v.appendChild(g);
    v.appendChild(document.createTextNode(correct ? "Correct" : "Not quite"));
    $("type-label").textContent = sc.type;
    $("reveal").hidden = !sc.reveal;
    $("reveal").textContent = sc.reveal || "";

    var notesBox = $("your-marks");
    notesBox.textContent = "";
    if (!correct) {
      var notes = [];
      var expectApprove = !key.flags.length && !key.missing.length;
      var hits = key.flags.filter(function (id) { return state.flags.has(id); }).length +
                 key.missing.filter(function (id) { return state.missing.has(id); }).length;
      var targets = key.flags.length + key.missing.length;
      var extras = [];
      state.flags.forEach(function (id) { if (key.flags.indexOf(id) < 0) extras.push(id); });
      state.missing.forEach(function (id) { if (key.missing.indexOf(id) < 0) extras.push(id); });
      if (!expectApprove && hits === targets && extras.length) notes.push("You found the problem. The extra mark cost the point.");
      else notes.push(sc.missedNote);
      extras.forEach(function (id) {
        var fallback = id.charAt(0) === "s" ? "That sentence is covered in the draft." : "This phrase matches the source.";
        notes.push((sc.notes && sc.notes[id]) || fallback);
      });
      notes.forEach(function (t) { notesBox.appendChild(el("p", null, t)); });
    }
    notesBox.hidden = correct;

    $("wording-h").textContent = sc.wordingHeading || "The wording";
    $("wording").textContent = sc.wording;
    $("impact").textContent = sc.impact;
    $("repair-wrap").hidden = !sc.repair;
    $("repair").textContent = sc.repair || "";

    $("margin-review").hidden = true;
    $("margin-feedback").hidden = false;
    $("actions-review").hidden = true;
    $("actions-feedback").hidden = false;
    var last = state.index === SCENARIOS.length - 1;
    $("next").textContent = last ? "See results" : "Next review";
    var done = state.results.filter(function (r) { return r != null; }).length;
    $("score-line").textContent = "Decision " + done + " of " + SCENARIOS.length + " recorded.";
    document.querySelector(".margin").scrollTop = 0;
    // One announcement: focus lands on the verdict heading; the explanation
    // follows it in reading order. No live region repeats it.
    focusEl(v);
  }

  function next() {
    if (!state.locked) return;
    if (state.index < SCENARIOS.length - 1) startReview(state.index + 1);
    else renderResults();
  }

  /* ---------- Results ---------- */
  function renderResults() {
    state.finished = true;
    var score = state.results.filter(Boolean).length;
    $("results-title").textContent = score + " of " + SCENARIOS.length + " decisions held up.";
    var list = $("breakdown");
    list.textContent = "";
    SCENARIOS.forEach(function (sc, i) {
      var ok = state.results[i] === true;
      var li = el("li");
      var call = el("span", "call" + (ok ? " ok" : ""));
      var g = el("span", null, (ok ? "✓" : "✕") + " ");
      g.setAttribute("aria-hidden", "true");
      call.appendChild(g);
      call.appendChild(document.createTextNode(ok ? "Correct" : "Missed"));
      li.appendChild(call);
      var body = el("div");
      if (sc.fact) {
        var fl = el("span", "fact-letter", sc.fact);
        fl.setAttribute("aria-hidden", "true");   // visual link to the FACTS list
        body.appendChild(fl);
      }
      body.appendChild(el("span", "name", sc.type + ". "));
      body.appendChild(document.createTextNode(sc.risk));
      if (!ok) body.appendChild(el("p", "takeaway", sc.takeaway));
      li.appendChild(body);
      list.appendChild(li);
    });
    var cl = $("checklist");
    cl.textContent = "";
    CHECKLIST.forEach(function (c) {
      var li = el("li");
      var letter = el("span", "fl", c.letter);
      letter.setAttribute("aria-hidden", "true");   // the word below says it
      li.appendChild(letter);
      var txt = el("span", "ft");
      txt.appendChild(el("strong", null, c.word + ". "));
      txt.appendChild(document.createTextNode(c.text));
      li.appendChild(txt);
      cl.appendChild(li);
    });
    show("results");
    focusEl($("results-title"));
  }

  // Review again: reset everything and return to the intro.
  function retry() {
    state = freshState();
    openIntro();
  }

  /* ---------- Scroll hint (phones only) ----------
     Shown on the first review when the page runs past the screen. It
     nudges a few times, then rests until the first scroll and is not
     shown again. Reduced motion: no movement, the words stay. */
  var cueDone = false;
  function maybeShowCue() {
    var cue = $("scroll-cue");
    var phone = window.matchMedia("(max-width: 899px) and (min-height: 560px), (max-aspect-ratio: 1/1) and (min-height: 560px)").matches;
    var overflow = document.documentElement.scrollHeight > window.innerHeight + 80;
    cue.hidden = cueDone || !phone || !overflow;
  }
  function hideCue() {
    if (cueDone) return;
    cueDone = true;
    $("scroll-cue").hidden = true;
  }
  window.addEventListener("scroll", function () { if (window.scrollY > 24) hideCue(); }, { passive: true });

  /* ---------- Full screen ----------
     Uses the browser's own full screen when the page around the activity
     allows it. If it doesn't, the start screen's button opens the activity
     in its own tab instead, and the review button stays hidden so nobody
     loses their place. */
  var canFill = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  var embedded = window.self !== window.top;
  function isFull() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function toggleFull() {
    if (!canFill) { window.open(location.href.split("#")[0], "_blank", "noopener"); return; }
    var root = document.documentElement;
    if (isFull()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
  }
  function labelFull() {
    var on = isFull();
    [$("full"), $("full-review"), $("full-results")].forEach(function (b) {
      b.querySelector(".full-label").textContent = on ? "Exit full screen" : "Full screen";
    });
  }
  function setUpFull() {
    $("full").hidden = !canFill && !embedded;
    $("full-review").hidden = $("full-results").hidden = !canFill;
    ["full", "full-review", "full-results"].forEach(function (id) { $(id).addEventListener("click", toggleFull); });
    document.addEventListener("fullscreenchange", labelFull);
    document.addEventListener("webkitfullscreenchange", labelFull);
  }

  /* ---------- Wire up ---------- */
  state = freshState();
  setUpFull();
  $("start").addEventListener("click", startOrResume);
  $("about").addEventListener("click", openIntro);
  $("about-results").addEventListener("click", openIntro);
  $("clear").addEventListener("click", clearMarks);
  $("approve").addEventListener("click", function () { if (!isDisabled($("approve"))) submit(true); });
  $("submit").addEventListener("click", function () { if (!isDisabled($("submit"))) submit(false); });
  $("next").addEventListener("click", next);
  $("retry").addEventListener("click", retry);

  // Test hook for automated QA (harmless in production).
  window.__sth = { state: function () { return state; } };
})();
