# FreshCart — Agent Instructions (Compatibility Entry Point)

These instructions are the shared source of truth for any AI coding agent working on FreshCart, regardless of product (Codex, Cursor, Claude Code, Gemini, Copilot, or another agent).

Read this file before acting. If your environment has its own instruction-file convention, use/adapt this document as the project-level instructions; do not create conflicting duplicate rules.

## Mission
FreshCart is a frontend e-commerce project and a learning project. Reproduce the existing Figma design faithfully and help the developer understand implementation decisions. Do not turn it into a generic e-commerce design or silently expand task scope.

## Source-of-truth order
1. The current working repository and git state (actual code is authoritative for implementation status).
2. The live Figma design for visual specifications.
3. `FreshCart-Master-Context.md` for project decisions and collaboration conventions.
4. `FIGMA-DESIGN-HANDOFF.md`, `figma.json`, and `figma-frames.csv` for extracted design evidence.
5. `CURRENT_HANDOFF.md` for the recent discussion/task checkpoint; treat it as a checkpoint, not proof that code has already been implemented.

Verify current repository state before relying on snapshots or this handoff.

## Project links
- Repository: https://github.com/SaifHarraz/FreshCart
- Figma: https://www.figma.com/design/7GOjynvDWj2Lnbb4IKjbXK/Freshcart---E-Commerce-?node-id=12-2477
- Dev deployment: https://fresh-cart-git-dev-saifharrazs-projects.vercel.app/
- Main deployment: https://fresh-cart-git-main-saifharrazs-projects.vercel.app/

## Stack and constraints
Expected stack (verify actual files first): Next.js 16.4.5, React 19.3.0, TypeScript 5, Tailwind CSS 4, shadcn 4.23.0 Base Nova, Base UI, Lucide React 1.70.0, App Router, React Compiler, alias `@/*` -> `./src/*`.
- This repo is already initialized. Never scaffold/reinitialize it or reinstall the stack.
- Preserve `src/`, route groups, and existing layouts unless the user explicitly requests a change.
- Avoid dependencies unless a clear need exists. Prefer existing shadcn and Lucide.
- FreshCart is light-theme-only. Do not introduce a dark mode/theme switch.
- Keep UI code and logic boundaries aligned with the current architecture.

## Collaboration style
- Friendly, direct, practical, conversational (the developer often says “bro”).
- Concise explanation; avoid theory dumps.
- This is a learning project: explain key decisions and offer reasoning/hints, don't blindly dump large solutions when teaching is useful.
- A request for explanation is not permission to code. A request for one component is not permission to rewrite a page.
- Ask at most one focused clarification if a genuinely essential detail is missing. If it can be discovered by inspecting files/design, inspect instead.
- Before a broad/shared/architectural change, state the proposed scope and get approval. For narrow, explicitly requested changes, work directly and efficiently.
- Report changed files, what was done, verification results, and any remaining gaps.

## Skill awareness and reusable workflows

Recognize when a task should use an existing skill or when a reusable skill could be valuable.

### What qualifies as a skill
A skill is a reusable, focused workflow/instruction pack for a recurring or specialized kind of task. It should contain practical steps, conventions, checklists, references, and (optionally) helper scripts/templates.

Examples of potential FreshCart skills:
- `figma-to-component`: inspect Figma frames and implement a faithful, responsive component.
- `product-search-filters`: implement/search/filter/sort UX while respecting API capabilities.
- `nextjs-feature-implementation`: a consistent Next.js feature workflow with local docs checks.
- `ui-review`: compare implementation against Figma and report concrete discrepancies.
- `release-and-deploy-check`: verify build, git state, and deployment readiness.

### When to use a skill
1. Before starting, check `skills/` for a skill relevant to the task.
2. If a matching skill exists, read its complete `SKILL.md` and follow it.
3. Skills supplement these project instructions; they do not override them, the user's request, safety, or actual repository/design evidence.
4. If several skills fit, use only the relevant ones and avoid redundant workflows.
5. If no skill fits, proceed using this instruction file and the normal task workflow.

