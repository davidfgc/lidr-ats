# CLAUDE.md

Instructions for Claude Code when working in this project.

## Tech Stack

See [docs/TECH_STACK.md](docs/TECH_STACK.md) for full decisions and rationale.

| Layer | Technology |
|---|---|
| Frontend | Next.js (App Router), React, Tailwind CSS, shadcn/ui |
| Backend | Python, Flask, RESTful API |
| Database | PostgreSQL (Docker) |
| ORM / Migrations | SQLAlchemy, Alembic |
| Package managers | yarn (frontend), uv (backend) |
| Runtime versions | asdf (`.tool-versions`) |
| Dev tooling | Docker Compose, direnv, git |
| Testing | pytest (backend) |

## Project Structure

```
project/
├── frontend/          # Next.js app
├── backend/           # Flask app
│   ├── app/
│   ├── tests/
│   └── pyproject.toml
├── docker-compose.yml
├── .tool-versions     # asdf: Node & Python versions
├── .envrc
└── .gitignore
```

## Conventions

### Frontend
- Use the App Router (`app/` directory), not `pages/`
- Use Tailwind utility classes; avoid inline styles
- Use shadcn/ui components before writing custom ones
- TypeScript for all files

### Backend
- Follow RESTful conventions for route naming
- Use SQLAlchemy models for all DB access; no raw SQL unless necessary
- All DB schema changes via Alembic migrations — never edit tables manually
- Use Flask Blueprints to organize routes by domain

### General
- No auth implemented yet — do not add auth-related code unless asked
- Keep it simple: no Celery, Redis, or queues unless explicitly requested
- Environment variables via `.envrc` + direnv; never hardcode secrets
- Runtime versions (Node, Python) are pinned in `.tool-versions` via asdf — update that file when bumping a version

## Common Commands

### Frontend
```bash
yarn dev          # start dev server
yarn build        # production build
yarn lint         # lint
```

### Backend
```bash
uv run flask run                        # start dev server
uv run pytest                           # run tests
uv run alembic upgrade head             # apply migrations
uv run alembic revision --autogenerate -m "description"  # new migration
```

### Docker
```bash
docker compose up -d        # start Postgres
docker compose down         # stop
```
