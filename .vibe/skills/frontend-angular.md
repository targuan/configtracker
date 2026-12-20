# Skill: frontend (Angular 21)

Conventions and commands for working on `frontend/`.

## Stack

- Angular 21.2, TypeScript 5.9, standalone components, **Vitest** via `ng test`.

## Commands

```bash
cd frontend
npm test          # unit tests (Vitest)
npm run build     # production build
npm start         # dev server (ng serve)
```

## Conventions

- Standalone components; pages in `src/app/pages/` (`dashboard`, `tasks`,
  `devices` with `add-wizard`), shared services in `src/app/core/services/`
  (`alert`, `device`, `modal`), shell in `src/app/core/layout/shell/`.
- `DeviceService` talks to the REST API exposed by the backend under
  `/api/inventory/` (no trailing slash, see ADR 0002).
- **When a component uses Clarity icons, declare the icons in the component
  constructor.**
- **Every component/service addition must include a `.spec.ts`** next to it and
  `npm test` + `npm run build` must pass before opening a PR.
- Follow Angular 21 best practices; never commit directly to `main`.
