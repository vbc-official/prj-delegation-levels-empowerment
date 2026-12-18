# Delegating Clearly Using Autonomy Levels Instead of Micromanaging (Ủy quyền rõ ràng theo cấp độ tự chủ thay vì quản lý vi mô)

> **Category / Danh mục:** Operations, Projects & Leadership | **Repository:** `vbc-official/prj-delegation-levels-empowerment` | **License:** MIT

- **EN:** Helps managers delegate outcomes cleanly using explicit autonomy levels (L1-L5), clear guardrails, and right-sized check-in cadences without abdicating accountability.
- **VI:** **Ủy quyền rõ ràng theo cấp độ tự chủ thay vì quản lý vi mô** - Giúp quản lý bàn giao kết quả mạch lạc bằng các cấp độ tự chủ từ L1 đến L5, rào chắn an toàn rõ ràng và nhịp kiểm tra phù hợp mà không buông lỏng trách nhiệm.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Delegating Clearly Using Autonomy Levels Instead of Micromanaging** (**Ủy quyền rõ ràng theo cấp độ tự chủ thay vì quản lý vi mô**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- A manager is a bottleneck on every decision and working unsustainable hours while direct reports feel micromanaged.
- Handing off a meaningful project or operational area to a growing teammate for skill development.
- Preventing 'boomerang delegation' where reports keep bringing half-finished problems back to the manager to solve.

**Sample Prompts (EN / VI):**
- *"Use `prj-delegation-levels-empowerment` to execute Delegating Clearly Using Autonomy Levels Instead of Micromanaging for my current project."*
- *"Áp dụng skill `prj-delegation-levels-empowerment` (Ủy quyền rõ ràng theo cấp độ tự chủ thay vì quản lý vi mô) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Delegating Clearly Using Autonomy Levels Instead of Micromanaging."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Delegate outcomes and constraints, not step-by-step instructions (unless the person is brand new to the task).
- Make the autonomy level explicit upfront so neither party guesses who has the final call.
- Delegation transfers execution authority, never ultimate accountability - match oversight to task risk and person readiness.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Task or Domain** | The project, decision area, or recurring responsibility being delegated. |
| **Delegate's Readiness** | Skill level, domain familiarity, and confidence on this specific task. |
| **Risk & Reversibility** | Blast radius if something goes wrong (two-way door vs. one-way door). |
| **Hard Guardrails** | Budget, timeline, compliance, or brand constraints that cannot be crossed. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Task or Domain": "<The project, decision area, or recurring respons>",
  "Delegate's Readiness": "<Skill level, domain familiarity, and confidence >",
  "Risk & Reversibility": "<Blast radius if something goes wrong (two-way do>",
  "Hard Guardrails": "<Budget, timeline, compliance, or brand constrain>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Select the Appropriate Autonomy Level (L1-L5)
  - Choose from 5 explicit levels: L1 (Research & report options), L2 (Recommend an option, wait for approval), L3 (Decide & act, inform before), L4 (Decide & act, report results after), L5 (Full ownership, escalate only on exceptions).
  - Match higher autonomy to reversible tasks and proven skill; use L1-L2 temporarily for high-risk or learning tasks.

### Step 2: Write a Crisp Delegation Brief
  - Specify Context ('Why this matters'), Desired Outcome ('What done looks like'), Guardrails (budget/deadline/non-negotiables), and Available Resources.
  - State the exact Autonomy Level (L1-L5) in writing.

### Step 3: Set Right-Sized Checkpoints
  - Schedule lightweight milestone check-ins proportional to risk (e.g., draft review at 30% completion) rather than daily hovering.
  - Agree on escalation triggers: what specific threshold warrants pulling the manager in early.

### Step 4: Coach Instead of Rescuing
  - When the delegate brings a problem, ask 'What are the 2-3 options you considered and which do you recommend?' instead of solving it.
  - Allow safe, recoverable mistakes on two-way-door decisions so real ownership sticks.

### Step 5: Debrief and Level Up Autonomy
  - After delivery, review what worked and what would be done differently next time.
  - Explicitly promote the person from L2/L3 to L4/L5 on subsequent cycles.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- 5 Autonomy Levels: L1 Investigate -> L2 Recommend -> L3 Act-with-Notice -> L4 Act-and-Report -> L5 Full-Ownership.
- 1-3-1 Boomerang Rule: never bring a problem without 3 options and 1 recommendation.
- 30% Review Rule: inspect early direction at ~30% effort so course corrections are cheap.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Dump-and-run delegation: handing off a vague goal with zero context or guardrails, then criticizing the result.
- [!] Changing the autonomy level mid-flight without telling the person (e.g., promising L4 then overriding their decision).
- [!] Taking the task back the moment the delegate hits a minor bump, which teaches them to wait for rescue.

### Verification Checklist
- [ ] Delegation Brief (Outcome, Context, Guardrails, Resources, Autonomy Level L1-L5).
- [ ] Agreed Checkpoint & Escalation Trigger schedule.
- [ ] 1-3-1 Coaching prompt reference for check-ins.
- [ ] Post-delivery debrief and next-cycle autonomy upgrade note.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/prj-delegation-levels-empowerment.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\prj-delegation-levels-empowerment` (Windows) or `~/.gemini/config/plugins/prj-delegation-levels-empowerment` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/prj-delegation-levels-empowerment/` into `.agents/skills/prj-delegation-levels-empowerment` or `.claude/skills/prj-delegation-levels-empowerment`.

### Repository Layout / Cấu trúc tệp
```text
prj-delegation-levels-empowerment/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/prj-delegation-levels-empowerment/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
