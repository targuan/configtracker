# Project creation log

How **configtracker** was created. Append new entries at the bottom; oldest first.

## 1. Frontend scaffold (Angular 21)

- Generated with **Angular CLI 21.2.9** (`ng new`, standalone components by default).
- Stack: Angular 21.2, TypeScript 5.9, tests with **Vitest** via `ng test`.
- App architecture:
  - `core/services/` — `AlertService`, `DeviceService`, `ModalService`.
  - `core/layout/shell/` — application shell.
  - `pages/` — `dashboard`, `tasks`, `devices` (with an `add-wizard` stepper).

## 2. Backend scaffold (Django 6)

- Created with `django-admin startproject` using **Django 6.1.1** + **djangorestframework 3.18.1**.
- Single app: **`inventory`** with the domain model:
  - `Device` — tracked network device.
  - `Configuration` — configuration payload.
  - `DeviceConfiguration` — device ↔ configuration link with a `state`
    (`intent`, `design`, `running`, `startup`).
- Two access layers:
  - **REST API** via DRF viewsets + `DefaultRouter(trailing_slash=False)` under `/api/inventory/`.
  - **Server-rendered CRUD views** under `/inventory/`.
- Tests consolidated in `backend/inventory/tests.py` (CRUD coverage for all models,
  including device deletion).

## 3. Containerization

- `Dockerfile-base` — shared base image.
- `Dockerfile-frontend` — Angular build + nginx.
- `Dockerfile-backend` — Django application image.

## 4. Kubernetes manifests

- `k8s/` — `namespace`, `ingress`, `backend`, `frontend`, and `postgres`
  (PostgreSQL 16 Alpine StatefulSet with persistent volume claim).

## 5. CI

- `.github/workflows/docker.yml` — on push to `main`:
  1. Installs backend dependencies.
  2. Runs the Django tests (`manage.py test inventory.tests`).
  3. Builds and pushes `base`, `frontend`, and `backend` images to `ghcr.io`.

## 6. Repository rules for agents

- No direct commits to `main` — work happens on `vibe/` branches via pull requests.
- All changes must pass both Python and npm tests; every addition includes tests.
- Clarity icons are declared in component constructors.
- Code must follow Angular 21 and Django 6 best practices.
