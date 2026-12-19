# Working in this starter

- Use Node 24, npm and the committed lockfile. Keep LF endings. Install with npm ci.
- Keep providers and router construction in src/app. Route files delegate rendering to modules. Do not edit the generated route tree. Run Vite after changing routes.
- Keep feature-specific hooks, schemas and styles beside the module. Put reusable primitives in components and shared hooks in hooks. Shared library code must not import a feature or service.
- Use CSS Modules, semantic tokens and Base UI. Preserve visible focus, keyboard navigation and reduced motion. Let React Compiler handle ordinary memoization.
- Validate public configuration with the shared schema. Route HTTP calls through the transport, validate server payloads and forward cancellation signals. Keep stable query keys beside services. Read docs/integration.md before changing sessions.
- Test behavior through public interfaces. Use isolated Query clients, MSW handlers and role-based assertions. Add browser coverage for user flows.
- Run npm run tsc, npm run lint, npm test, npm run unused and npm run build. Check npm run size and npm run e2e after UI or deployment changes. Keep changes narrow and document new environment settings.

## Accessibility

Read docs/accessibility.md for UI changes. Prefer native semantics and Base UI primitives. Keep visible labels, keyboard navigation, focus restoration and light and dark contrast covered. Test normal, disabled, busy, error and empty states. Add Playwright and axe coverage and review incomplete results. Do not suppress a rule to make a test pass.
