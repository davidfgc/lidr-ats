# Tech Stack Decisions

Decisions made at project start for this MVP. Update this file when the stack changes.

## Frontend

| Tool | Choice | Reason |
|---|---|---|
| Framework | Next.js (App Router) | Full-stack capable, file-based routing, good DX |
| UI library | React | Included with Next.js |
| Styling | Tailwind CSS | Utility-first, fast to build with, no context switching |
| Components | shadcn/ui | Prebuilt accessible components on top of Tailwind; avoids reinventing common UI |
| Package manager | yarn | User preference |
| Language | TypeScript | Type safety catches bugs early, better AI code generation |

## Backend

| Tool | Choice | Reason |
|---|---|---|
| Language | Python | User preference |
| Framework | Flask | Lightweight, minimal, easy to structure for an MVP |
| API style | RESTful | Simple, well-understood, easy to consume from frontend |
| Package manager | uv | Fast modern Python tooling; replaces pip + venv |
| ORM | SQLAlchemy | Standard Python ORM; integrates cleanly with Flask |
| Migrations | Alembic | Works with SQLAlchemy; allows versioned schema changes |
| Testing | pytest | Standard Python testing framework |

## Database

| Tool | Choice | Reason |
|---|---|---|
| Database | PostgreSQL | Reliable, feature-rich, good default for any MVP |
| Runtime | Docker | No local install required; easy to reset/share |
| Orchestration | Docker Compose | One command to start the full dev environment |

## Dev Tooling

| Tool | Choice | Reason |
|---|---|---|
| Runtime versions | asdf (`.tool-versions`) | One manager pins Node.js and Python versions per project; consistent across machines |
| Env management | direnv + `.envrc` | Automatic env var loading per directory |
| Version control | git | Standard |

Node.js and Python versions are declared in a single root `.tool-versions` file. `uv` and `yarn` manage dependencies; asdf only manages the language runtimes underneath them.

## Deferred Decisions

These were explicitly excluded for now to keep the MVP simple:

- **Authentication** — not required yet
- **Task queues** — no Celery or Redis until needed
- **Caching** — no Redis caching layer yet
- **External storage** — no S3/object storage yet
- **Deployment** — not decided yet
