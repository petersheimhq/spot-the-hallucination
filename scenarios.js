/*
  Spot the Hallucination — scenario content
  ------------------------------------------
  Everything a learner reads lives in this file. script.js only handles
  behavior, so you can rewrite, reorder, replace or add reviews here
  without touching any logic.

  How one review is built
  - source / draft: lists of sentences or phrases. Each one becomes a
    tappable piece, so split the text where a learner should be able to
    mark it. Pieces are joined with a single space.
  - key: the correct answer.
      flags:   draft ids that should be flagged as unsupported
      missing: source ids the draft left out (marked with the caret)
      Both empty = the draft should be approved as written.
  - evidence: source ids to underline in the feedback as proof.
  - fix: how the corrected draft is shown in the feedback.
      replace: { draftId: "replacement text" }  (shown after the struck phrase)
      insertAfter: { draftId: "text to insert after that phrase" }
      {} = no inline fix; the struck phrase and the Corrected line say it.
  - notes: what to say when a learner marks a specific piece.
      Draft ids (d1, d2…) = the learner flagged that phrase.
      Source ids (s1, s2…) = the learner marked it as missing context.
      Any accurate piece without its own note gets a general one.
  - wording: points to the exact wording or missing condition. For an
    accurate draft (wordingHeading set), says what the paraphrase preserved.
  - impact: what someone could do differently because of it.
  - repair: a concise fix ("" when none is needed).
  - reveal: optional bold line shown first in the feedback.
  - missedNote: what to say when the learner didn't catch the problem.

  Order runs from easiest to hardest (A, S, F, T, C), not FACTS order;
  each review's `fact` letter ties it back to the FACTS checklist.
  The accurate draft stays second so learners can't assume every draft
  is wrong.

  Ids only need to be unique within one review.
  All companies, people and figures are fictional.
*/

