# Skill: backend (Django 6 + DRF)

Conventions and commands for working on `backend/`.

## Stack

- Django 6.1.1, Django REST Framework 3.18.1, Python 3.12, flake8.
- Project package: `backend/configtracker/`; app: `backend/inventory/`.

## Commands

```bash
cd backend
python manage.py test inventory.tests --verbosity=2   # tests (as CI)
python manage.py test                                  # all tests
python -m flake8                                       # lint
python manage.py makemigrations                        # after model changes
```

## Conventions

- Domain models live in `inventory/models.py` (`Device`, `Configuration`,
  `DeviceConfiguration` with `ConfigurationState`).
- REST API: viewsets in `inventory/api_views.py`, serializers in
  `inventory/serializers.py`, routes in `inventory/api_urls.py`
  (`DefaultRouter(trailing_slash=False)` — no trailing slash, see ADR 0002).
- Server-rendered CRUD views: `inventory/views.py` + `inventory/urls.py` under `/inventory/`.
- **Every change must add or update tests in `inventory/tests.py`** and pass
  `python manage.py test` before opening a PR.
- Keep migrations in sync with models; never edit migrations by hand.
- Follow Django 6 best practices; never commit directly to `main`.
