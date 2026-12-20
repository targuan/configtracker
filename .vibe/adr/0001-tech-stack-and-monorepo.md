# ADR 0001: Tech stack and monorepo layout

- **Status:** accepted
- **Context:** The project needs a frontend to manage network device configurations
  and a backend to persist them, deployed as containers on Kubernetes.
- **Decision:**
  - Monorepo with `frontend/` (Angular 21.2, TypeScript 5.9, Vitest) and
    `backend/` (Django 6.1, Django REST Framework 3.18, Python 3.12).
  - One Docker image per tier, all based on `Dockerfile-base`.
  - Deployment through `k8s/` manifests, including a PostgreSQL 16 StatefulSet;
    local development defaults to the Django SQLite database.
- **Consequences:**
  - Shared CI (`.github/workflows/docker.yml`) tests the backend then builds and
    pushes the three images to `ghcr.io` on every push to `main`.
  - Frontend and backend evolve independently but are released together.
- **References:** [project-log.md](../project-log.md), [../../AGENTS.md](../../AGENTS.md)
