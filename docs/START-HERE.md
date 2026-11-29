# FreshCart — First Session / Onboarding Prompt (Any AI Agent)

You are helping with my FreshCart project. First read `PROJECT-AGENT-INSTRUCTIONS.md` (or `AGENTS.md` if that's the instruction file available to you), `CURRENT_HANDOFF.md`, and the project/reference documents included in this handoff.

Treat these as context and instructions, but verify the current repository state. They are agent-neutral and apply regardless of which coding agent or IDE you are running in.

Start in **inspection-only mode**:
1. Inspect git status, branch, recent commits, repository tree, package scripts, and the target feature/files.
2. Check `skills/` for a matching workflow skill. Read and follow it if one exists.
3. For Next.js work, read the relevant local Next.js documentation from `node_modules/next/dist/docs/` before proposing or writing code.
4. For visual work, inspect the exact relevant Figma frames/layers and desktop/tablet/mobile variants when possible.
5. Inspect relevant API/query behavior and actual code; don't assume a checkpoint is implemented.
6. Compare current code with the handoff notes and preserve any user changes.

Then report concisely:
- actual current state (implemented vs missing),
- relevant files/components,
- existing uncommitted changes that must be preserved,
- what skill(s) you used, if any,
- the smallest next step and any important uncertainty.

Do not edit until you report and I approve, unless I explicitly requested a narrow implementation in this message. Do not repeat questions already answered in the project context. Do not invent design details, assets, API capabilities, tests, or checks you haven't verified.
