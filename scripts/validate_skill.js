#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "444",
  "slug": "prj-delegation-levels-empowerment",
  "title": "Delegating Clearly Using Autonomy Levels Instead of Micromanaging",
  "description": "Helps managers delegate outcomes cleanly using explicit autonomy levels (L1-L5), clear guardrails, and right-sized check-in cadences without abdicating accountability.",
  "category": "Operations, Projects & Leadership",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Task or Domain",
      "detail": "The project, decision area, or recurring responsibility being delegated."
    },
    {
      "field": "Delegate's Readiness",
      "detail": "Skill level, domain familiarity, and confidence on this specific task."
    },
    {
      "field": "Risk & Reversibility",
      "detail": "Blast radius if something goes wrong (two-way door vs. one-way door)."
    },
    {
      "field": "Hard Guardrails",
      "detail": "Budget, timeline, compliance, or brand constraints that cannot be crossed."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Select the Appropriate Autonomy Level (L1-L5)",
      "actions": [
        "Choose from 5 explicit levels: L1 (Research & report options), L2 (Recommend an option, wait for approval), L3 (Decide & act, inform before), L4 (Decide & act, report results after), L5 (Full ownership, escalate only on exceptions).",
        "Match higher autonomy to reversible tasks and proven skill; use L1-L2 temporarily for high-risk or learning tasks."
      ]
    },
    {
      "stepTitle": "Write a Crisp Delegation Brief",
      "actions": [
        "Specify Context ('Why this matters'), Desired Outcome ('What done looks like'), Guardrails (budget/deadline/non-negotiables), and Available Resources.",
        "State the exact Autonomy Level (L1-L5) in writing."
      ]
    },
    {
      "stepTitle": "Set Right-Sized Checkpoints",
      "actions": [
        "Schedule lightweight milestone check-ins proportional to risk (e.g., draft review at 30% completion) rather than daily hovering.",
        "Agree on escalation triggers: what specific threshold warrants pulling the manager in early."
      ]
    },
    {
      "stepTitle": "Coach Instead of Rescuing",
      "actions": [
        "When the delegate brings a problem, ask 'What are the 2-3 options you considered and which do you recommend?' instead of solving it.",
        "Allow safe, recoverable mistakes on two-way-door decisions so real ownership sticks."
      ]
    },
    {
      "stepTitle": "Debrief and Level Up Autonomy",
      "actions": [
        "After delivery, review what worked and what would be done differently next time.",
        "Explicitly promote the person from L2/L3 to L4/L5 on subsequent cycles."
      ]
    }
  ],
  "rules": [
    "5 Autonomy Levels: L1 Investigate -> L2 Recommend -> L3 Act-with-Notice -> L4 Act-and-Report -> L5 Full-Ownership.",
    "1-3-1 Boomerang Rule: never bring a problem without 3 options and 1 recommendation.",
    "30% Review Rule: inspect early direction at ~30% effort so course corrections are cheap."
  ],
  "pitfalls": [
    "Dump-and-run delegation: handing off a vague goal with zero context or guardrails, then criticizing the result.",
    "Changing the autonomy level mid-flight without telling the person (e.g., promising L4 then overriding their decision).",
    "Taking the task back the moment the delegate hits a minor bump, which teaches them to wait for rescue."
  ],
  "checklist": [
    "Delegation Brief (Outcome, Context, Guardrails, Resources, Autonomy Level L1-L5).",
    "Agreed Checkpoint & Escalation Trigger schedule.",
    "1-3-1 Coaching prompt reference for check-ins.",
    "Post-delivery debrief and next-cycle autonomy upgrade note."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
