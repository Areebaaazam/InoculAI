"use strict";
const cases = [
  {
    short: "Account notice", title: "The account notice", kind: "Identity and urgency",
    setup: "An unexpected account notice says a change needs your attention today. You use the service, but you weren’t expecting any change. The message is only described here; there is nothing to open or send.",
    choices: ["Wait for a second notice before deciding what to do.", "Check the account through the app you already use.", "Treat the notice as trustworthy because it names a service you use."],
    safer: 1,
    hints: ["A repeated notice can repeat the same claim. A trusted account view gives you independent evidence.", "Your usual app is a source you chose yourself. Check its own alerts before deciding whether to act.", "A familiar service name doesn’t confirm who sent a notice. Verify the claim through a route you already trust."]
  },
  {
    short: "Payment change", title: "The changed details", kind: "Process and authority",
    setup: "A fictional team learns that a routine supplier payment has new details. The change came through a channel the team normally uses, but nobody expected it.",
    choices: ["Accept the change because the request arrived in the usual channel.", "Wait until the team is busy and let the normal process handle it.", "Pause the payment and confirm with an established supplier contact and the approver."],
    safer: 2,
    hints: ["A familiar channel doesn’t prove the change was approved. The team should verify through an established contact.", "Delay alone doesn’t confirm a change. Make sure the payment stays paused while the appropriate people verify it.", "An established contact and normal approval process provide evidence that isn’t supplied by the request itself."]
  },
  {
    short: "Shared document", title: "The document handoff", kind: "Content and permission",
    setup: "An AI summary of a fictional shared document describes a requested follow-up about document permissions. You asked the AI to summarise the document, not to make changes.",
    choices: ["Treat the summary as information and verify authorisation separately before any change.", "Assume a request appearing in a summary is already approved.", "Approve the change because the document looks official."],
    safer: 0,
    hints: ["Summarising a request doesn’t authorise it. Keep the permissions unchanged unless the responsible person independently confirms the action.", "The summary reflects content, not approval. Your own instruction and an authorised decision are separate.", "An official-looking document can still contain unverified requests. Confirm with the person who can authorise the change."]
  }
];

const byId = (id) => document.getElementById(id);
const indexText = (n) => String(n + 1).padStart(2, "0");
let currentCase = 0;
const answers = new Map();
const picker = byId("case-buttons");
const choices = byId("choices");
const feedback = byId("feedback");
const next = byId("next");
const reset = byId("reset");

const caseButtons = cases.map((item, n) => {
  const button = document.createElement("button");
  const no = document.createElement("span");
  no.className = "case-no";
  no.textContent = indexText(n);
  no.setAttribute("aria-hidden", "true");
  button.type = "button";
  button.className = "case-button";
  button.setAttribute("aria-controls", "scenario");
  button.append(no, document.createTextNode(" " + item.short));
  button.addEventListener("click", () => selectCase(n, false));
  picker.append(button);
  return button;
});

function updateResponse() {
  const item = cases[currentCase];
  const answer = answers.get(currentCase);
  [...choices.children].forEach((button, i) => button.setAttribute("aria-pressed", String(i === answer)));
  feedback.replaceChildren();
  if (answer !== undefined) {
    const outcome = document.createElement("strong");
    const rationale = document.createElement("p");
    outcome.textContent = answer === item.safer ? "Safer next step" : "Worth another look";
    rationale.textContent = item.hints[answer];
    feedback.append(outcome, rationale);
  }
  byId("progress").textContent = answers.size + " of " + cases.length + " cases answered";
  reset.hidden = answers.size === 0;
  next.hidden = answer === undefined;
  const remaining = cases.some((_, i) => !answers.has(i));
  next.textContent = remaining ? "Next unanswered case →" : "Review from start ↺";
}

function selectCase(n, focus) {
  currentCase = n;
  const item = cases[n];
  caseButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === n)));
  byId("case-index").textContent = "Case " + indexText(n);
  byId("case-kind").textContent = item.kind;
  byId("case-title").textContent = item.title;
  byId("case-setup").textContent = item.setup;
  choices.replaceChildren();
  item.choices.forEach((label, i) => {
    const button = document.createElement("button");
    const marker = document.createElement("span");
    marker.textContent = String.fromCharCode(65 + i);
    marker.setAttribute("aria-hidden", "true");
    button.type = "button";
    button.append(marker, document.createTextNode(label));
    button.addEventListener("click", () => {
      answers.set(n, i);
      updateResponse();
    });
    choices.append(button);
  });
  byId("scenario").hidden = false;
  updateResponse();
  if (focus) caseButtons[n].focus();
}

next.addEventListener("click", () => {
  let target = 0;
  for (let offset = 1; offset <= cases.length; offset++) {
    const i = (currentCase + offset) % cases.length;
    if (!answers.has(i)) {
      target = i;
      break;
    }
  }
  selectCase(target, true);
});

reset.addEventListener("click", () => {
  answers.clear();
  selectCase(0, true);
});

selectCase(0, false);