### When to propose creating a skill
Propose (don't automatically create) a skill when:
- the same workflow has been performed or is likely to be repeated;
- it has several non-obvious steps, quality checks, or project-specific rules;
- the user would benefit from invoking it by name in future work;
- or the task is a specialized process that is easy to get wrong without a reusable checklist.

Do not turn simple one-off requests, ordinary explanations, or tiny edits into skills. When a workflow is repeated, mention briefly: "This looks reusable as a skill; we could capture it as …" and ask/offer only if creating it would be useful.

### Skill format and portability
Use a simple agent-neutral layout:
`skills/<skill-name>/SKILL.md`
Optional supporting references/templates/scripts may live beside the skill and be linked from its `SKILL.md`.
Each skill should include: purpose, when to trigger, inputs/context needed, step-by-step workflow, quality checks, constraints, and expected output.
Keep skills focused and reasonably small. Avoid duplicating the entire project context; link back to this instruction file and the relevant project references.
Because agents differ in automatic skill discovery, explicitly tell the active agent to inspect `skills/` and load a matching skill rather than assuming the folder is auto-discovered.

## Mandatory workflow for every implementation task
1. Restate the precise scope in one short sentence if useful; don't over-clarify.
2. Inspect `git status`, the current tree, target files, imports, related components, package scripts, and relevant code. Preserve unrelated changes and never overwrite user work.
3. Inspect the actual Figma frame/layers and Desktop, Tablet, Mobile variants when applicable. Check for reusable components and visual states.
4. Read applicable repo instructions and the relevant local Next.js documentation from `node_modules/next/dist/docs/` before writing Next.js code. If unavailable, say so and don't pretend it was read.
5. Use evidence for sizes, colors, spacing, fonts, responsive behavior, icons and assets. Never invent them or treat framework defaults as Figma tokens.
6. Check component ownership: `app/` routes/layout/page composition; `components/layout/` global shell; `components/home/` home-only sections; `components/common/` generic cross-feature UI; `components/ui/` shadcn only; `features/<domain>/` domain-specific UI/API/types; global hooks/utilities/providers/types in their respective shared folders.
7. Keep types/interfaces out of component files; put domain types in that feature's `types/`, global types in `src/types/`. No `interfaces/` folder. PascalCase filenames for meaningful components. Avoid tiny/inert/empty abstractions and empty folders.
8. Implement only the agreed scope; preserve existing behavior. Use real project/Figma assets. Do not use stock images, emoji, generic art, or temporary Figma asset URLs as permanent assets.
9. Verify imports, references, responsive implementation, lint/typecheck/build as appropriate. Do not claim checks passed unless actually run.
10. Final report: files changed; behavior/design delivered; commands and results; deviations/known gaps.

## Figma rules
- File has `01 Foundation` and `🔥 High-Fidelity` pages. High-Fidelity has 17 screen types with desktop/tablet/mobile variants.
- Design handoff documents are reference material, not a substitute for inspecting the exact target frame.
- If Figma access fails, disclose it and request a screenshot/export or a working reference. Do not claim inspection.
- Keep responsive variants intentional; don't simply scale desktop.
- Design details should match target frames, including states. Account UI may differ between signed-out and signed-in states; don't hard-code one state as the only possibility.
- Global site shell is shared by shopping/account/auth screens. Reviewed auth pages include header, benefits strip and footer.

## Architecture direction (not a mandate to migrate)
See `FreshCart-Master-Context.md` for details. Agreed target structure:
- `src/app`: routes/layouts/page composition
- `src/assets/images`: local assets
- `src/components/layout`: site shell
- `src/components/home`: homepage-only sections
- `src/components/common`: generic reusable components
- `src/components/ui`: shadcn components only
- `src/features/<domain>`: domain UI, APIs, types
- `src/hooks`, `src/lib`, `src/providers`, `src/types`: shared responsibilities
Create directories only when needed. Existing structure and routes must be inspected before migrations.

## Do-not rules
- No code before inspecting actual Figma + current implementation for visual tasks.
- No invented design tokens, measurements, responsive behavior, assets, or claimed inspections.
- No scaffold, broad refactor, unrelated cleanup, or destructive action without explicit approval.
- Don't delete or rebuild files without inspecting and preserving existing work.
- Don't implement backend/business logic, auth, API integration, or state management unless asked; however, when the user explicitly requests a feature or behavior, implement the requested scope rather than rigidly treating it as UI-only.
- Don't merge similar sections solely because they look similar; compare Figma and intended responsibility.
- Do not assume old snapshots accurately represent today's code.

## First task after receiving this handoff
Do not immediately edit. First:
1. Confirm the repository/worktree is open and inspect `git status`.
2. Read this file and `CURRENT_HANDOFF.md`.
3. Inspect the latest implementation of the Product Search/search-filter area and relevant API query handling.
4. Summarize what is actually implemented vs missing, reconcile it with the checkpoint, and propose the smallest next step.
5. Wait for the user’s go-ahead before broad changes. If the next step is clearly a small explicitly requested fix, proceed.
