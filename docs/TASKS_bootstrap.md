# Tasks: Bootstrap del Proyecto + Endpoint `/health`

## Fase 1: Setup / Fundacional

* [ ] **[Setup]** Crear `.gitignore` en la raíz (`node_modules/`, `.venv/`, `__pycache__/`, `.env`, `.direnv/`, `.next/`).
* [ ] **[Setup]** Crear `.tool-versions` en la raíz con las versiones de Node.js y Python, y ejecutar `asdf install`.
* [ ] **[Setup]** Crear `.envrc` en la raíz con las variables de entorno (`POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `DATABASE_URL`, `FLASK_APP`) y ejecutar `direnv allow`.
* [ ] **[Setup]** Crear `docker-compose.yml` en la raíz con el servicio PostgreSQL (imagen, puerto, volumen y credenciales desde entorno).
* [ ] **[Setup]** Levantar la BD con `docker compose up -d` y verificar que el contenedor de Postgres está saludable.
* [ ] **[Setup]** Inicializar el backend con `uv`: crear `backend/pyproject.toml` con dependencias (`flask`, `sqlalchemy`, `alembic`, `psycopg`, `pytest`).
* [ ] **[Setup]** Inicializar el frontend con `yarn`: crear el proyecto Next.js en `frontend/` (App Router + TypeScript + Tailwind).

---

## Fase 2: Historia 1 - "Como desarrollador, quiero levantar la API con un `/health` que verifique API + BD" (MVP)

* [ ] **[Historia 1 - Backend]** Crear `backend/app/config.py` que componga `DATABASE_URL` desde variables de entorno.
* [ ] **[Historia 1 - Backend]** Crear `backend/app/extensions.py` con la instancia de SQLAlchemy (`db`).
* [ ] **[Historia 1 - Backend]** Crear el Blueprint `health_bp` en `backend/app/routes/health.py` con `GET /api/health` (chequeo de API + ping de BD vía `SELECT 1`, respuesta JSON estructurada, `200`/`503`).
* [ ] **[Historia 1 - Backend]** Crear `backend/app/__init__.py` con el app factory `create_app()` que registra el Blueprint e inicializa SQLAlchemy.
* [ ] **[Historia 1 - Backend]** Inicializar Alembic: crear `backend/alembic.ini` y `backend/migrations/env.py` (sin migraciones de negocio aún).
* [ ] **[Historia 1 - Backend]** Crear `backend/tests/conftest.py` (fixture de app de test) y `backend/tests/test_health.py` (test del endpoint en estado OK).
* [ ] **[Historia 1 - Verificación]** Levantar la API con `uv run flask run` y comprobar que `GET /api/health` devuelve `200` con todos los componentes en `ok`.

---

## Fase 3: Historia 2 - "Como desarrollador, quiero una página que consuma `/health` y muestre el estado de la cadena completa"

* [ ] **[Historia 2 - Frontend]** Configurar `frontend/next.config.ts` con `rewrites()` para redirigir `/api/*` al backend Flask (evita CORS).
* [ ] **[Historia 2 - Frontend]** Crear `frontend/app/layout.tsx` y `frontend/app/globals.css` (layout base + directivas de Tailwind).
* [ ] **[Historia 2 - Frontend]** Crear `frontend/app/page.tsx` como Client Component que hace fetch a `/api/health`, renderiza el estado por componente y tiene un botón "re-check".
* [ ] **[Historia 2 - Verificación]** Levantar el frontend con `yarn dev` y comprobar que la página muestra `api` y `database` en `ok` (prueba navegador → Next → Flask → Postgres).