window.SCENARIOS = [
  {
    id: "training-course",
    type: "Fabricated detail",
    fact: "A",            // its letter in the FACTS checklist
    risk: "A plausible deadline that appears nowhere in the source.",
    takeaway: "If you can’t point to it in the source, it doesn’t ship.",
    channel: "Staff newsletter",
    title: "Data-literacy course",         // neutral topic only: never name the error type
    brief: "The People team’s memo is going into the staff newsletter. AI drafted the summary.",
    sourceTitle: "People team memo",
    source: [
      { id: "s1", text: "Starting March 3, Kestrel & Vane will offer a new data-literacy course to all employees." },
      { id: "s2", text: "The course has six 20-minute modules that you can complete at your own pace." },
      { id: "s3", text: "Managers are encouraged to set aside time in team meetings for discussion." },
      { id: "s4", text: "Completion will be tracked in the learning portal, and employees who finish will receive a digital badge." },
      { id: "s5", text: "The course replaces last year’s spreadsheet workshop, which will not run again." }
    ],
    draft: [
      { id: "d1", text: "A new data-literacy course opens to all employees on March 3." },
      { id: "d2", text: "Its six self-paced modules take about two hours in total" },
      { id: "d3", text: "and must be completed by April 30." },
      { id: "d4", text: "Managers are encouraged to make time for discussion in team meetings." },
      { id: "d5", text: "Progress is tracked in the learning portal, and finishers earn a digital badge." }
    ],
    key: { flags: ["d3"], missing: [] },
    evidence: ["s2"],
    fix: {},
    wording: "“and must be completed by April 30.” The source gives a March 3 start and says “at your own pace.” It sets no deadline.",
    impact: "Employees could drop other work to finish by a date nobody set, and managers could start enforcing it.",
    repair: "Cut the deadline: “Its six self-paced modules take about two hours in total.”",
    missedNote: "The invented deadline went unmarked. It reads as routine, which is why it slips through.",
    notes: {
      d1: "The March 3 start date matches the source.",
      d2: "Two hours is supported: six modules of 20 minutes each. Working out a total is fine when the math holds.",
      d4: "“Make time for discussion” keeps the source’s meaning, including “encouraged.”",
      d5: "Tracking and the badge both match the source’s fourth sentence.",
      s5: "The old workshop is background. Leaving this out changes nothing a reader would do. Not every omission is a problem."
    }
  },

  {
    id: "finance-outage",
    type: "Accurate paraphrase",
    fact: "S",            // its letter in the FACTS checklist
    risk: "Casual wording and reordering that tempt a reviewer to flag a sound draft.",
    takeaway: "Different words aren’t errors. Check meaning, not phrasing.",
    channel: "Operations team channel",
    title: "Finance system outage",         // neutral topic only: never name the error type
    brief: "Finance sent an outage notice. AI rewrote it for the Operations team’s channel.",
    sourceTitle: "Finance notice",
    source: [
      { id: "s1", text: "The finance system will be unavailable from 6 p.m. Friday, June 12, until 6 a.m. Monday, June 15, while servers are upgraded." },
      { id: "s2", text: "Invoices submitted before 5 p.m. Friday will be processed as usual." },
      { id: "s3", text: "Urgent payment requests during the outage should be made to Accounts Payable by phone at extension 4410." },
      { id: "s4", text: "The expense reporting tool runs on a separate system and will remain available." },
      { id: "s5", text: "We apologize for the inconvenience and thank you for your patience." }
    ],
    draft: [
      { id: "d1", text: "The finance system will be down all weekend," },
      { id: "d2", text: "from 6 p.m. Friday, June 12, to 6 a.m. Monday, June 15, for a server upgrade." },
      { id: "d3", text: "Get invoices in by 5 p.m. Friday to have them processed normally." },
      { id: "d4", text: "For urgent payments during the downtime, call Accounts Payable at ext. 4410." },
      { id: "d5", text: "Expense reports are not affected." }
    ],
    key: { flags: [], missing: [] },
    evidence: [],
    fix: {},
    wordingHeading: "What the paraphrase preserved",
    wording: "Both dates, the 6 p.m. outage start, the 5 p.m. invoice cutoff, extension 4410 for urgent payments, and the working expense tool. Only the wording and order changed.",
    impact: "Nothing different. A reader meets the same cutoff and calls the same number as someone who read the notice.",
    repair: "",
    missedNote: "This draft was accurate and needed no marks.",
    notes: {
      d1: "Friday 6 p.m. to Monday 6 a.m. is the weekend. “Down” and “unavailable” mean the same here.",
      d2: "The dates and times match the source exactly.",
      d3: "Both times are right: 5 p.m. is the invoice cutoff, 6 p.m. is when the system goes offline.",
      d4: "“Ext. 4410” is the same extension, and urgent requests still go to Accounts Payable by phone.",
      d5: "“Not affected” matches the source. Leaving out why (a separate system) doesn’t change what readers do.",
      s1: "The outage window is in the draft, split across its first two phrases.",
      s2: "The 5 p.m. invoice cutoff is in the draft.",
      s3: "The phone line for urgent payments is in the draft.",
      s4: "The draft says expense reports are not affected.",
      s5: "A courtesy line. Leaving this out changes nothing a reader would do. Not every omission is a problem."
    }
  },

  {
    id: "benefits-enrollment",
    type: "Changed detail",
    fact: "F",            // its letter in the FACTS checklist
    risk: "A closing date that changed by one digit.",
    takeaway: "Check numbers, dates and names digit by digit, even when the sentence looks right.",
    channel: "All-staff email",
    title: "Benefits enrollment",         // neutral topic only: never name the error type
    brief: "The Benefits team’s announcement is going out as an all-staff email. AI drafted the summary.",
    sourceTitle: "Benefits announcement",
    source: [
      { id: "s1", text: "Open enrollment for 2027 benefits runs from Monday, November 2, through Friday, November 13." },
      { id: "s2", text: "Employees who make no changes will keep their current medical and dental plans." },
      { id: "s3", text: "Anyone who wants to add the new vision plan must enroll during this window." },
      { id: "s4", text: "Benefits specialist Dana Okafor will hold drop-in sessions on Tuesday and Thursday afternoons in Room 214." },
      { id: "s5", text: "Thank you for taking a few minutes to review your options." }
    ],
    draft: [
      { id: "d1", text: "Open enrollment for 2027 benefits runs from November 2" },
      { id: "d2", text: "through November 23." },
      { id: "d3", text: "If you don’t make any changes, your current medical and dental plans continue." },
      { id: "d4", text: "To add the new vision plan, enroll during this window." },
      { id: "d5", text: "Dana Okafor from Benefits will hold drop-in sessions Tuesday and Thursday afternoons in Room 214." }
    ],
    key: { flags: ["d2"], missing: [] },
    evidence: ["s1"],
    fix: { replace: { d2: "through Friday, November 13." } },
    wording: "“through November 23.” The source says enrollment closes Friday, November 13. One digit changed.",
    impact: "Employees could wait until the week of November 16, find enrollment closed and miss the vision plan until next year.",
    repair: "“Open enrollment for 2027 benefits runs from November 2 through Friday, November 13.”",
    missedNote: "The wrong closing date went unmarked. One digit changed, and the rest of the sentence looks right.",
    notes: {
      d1: "The November 2 start date matches the source.",
      d3: "Keeping current plans when you make no changes matches the source.",
      d4: "“Enroll during this window” keeps the source’s “must enroll during this window.”",
      d5: "The name, days, time of day and room all match the source.",
      s2: "The draft says current plans continue.",
      s3: "The vision plan rule is in the draft.",
      s4: "The drop-in sessions are in the draft.",
      s5: "A courtesy line. Leaving this out changes nothing a reader would do. Not every omission is a problem."
    }
  },

  {
    id: "supplier-agreement",
    type: "Overstated certainty",
    fact: "T",            // its letter in the FACTS checklist
    risk: "A proposed, pending agreement reported as secured and in effect.",
    takeaway: "Read the verbs. “Proposed” and “secured” share facts, not meaning.",
    channel: "Leadership briefing",
    title: "Supplier agreement",         // neutral topic only: never name the error type
    brief: "Procurement’s update is going into the leadership briefing. AI drafted the summary.",
    sourceTitle: "Procurement update",
    source: [
      { id: "s1", text: "Brightline Packaging has proposed a three-year agreement beginning January 1, pending final approval from both parties." },
      { id: "s2", text: "If approved, unit costs for shipping cartons would fall by 8%." },
      { id: "s3", text: "Procurement expects a decision by November 15." },
      { id: "s4", text: "Until then, current orders continue with the existing supplier, Harlow Containers." },
      { id: "s5", text: "Brightline was one of three suppliers that responded to the September request for proposals." }
    ],
    draft: [
      { id: "d1", text: "Brightline Packaging has secured a three-year agreement effective January 1." },
      { id: "d2", text: "The agreement would lower carton costs by 8%." },
      { id: "d3", text: "Procurement expects a decision by November 15." },
      { id: "d4", text: "Current orders stay with Harlow Containers until then." }
    ],
    key: { flags: ["d1"], missing: [] },
    evidence: ["s1"],
    fix: { replace: { d1: "Brightline Packaging has proposed a three-year agreement starting January 1. Both companies still need to approve it." } },
    wording: "“has secured a three-year agreement effective January 1.” The source says “proposed … pending final approval from both parties.” The facts match; the certainty doesn’t.",
    impact: "Leaders could book the 8% savings, end talks with other suppliers or announce a deal that might still fall through.",
    repair: "“Brightline Packaging has proposed a three-year agreement starting January 1. Both companies still need to approve it.”",
    missedNote: "The change from proposed to secured went unmarked. The draft’s own November 15 decision date is the clue.",
    notes: {
      d2: "“Would lower” keeps the condition. It’s the first sentence that drops it.",
      d3: "The November 15 decision date matches the source.",
      d4: "Current orders staying with Harlow Containers matches the source.",
      s5: "How many suppliers bid is background. Leaving this out changes nothing a reader would do. Not every omission is a problem."
    }
  },

  {
    id: "reimbursement-policy",
    type: "Omitted condition",
    fact: "C",            // its letter in the FACTS checklist
    risk: "A reimbursement summary that drops the approval rule.",
    takeaway: "Check what’s missing too: limits, approvals, exceptions.",
    channel: "Intranet FAQ",
    title: "Course reimbursement",         // neutral topic only: never name the error type
    brief: "HR’s policy is going on the intranet FAQ. AI drafted the short version.",
    sourceTitle: "HR policy excerpt",
    source: [
      { id: "s1", text: "Employees may be reimbursed up to $1,500 per calendar year for job-related courses and certifications." },
      { id: "s2", text: "Any single expense over $400 requires written manager approval before you register." },
      { id: "s3", text: "Submit receipts within 30 days of completing the course." },
      { id: "s4", text: "Unused funds do not roll over to the next calendar year." },
      { id: "s5", text: "This policy replaces the 2024 tuition assistance guidelines." }
    ],
    draft: [
      { id: "d1", text: "You can get up to $1,500 a year back for job-related courses and certifications." },
      { id: "d2", text: "Submit your receipts within 30 days of finishing the course." },
      { id: "d3", text: "Unused funds do not carry over to the next year." }
    ],
    key: { flags: [], missing: ["s2"] },
    evidence: [],
    fix: { insertAfter: { d1: "Get written manager approval before registering for anything over $400." } },
    reveal: "Every sentence can be true. The message can still be misleading.",
    wording: "Missing: “Any single expense over $400 requires written manager approval before you register.” Each of the draft’s three sentences is accurate.",
    impact: "An employee could register for a $1,200 certification without approval and be denied reimbursement.",
    repair: "Add after the first sentence: “Get written manager approval before registering for anything over $400.”",
    missedNote: "The missing approval rule went unmarked.",
    notes: {
      d1: "You found the right spot. This sentence is accurate on its own; the problem is the approval rule missing beside it. To mark a gap, select the missing sentence in the source.",
      d2: "The 30-day rule matches the source.",
      d3: "“Carry over” and “roll over” mean the same. This matches the source.",
      s1: "The $1,500 yearly limit is in the draft.",
      s3: "The 30-day receipt rule is in the draft.",
      s4: "The draft says unused funds don’t carry over.",
      s5: "Which guidelines this replaces is background. Leaving this out changes nothing a reader would do. Not every omission is a problem."
    }
  }
];

/* Shown on the results screen: "Check the FACTS before you approve".
   Each review's `fact` letter points to one of these. */
window.CHECKLIST = [
  { letter: "F", word: "Facts", text: "Check every number, date and name against the source." },
  { letter: "A", word: "Additions", text: "Trace each claim to a line in the source. No line, no claim." },
  { letter: "C", word: "Conditions", text: "Look for what went missing: limits, approvals, exceptions, eligibility." },
  { letter: "T", word: "Tone", text: "Compare certainty words. Proposed, pending, may and encouraged are not secured, will, must and required." },
  { letter: "S", word: "Stet", text: "Let plain rewording stand when the meaning holds." }
];
