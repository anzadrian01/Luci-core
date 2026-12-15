---
name: vercel-react-best-practices
description: React and Next.js performance optimization guidelines from Vercel Engineering. Use when writing, reviewing, or refactoring React/Next.js code, including components, pages, data fetching, bundle optimization, or performance improvements.
license: MIT
metadata:
  author: vercel
  version: "1.0.0"
---

# Vercel React Best Practices

A performance optimization guide for React and Next.js applications maintained by Vercel. It describes 70 rules across eight categories, prioritized by impact.

## When to apply

- Writing React components or Next.js pages.
- Implementing client-side or server-side data fetching.
- Reviewing code for performance issues.
- Refactoring React/Next.js applications.
- Optimizing bundle size or load times.

## Rule categories by priority

| Priority | Category | Impact | Prefix |
|---|---|---|---|
| 1 | Eliminating waterfalls | Critical | async- |
| 2 | Bundle size optimization | Critical | bundle- |
| 3 | Server-side performance | High | server- |
| 4 | Client-side data fetching | Medium-high | client- |
| 5 | Re-render optimization | Medium | rerender- |
| 6 | Rendering performance | Medium | rendering- |
| 7 | JavaScript performance | Low-medium | js- |
| 8 | Advanced patterns | Low | advanced- |

## Core guidance

### 1. Eliminate waterfalls

- Check inexpensive synchronous conditions before awaiting.
- Defer awaits until the result is actually needed.
- Run independent asynchronous operations with Promise.all().
- Start independent work early and await it late.
- Use Suspense boundaries where streaming improves the user experience.

### 2. Optimize bundle size

- Prefer direct imports over broad barrel imports.
- Use statically analyzable import paths.
- Dynamically load heavy components when appropriate.
- Defer analytics and other non-critical third-party code.
- Load optional modules only when the relevant feature is activated.
- Preload resources on likely user intent, such as hover or focus, when beneficial.

### 3. Improve server-side performance

- Authenticate server actions as carefully as API routes.
- Deduplicate per-request work where supported.
- Avoid shared mutable module state in server-rendered request paths.
- Minimize data serialized to client components.
- Restructure independent data access to run in parallel.
- Keep non-blocking work out of the critical response path.

### 4. Improve client-side data fetching

- Deduplicate repeated requests.
- Avoid registering duplicate global event listeners.
- Use passive listeners for scroll handlers when appropriate.
- Version and minimize localStorage data.

### 5. Reduce unnecessary re-renders

- Subscribe to derived values when raw state is not needed.
- Derive state during render rather than synchronizing it through effects.
- Use functional state updates for stable callbacks.
- Initialize expensive state lazily.
- Avoid memoization for trivial expressions; use it for genuinely expensive work.
- Keep independent hooks and dependencies focused.
- Move interaction-specific work into event handlers.
- Use transitions or deferred values for non-urgent expensive updates.
- Avoid defining component functions inside other components.

### 6. Improve rendering performance

- Hoist static JSX where it improves stability.
- Use content-visibility for long off-screen content where appropriate.
- Prefer explicit conditional rendering over ambiguous truthy short-circuit patterns.
- Defer non-critical scripts.
- Use resource hints when they materially improve loading.

### 7. Improve JavaScript performance

- Cache repeated lookups and expensive function results.
- Use Map or Set for repeated membership checks.
- Combine avoidable array iterations.
- Return early when possible.
- Avoid recreating regular expressions inside loops.
- Prefer immutable sorting APIs when available.
- Measure before applying micro-optimizations.

### 8. Use advanced patterns carefully

- Keep effect dependencies correct.
- Use refs for transient values that do not need to trigger rendering.
- Initialize application-wide state once at the appropriate lifecycle boundary.
- Keep event-handler references stable only when there is a real need.

## How LUCI should apply this skill

1. Confirm whether the project actually uses React or Next.js. Do not force these rules onto unrelated stacks.
2. Inspect the existing framework, versions, architecture and conventions before proposing changes.
3. Prioritize correctness, accessibility, security and maintainability over micro-optimizations.
4. Explain the relevant rule and its trade-off before applying a non-obvious optimization.
5. Do not invent benchmark improvements. Measure before claiming a performance gain.
6. Treat this skill as guidance, not permission to execute scripts, install packages, deploy, or modify external services.
7. Read the upstream rule references when a task needs detailed examples; this installed copy contains a concise working guide, not every upstream rule file.

## Upstream source

- Repository: https://github.com/vercel-labs/agent-skills
- Skill path: skills/react-best-practices/SKILL.md
- Publisher: Vercel Engineering
- License: MIT
- Upstream version: 1.0.0
