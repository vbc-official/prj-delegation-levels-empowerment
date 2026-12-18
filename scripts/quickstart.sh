#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="444"
SKILL_SLUG="prj-delegation-levels-empowerment"
REPO_URL="https://github.com/vbc-official/prj-delegation-levels-empowerment.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Task or Domain" "The project, decision area, or recurring responsibility being delegated."
  printf '  - %s: %s\n' "Delegate's Readiness" "Skill level, domain familiarity, and confidence on this specific task."
  printf '  - %s: %s\n' "Risk & Reversibility" "Blast radius if something goes wrong (two-way door vs. one-way door)."
  printf '  - %s: %s\n' "Hard Guardrails" "Budget, timeline, compliance, or brand constraints that cannot be crossed."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Delegation Brief (Outcome, Context, Guardrails, Resources, Autonomy Level L1-L5)."
  printf '%s\n' "2. [ ] Agreed Checkpoint & Escalation Trigger schedule."
  printf '%s\n' "3. [ ] 1-3-1 Coaching prompt reference for check-ins."
  printf '%s\n' "4. [ ] Post-delivery debrief and next-cycle autonomy upgrade note."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Select the Appropriate Autonomy Level (L1-L5)"
  printf '   - %s\n' "Choose from 5 explicit levels: L1 (Research & report options), L2 (Recommend an option, wait for approval), L3 (Decide & act, inform before), L4 (Decide & act, report results after), L5 (Full ownership, escalate only on exceptions)."
  printf '   - %s\n' "Match higher autonomy to reversible tasks and proven skill; use L1-L2 temporarily for high-risk or learning tasks."
  printf '%s\n' "2. Write a Crisp Delegation Brief"
  printf '   - %s\n' "Specify Context ('Why this matters'), Desired Outcome ('What done looks like'), Guardrails (budget/deadline/non-negotiables), and Available Resources."
  printf '   - %s\n' "State the exact Autonomy Level (L1-L5) in writing."
  printf '%s\n' "3. Set Right-Sized Checkpoints"
  printf '   - %s\n' "Schedule lightweight milestone check-ins proportional to risk (e.g., draft review at 30% completion) rather than daily hovering."
  printf '   - %s\n' "Agree on escalation triggers: what specific threshold warrants pulling the manager in early."
  printf '%s\n' "4. Coach Instead of Rescuing"
  printf '   - %s\n' "When the delegate brings a problem, ask 'What are the 2-3 options you considered and which do you recommend?' instead of solving it."
  printf '   - %s\n' "Allow safe, recoverable mistakes on two-way-door decisions so real ownership sticks."
  printf '%s\n' "5. Debrief and Level Up Autonomy"
  printf '   - %s\n' "After delivery, review what worked and what would be done differently next time."
  printf '   - %s\n' "Explicitly promote the person from L2/L3 to L4/L5 on subsequent cycles."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "5 Autonomy Levels: L1 Investigate -> L2 Recommend -> L3 Act-with-Notice -> L4 Act-and-Report -> L5 Full-Ownership."
  printf '  * %s\n' "1-3-1 Boomerang Rule: never bring a problem without 3 options and 1 recommendation."
  printf '  * %s\n' "30% Review Rule: inspect early direction at ~30% effort so course corrections are cheap."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
