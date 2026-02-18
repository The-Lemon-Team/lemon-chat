# Bubbles Chat — backend + DB commands

.PHONY: up down build migrate migrate-deploy studio dev install docker-up docker-down

# Copy env template if .env missing
env:
	@if [ ! -f .env ]; then cp .env.example .env && echo "Created .env from .env.example"; fi

# Install backend deps (use npm ci when package-lock.json exists)
install: env
	cd backend && (test -f package-lock.json && npm ci || npm install)

# Generate Prisma client
generate:
	cd backend && npm run prisma:generate

# Run migrations (dev; creates DB if needed)
migrate: env
	cd backend && npm run prisma:migrate

# Deploy migrations (prod / CI)
migrate-deploy: env
	cd backend && npm run prisma:migrate:deploy

# Open Prisma Studio
studio:
	cd backend && npm run prisma:studio

# Start backend in dev (expects Postgres on localhost or DATABASE_URL)
dev: env
	cd backend && npm run start:dev

# Docker: start full stack (Postgres + backend with hot-reload)
docker-up:
	docker compose up -d postgres
	$(MAKE) migrate
	docker compose up -d app

# Docker: start and follow logs
docker-up-logs:
	docker compose up

# Docker: stop all
docker-down:
	docker compose down

# One-shot: start Postgres only, then run backend locally
up: env
	docker compose up -d postgres
	$(MAKE) migrate
	@echo "Postgres is up. Run 'make dev' to start the backend."

down:
	docker compose down

# Full stack from scratch
bootstrap: env install generate
	docker compose up -d postgres
	$(MAKE) migrate
	@echo "Run 'make dev' for local backend, or 'docker compose up -d app' for backend in Docker."
