import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
