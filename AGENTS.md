# AGENTS.md

Guidance for AI coding agents working on this repository. Project history, architecture
decision records (ADR), and task skills live in [`.vibe/`](.vibe/README.md).

## Project overview

**configtracker** tracks network device configurations and the state each configuration
has on each device. It consists of:

- **Frontend** (`frontend/`): Angular 21.2, TypeScript 5.9, standalone components, Vitest tests.
- **Backend** (`backend/`): Django 6.1, Django REST Framework 3.18, Python 3.12.
- **Infra**: Dockerfile per tier (`Dockerfile-base`, `Dockerfile-frontend`, `Dockerfile-backend`)
  and Kubernetes manifests (`k8s/`) with a PostgreSQL 16 StatefulSet.

### Domain model (backend `inventory` app)

- `Device`: a tracked network device (`name`, `created`, `modified`).
- `Configuration`: a configuration payload (`configuration` text, `created`, `modified`).
- `DeviceConfiguration`: links a device to a configuration with a `state`
  (`intent`, `design`, `running`, `startup`; see `ConfigurationState`).
  Unique together on `(device, configuration, state)`.

## Repository layout

```
backend/
  configtracker/     Django project (settings, root URLs)
  inventory/         App: models, DRF api_views/api_urls, server views/urls, tests.py
frontend/src/app/
  core/services/     AlertService, DeviceService, ModalService (+ specs)
  core/layout/shell/ App shell
  pages/             dashboard, tasks, devices (+ add-wizard)
k8s/                 Kubernetes manifests (namespace, ingress, backend, frontend, postgres)
.github/workflows/   docker.yml — tests + image build/push on push to main
.vibe/               Project log, ADRs, and agent skills (see .vibe/README.md)
```

## Commands

```bash
# Backend tests (same command as CI)
cd backend && python manage.py test inventory.tests --verbosity=2

# Backend lint
cd backend && python -m flake8

# Frontend tests (Vitest via Angular CLI)
cd frontend && npm test

# Frontend production build
cd frontend && npm run build
```

## URL map (backend)

- `/admin/` — Django admin.
- `/api/inventory/` — DRF router API (`DefaultRouter(trailing_slash=False)`, **no trailing slash**):
  `devices`, `configurations`, `device-configurations`.
- `/inventory/` — server-rendered Django views (devices & configurations CRUD).

## Hard rules

1. **Never commit directly to `main`.** Create a `vibe/<slug>-<suffix>` branch and open a PR.
2. Every change must pass **both** the Python tests (`manage.py test`) and the
   frontend tests/build (`npm test`, `npm run build`).
3. **Every addition must include tests** (backend: extend `backend/inventory/tests.py`;
   frontend: `.spec.ts` next to the component/service).
4. When a component uses **Clarity icons**, declare the icons in the component **constructor**.
5. Follow **Angular 21** and **Django 6** best practices (standalone components,
   typed reactive forms, DRF viewsets/serializers, migrations kept in sync with models).

## References

- [.vibe/project-log.md](.vibe/project-log.md) — how the project was created.
- [.vibe/adr/](.vibe/adr/) — architecture decision records.
- [.vibe/skills/](.vibe/skills/) — role-based skills for backend and frontend work.
