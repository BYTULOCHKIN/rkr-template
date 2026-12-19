# RKR React Template 2.0

## Problem Statement

A developer starting a React SPA inherits machine-specific formatting failures, outdated tooling, a branded demo, large embedded fonts and an unfinished authentication example. A successful bundle does not prove the app starts or the API works. These problems recur in every clone.

## Solution

Ship a working, tested starter with a searchable example, a minimal initialization path and optional integrations. Keep React Hookz, TanStack Hotkeys and Motion installed. Make the example useful without a server.

## User Stories

1. As a developer, I want reproducible installs on Node 24 without bypassing peer checks, so that CI matches my machine.
2. As a contributor, I want LF checkouts and fast hooks, so that Windows and Linux agree.
3. As a developer, I want patched dependencies and private local servers, so that developing on shared networks is safer.
4. As a maintainer, I want a tested Vite and React Compiler upgrade, so that routing, icons and fast refresh continue working.
5. As a contributor, I want compatible TypeScript and lint rules, so that errors surface before deployment.
6. As a visitor, I want cacheable assets and lean CSS, so that the starter loads quickly.
7. As a developer, I want a working demo without secrets and early validation of configured URLs, so that setup errors are actionable.
8. As a user, I want recovery, pending and missing page states, so that I can navigate after a failure.
9. As a developer, I want isolated test providers and mocked APIs, so that examples can run offline.
10. As a keyboard user, I want a search field near the top focused by Ctrl/Cmd+K, so that I can find examples quickly.
11. As a visitor, I want matching results, keyboard selection, empty feedback and Escape, so that search works without a mouse.
12. As a developer, I want a useful React Hookz example, so that I can reuse its behavior.
13. As a motion-sensitive user, I want restrained transitions and reduced motion support, so that interactions remain comfortable.
14. As a designer, I want semantic tokens, focus states and accessible controls, so that branding is easy to change.
15. As an API consumer, I want validated responses, cancellation and bounded requests, so that failures are predictable.
16. As a user, I want meaningful recovery from network, non-JSON and background errors, so that cached content remains useful.
17. As a user, I want optimistic changes to survive unrelated failures, so that concurrent edits are safe.
18. As an integrator, I want optional cookie-backed session refresh, so that credentials stay out of persistent JS storage.
19. As a signed-in user, I want concurrent unauthorized requests to share one refresh and retry once, so that sessions recover without loops.
20. As a signed-out user, I want failed refresh and logout to clear private state and respect the deployment base, so that stale data is hidden.
21. As a project owner, I want to initialize a named app with or without examples, so that I can start without manual cleanup.
22. As a project owner, I want selectable integrations, so that unused features do not require configuration.
23. As a reviewer, I want tests, accessibility checks, type checks, lint and builds on PRs, so that regressions block deployment.
24. As a maintainer, I want dependency updates, dead-code checks and bundle reports, so that drift is visible.
25. As a publisher, I want optional Pages deployment under the actual repository path, so that assets and navigation work in forks.
26. As a contributor or coding agent, I want consistent conventions and runnable examples, so that future work follows the same architecture.

## Implementation Decisions

- Use npm, Node 24, a committed lockfile, local-only development defaults and compatible patch releases before major migrations. Verify plugin support before adopting major versions. Separate formatting from linting. Keep analysis and scan tools opt-in.
- Isolate configuration parsing, router creation and providers. Validate public settings at build and runtime. Support relative API bases and subpath hosting. Never require a live backend for the demo.
- Use CSS Modules, PostCSS, Base UI and semantic tokens. Provide accessible feedback, form and dialog examples. Use a local searchable catalog, TanStack Hotkeys for shortcuts, React Hookz for an outside interaction or media query and Motion for short transitions. Keep native input behavior and visible keyboard focus.
- Separate HTTP transport, error normalization, Query policy and session lifecycle. Use one retry owner, abort signals, Zod contracts, non-destructive background feedback and ordered optimistic updates.
- Provide optional auth with in-memory access tokens, server-managed HttpOnly cookies, documented CSRF assumptions, a single refresh promise and a bounded replay. Keep mock handlers in examples and tests only.
- Provide interactive and scripted initialization with safe repeat behavior. Keep the three requested libraries. Offer optional auth, examples, deployment and project-specific integrations without requiring external credentials. Reconcile package metadata, branding, documentation and lockfile.
- Use staged formatting, commit checks, CI gates, automated dependency updates and optional deployment. Document ownership and import boundaries.

## Testing Decisions

Test observable outcomes through public interfaces. There is no existing test suite. Introduce Vitest, Testing Library, isolated Query clients, MSW, Playwright and axe. Cover configuration, controls, HTTP failures, aborts, malformed bodies, concurrent edits, parallel 401s, failed refresh and logout. Exercise startup, search, focus restoration, reduced motion and base paths in a browser. Run the initializer in disposable fixtures and verify selected outputs, repeat runs and preservation of custom files. Run type checks, lint and available tests for each issue, plus production builds for packaging changes.

## Out of Scope

Operating a production identity service, supplying private credentials, publishing a live deployment, and provisioning third-party accounts. Project-specific services remain optional.

## Further Notes

Baseline on Windows included 1,216 formatting errors and an 830 KB stylesheet. Compare the same production build after changes. Keep the initial audit distinct from later verification results. Global animation skills are developer tooling and must not become project dependencies.
