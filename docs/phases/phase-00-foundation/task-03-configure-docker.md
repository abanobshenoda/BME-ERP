# Task P00-T03: Configure Docker Compose
Phase: phase-00-foundation | Sub-phase: sub-06-docker-compose | Status: [x] complete
Branch: feat/p00-t03-configure-docker
Goal: Set up Docker Compose with PostgreSQL, Redis, MinIO, Mailhog, and monitoring services

Depends on: P00-T02 (Monorepo structure)
Utilities used: None

Steps:
- [x] 1. Create branch `feat/p00-t03-configure-docker` from the P00-T02 workspace branch
- [x] 2. Create docker-compose.yml with services: postgres, redis, minio, mailhog, prometheus, grafana, loki
- [x] 3. Configure environment variables for each service in .env.example
- [x] 3. Add service health checks (pg_isready, redis-cli ping, MinIO readiness, plus monitoring and MailHog endpoints)
- [x] 4. Configure volume persistence (postgres_data, redis_data, minio_data)
- [x] 5. Set up network configuration for service communication
- [x] 5. Test docker compose up with: pnpm docker:up
- [x] 6. Verify all services are running with docker compose ps
- [x] 7. Verify PostgreSQL connectivity from a separate container on the app network
- [x] 7. Test Redis connectivity
- [x] 8. Test MinIO storage service and console at localhost:9001
- [x] 9. Test MailHog SMTP at 1025 and UI at 8025
- [x] 10. Commit changes and push to remote
- [x] 10. Update .env.example with all required variables

Done when: Docker Compose is fully configured with all required services, health checks passing, and all services accessible (database, Redis, MinIO console, Mailhog UI).

Notes for me: Include the .env.example file with all required variables (DATABASE_URL, JWT_SECRET, REDIS_URL, MINIO credentials, etc.). Consider adding a .dockerignore file. Test on the target OS (Linux/macOS/Windows).

---