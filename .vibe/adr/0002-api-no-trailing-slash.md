# ADR 0002: REST API without trailing slash

- **Status:** accepted
- **Context:** The DRF router under `/api/inventory/` was initially exposing URLs
  with a trailing slash, which caused redundant redirects and broke strict clients.
- **Decision:** Use `DefaultRouter(trailing_slash=False)` in
  `backend/inventory/api_urls.py`, so endpoints are served without a trailing slash:
  - `/api/inventory/devices`
  - `/api/inventory/configurations`
  - `/api/inventory/device-configurations`
- **Consequences:**
  - API clients must call URLs **without** a trailing slash.
  - The server-rendered views under `/inventory/` keep their Django-style
    trailing-slash URLs; the two URL spaces are independent.
- **References:** `backend/inventory/api_urls.py`, [project-log.md](../project-log.md)
