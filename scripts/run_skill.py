#!/usr/bin/env python3
"""Python runner and input validator for prj-delegation-levels-empowerment."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
