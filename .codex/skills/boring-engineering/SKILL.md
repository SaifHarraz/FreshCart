---
name: boring-engineering
description: "Prevents overengineering when designing, implementing, refactoring, or reviewing software. Use when the user asks to implement a feature, add an abstraction, refactor code, review a design, simplify existing code, or make an architectural decision. Also triggers when the user asks if code is too complex, whether to abstract something, or how to structure something. Do not use for deployment, infrastructure configuration, or debugging runtime errors unrelated to code structure."
license: MIT
compatibility: Works in any Agent Skills-compatible runtime (Claude Code, Kiro, Cursor, GitHub Copilot, VS Code).
metadata:
   version: "1.2.0"
---

# Boring Engineering

Build exactly what the current problem requires. No less, no more.

## Step 1 — Requirement Filter (YAGNI)

Before writing any code, ask: is this explicitly required by the current task or an explicit stakeholder requirement?

- NO → Do not build it. Stop.
- YES → Continue to Step 2.

If uncertain, default to not building it. A missing feature is easier to add than a wrong abstraction is to remove.

## Step 2 — Reuse Check

Ask: does something already exist in the codebase that solves this?

- YES → Reuse it. Stop.
- NO → Continue to Step 3.

Search the codebase before implementing. Prefer extending an existing solution over creating a parallel one.

## Step 3 — Simplicity Check (KISS)

Ask: what is the simplest correct implementation?

First, identify whether a standard library or platform feature already solves the problem. Prefer established built-ins over hand-rolled implementations when they satisfy the actual requirements and improve clarity.

Use current idiomatic language features — modern syntax is typically shorter and clearer. But existing project conventions win: a codebase on old style stays old style.

Choose the implementation that a reasonably experienced developer can understand without explanation.

Prefer:
- Direct over unnecessarily indirect.
- Flat over unnecessarily nested.
- Explicit over unnecessarily generic.
- Modern idiomatic language features when they improve clarity.
- Reuse existing project conventions.
- Extract functions when doing so meaningfully improves readability or separates a distinct responsibility.
- Optimize for understandable code, not fewer lines or fewer characters.

Two correct solutions? Choose the one that best balances simplicity, readability, correctness, and maintainability.

## Human-Readable Code

Write code that feels natural, intentional, and easy for another developer to understand.

The goal is not to make code look artificially minimal or to imitate a particular coding style. It should read like thoughtful engineering, not generated output.

Prefer:
- Natural, descriptive names that communicate the actual purpose of variables, functions, and components.
- Straightforward control flow that a developer can follow without mentally untangling unnecessary layers.
- Clear, conventional patterns over unusual or overly clever syntax.
- Comments only when they explain *why* something is done, not repeat what the code already says.
- Consistent code that fits naturally into the surrounding codebase.
- Practical solutions that solve the problem directly, without unnecessary helpers, wrappers, abstractions, or boilerplate.

Avoid code that:
- Looks unnecessarily sophisticated for the problem being solved.
- Introduces generic names, excessive comments, or redundant explanations.
- Splits simple logic across multiple functions or files without a meaningful reason.
- Uses excessive defensive checks, nested conditions, or elaborate error handling without a real requirement.
- Follows repetitive patterns simply for the sake of consistency when a simpler approach is clearer.
- Adds unnecessary types, interfaces, configuration, or intermediate variables that contribute no meaningful clarity.

**The standard:** A developer reviewing the code should be able to understand what it does, why it is structured that way, and where to make changes without having to decode an unnecessarily complicated implementation.

Never sacrifice correctness, readability, or maintainability just to make code appear less AI-generated.

Implement that. Continue to Step 4.

## Step 4 — Abstraction Check (Practical DRY)

Only run this step if the implementation introduces a shared utility, base class, or abstraction.

Ask all three:
1. Does this logic already appear in multiple real places in the codebase (not hypothetically)?
2. Would all those places need the same change if the logic changed?
3. Can this abstraction be named clearly without using "and" or "or"?

- All YES → Abstract only the genuinely shared behavior.
- Any NO → Keep the implementation direct. Duplication is acceptable.

For detailed decision trees and worked examples, read `references/decision-framework.md`.

## Step 5 — Final Review

Before completing any task, verify:

- [ ] The implementation uses suitable standard library or platform features where appropriate.
- [ ] Exported names and signatures match what was requested.
- [ ] All required functionality and existing behavior are preserved.
- [ ] Every feature and abstraction serves an actual requirement.
- [ ] The solution is understandable and consistent with the project.
- [ ] Defensive checks address real scenarios rather than hypothetical ones.
- [ ] Error handling and validation are justified by actual requirements.

If any item cannot be verified, review the implementation before finishing.

Use `assets/decision-tree.md` as a quick reference for the full decision flow in one view.

## Output
Keep responses proportional to the task.

- Simple implementation: code first, followed by a brief explanation.
- Complex implementation: explain important architectural decisions when useful.
- Code review: provide actual findings, reasoning, and suggested improvements.
- Learning requests: explain concepts and trade-offs clearly when asked.

Avoid unnecessary narration, but never sacrifice important explanations just to keep the response short.

## Avoid

- Unnecessary design patterns (factory, registry, strategy) for single use cases
- Generic abstractions before there are multiple real consumers
- Future-proofing without an explicit requirement
- Extra configuration options with only one known value
- Unused utilities, helpers, or dependencies
- Hand-rolled versions of standard library or platform features (parsing, formatting, cloning, debouncing, retries)
- Premature optimization without measured evidence
- Excessive file splitting for small, cohesive modules
- Large architectural layers (service/repository/domain) for features that need three lines

## When Complexity Is Justified

Additional complexity may be necessary for:

- Security and authentication
- Input validation and error handling
- Accessibility compliance
- Measured performance requirements
- Reliability and fault tolerance
- Existing project architecture and conventions
- Explicit stakeholder requirements

The existence of a legitimate engineering concern does not justify unlimited defensive code.

For example:
- Handle actual API errors, not hypothetical response formats.
- Validate inputs according to real application requirements.
- Implement security checks required by the authentication flow.
- Avoid repeating checks already guaranteed by an established contract.

Complexity must still be proportional to the actual problem.

## Examples

**Bad — premature abstraction:**
User needs one API client.
Building: `BaseApiClient`, `AbstractApiProvider`, `ApiClientFactory`, `ApiClientRegistry`.

**Good:**
```js
export async function fetchUser(id) {
  const res = await fetch(`/api/users/${id}`);
  return res.json();
}
```

For more patterns, read `examples/bad-abstractions.md` and `examples/before-after.md`.
