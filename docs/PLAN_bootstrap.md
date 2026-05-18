# Plan: Bootstrap del Proyecto + Endpoint `/health`

**Spec de Referencia**: Scaffolding del MVP desde cero — levantar frontend, API y BD, con un endpoint `GET /api/health` que verifica los 3 componentes de la cadena. Sin funcionalidad de negocio aún.

## Contexto Técnico (Stack)

* **Lenguaje/Framework**:
  * Frontend — Next.js (App Router) + React + TypeScript + Tailwind + shadcn/ui · `yarn`
  * Backend — Python + Flask (RESTful) · `uv`
* **Base de Datos**: PostgreSQL en Docker · SQLAlchemy (ORM) + Alembic (migraciones)
* **Consideraciones**:
  * Sin autenticación (decisión diferida en `docs/TECH_STACK.md`).
  * Sin colas/caché (sin Celery ni Redis).
  * Config por variables de entorno vía `.envrc` + direnv — sin secretos hardcodeados.
  * Versiones de runtime (Node.js, Python) fijadas con asdf en `.tool-versions` en la raíz.
  * Es un esqueleto: aún no hay modelos de dominio ni migraciones con tablas reales.

## Decisiones de Diseño Técnico

1. **Estructura monorepo**: `backend/` y `frontend/` en la raíz, según `CLAUDE.md`. `docker-compose.yml` orquesta **solo Postgres** en esta fase; backend y frontend se levantan localmente (`uv run` / `yarn dev`) para iterar rápido. Dockerizarlos se difiere.

2. **Endpoint `GET /api/health`**: vive en un Flask Blueprint (`health_bp`), aislado del resto de rutas. Devuelve JSON estructurado por componente y código HTTP semántico: **`200`** si todo OK, **`503`** si algún componente falla.

   ```json
   {
     "status": "ok" | "degraded",
     "components": {
       "api":      { "status": "ok" },
       "database": { "status": "ok" | "error", "detail": "..." }
     }
   }
   ```

3. **Chequeo de BD sin modelos**: el health hace `SELECT 1` vía SQLAlchemy (`db.session.execute(text("SELECT 1"))`). No depende de tablas de dominio. Alembic se inicializa con su `env.py` listo, pero **sin migraciones de negocio** todavía.

4. **Frontend como verificador de la cadena**: una única página (App Router) hace fetch a `/api/health` y renderiza el estado de cada componente. El navegador llegando a esa página prueba la cadena completa: **navegador → Next.js → Flask → Postgres**.

5. **Evitar CORS con un proxy de Next.js**: en lugar de `flask-cors`, se usa `rewrites()` en `next.config.ts` para redirigir `/api/*` al backend Flask. El frontend siempre llama a rutas relativas — más simple y sin configuración de CORS.

6. **Config centralizada por entorno**: `app/config.py` compone `DATABASE_URL` desde variables de entorno definidas en `.envrc`. Mismo origen de verdad para la app Flask y para Alembic.

## Estructura de Archivos Propuesta

```
ats/
├── docker-compose.yml              <-- NUEVO (servicio Postgres)
├── .tool-versions                  <-- NUEVO (versiones Node/Python, asdf)
├── .envrc                          <-- NUEVO (vars de entorno, direnv)
├── .gitignore                      <-- NUEVO
│
├── backend/
│   ├── pyproject.toml              <-- NUEVO (deps gestionadas por uv)
│   ├── alembic.ini                 <-- NUEVO (config Alembic)
│   ├── app/
│   │   ├── __init__.py             <-- NUEVO (app factory: create_app)
│   │   ├── config.py               <-- NUEVO (config desde entorno)
│   │   ├── extensions.py           <-- NUEVO (instancia SQLAlchemy)
│   │   └── routes/
│   │       ├── __init__.py         <-- NUEVO
│   │       └── health.py           <-- NUEVO (Blueprint /api/health)
│   ├── migrations/
│   │   └── env.py                  <-- NUEVO (entorno Alembic)
│   └── tests/
│       ├── conftest.py             <-- NUEVO (fixtures pytest)
│       └── test_health.py          <-- NUEVO (test del endpoint)
│
└── frontend/
    ├── package.json                <-- NUEVO
    ├── next.config.ts              <-- NUEVO (rewrites /api/* → Flask)
    ├── tsconfig.json               <-- NUEVO
    ├── tailwind.config.ts          <-- NUEVO
    └── app/
        ├── layout.tsx              <-- NUEVO
        ├── globals.css             <-- NUEVO
        └── page.tsx                <-- NUEVO (consume y muestra /health)
```

## Notas del Tech Lead

* **`shadcn/ui` no se usa en esta fase.** Su `init` se hará cuando exista UI real; para mostrar el estado del health basta con Tailwind.
* **Decisión abierta**: el fetch a `/health` desde el frontend se hará en un **Client Component** con botón "re-check", para poder re-verificar la cadena sin recargar mientras se monta el entorno.
