import { CourseModule } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';

export const cloudDevopsEngineerFoundationModules: CourseModule[] = [
      {
        id: 'devops-mod-1',
        title: 'Module 1: Linux Systems, Git & DevOps Culture',
        description:
          'Operate Linux servers reliably, collaborate with Git workflows, and apply core SRE & DevOps delivery practices.',
        lessons: [
          {
            id: 'devops-linux-admin',
            title: 'Linux Administration, File Permissions & Networking',
            durationSec: 18000,
            videoUrl: VIDEOS.LINUX_FULL,
            summary:
              'Full 5+ hour Linux engineering course covering shells, systemd services, networking diagnostics, storage, users, and Bash automation.',
            objectives: [
              'Diagnose port bindings, DNS resolution, disk usage (`df -h`, `du`), and systemd logs cleanly.',
              'Manage SSH keys, sudoers, and least-privilege file permissions safely.',
              'Automate operational checks with idempotent shell scripts.',
            ],
            keyTakeaways: [
              'Check `df -ih` (inodes) alongside `df -h` (bytes) when disks report "no space left".',
              'Use `ss -tulpn` and `dig` / `curl -v` to isolate network vs application failures quickly.',
              'Run services under dedicated non-root system accounts managed by `systemd`.',
              'Enable `set -euo pipefail` in automation scripts so silent failures never continue blindly.',
            ],
            conceptNotes: [
              {
                heading: 'Rapid Linux Incident Triage Checklist',
                body: 'Inspect CPU/memory, disk capacity, open sockets, and service journal logs systematically.',
                codeSnippet: `uptime && free -h
df -h && ss -tulpn
journalctl -u api.service -n 50 --no-pager`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore Linux kernel process scheduling, namespaces, and virtual filesystems.',
                'Manage users, groups, sudo policies, and hardened SSH configurations.',
                'Inspect network interfaces, routing tables, DNS lookups, and firewall ports.',
                'Analyze CPU, memory, and disk I/O bottlenecks with top, vmstat, and iostat.',
                'Configure systemd unit files with automatic restart policies and resource limits.',
                'Read structured logs smoothly with journalctl and text-processing pipelines.',
                'Write reliable shell scripts protected by strict bash error flags.',
                'Automate routine maintenance cleanly with cron and systemd timers.',
              ],
              18000
            ),
          },
          {
            id: 'devops-git-workflows',
            title: 'Git Version Control & Team Release Branching',
            durationSec: 3600,
            videoUrl: VIDEOS.GIT_CRASH,
            summary:
              'Master Git workflows for DevOps teams: trunk-based releases, protected branches, semantic tags, and pull request automation.',
            objectives: [
              'Enforce protected `main` branches requiring green CI checks and peer review.',
              'Tag immutable release commits cleanly for traceable rollbacks.',
              'Keep secrets out of Git history with `.gitignore` and pre-commit checks.',
            ],
            keyTakeaways: [
              'Short-lived branches merged daily into `main` eliminate painful long-lived merge conflicts.',
              'Never commit `.env`, `.pem` keys, or cloud credentials—once pushed, consider them compromised.',
              'Tag releases (`v1.4.2`) so container images map 1:1 to exact Git commit SHAs.',
              'Use GitOps pull requests as the audit log for every infrastructure change.',
            ],
            conceptNotes: [
              {
                heading: 'Tagging Container Builds by Commit SHA',
                body: 'Avoid floating `:latest` tags in production—tag images with immutable commit hashes.',
                codeSnippet: `GIT_SHA=$(git rev-parse --short HEAD)
docker build -t ghcr.io/org/api:\${GIT_SHA} .`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Compare trunk-based development against long-lived release branches.',
                'Configure branch protection rules and required status checks on GitHub.',
                'Create clean atomic commits and squash noisy work-in-progress history.',
                'Tag production releases semantically and link changelogs cleanly.',
                'Prevent secret leaks early with .gitignore rules and secret scanning.',
                'Trace regressions cleanly with git bisect across commit ranges.',
                'Use pull requests to gate infrastructure-as-code plans before apply.',
                'Coordinate rapid, safe rollbacks by reverting commits cleanly.',
              ],
              3600
            ),
          },
          {
            id: 'devops-principles',
            title: 'DevOps Lifecycle, Deployment Strategies & Telemetry',
            durationSec: 7200,
            videoUrl: VIDEOS.DEVOPS_BEG,
            summary:
              'Complete DevOps engineering course covering rolling updates, blue/green deployments, canary rollouts, autoscaling, and APM metrics.',
            objectives: [
              'Contrast rolling, blue/green, and canary deployments for zero-downtime releases.',
              'Define Golden Signals (Latency, Traffic, Errors, Saturation) for actionable alerting.',
              'Decouple deployments from feature launches using feature flags.',
            ],
            keyTakeaways: [
              'Blue/green keeps two identical environments ready for instant DNS/load-balancer rollback.',
              'Canary deployments route 1–5% of traffic first to catch error spikes before 100% rollout.',
              'Alert on user-impacting SLO error budgets rather than noisy CPU spikes.',
              'Automated rollbacks protect uptime whenever health checks or p99 error rates breach thresholds.',
            ],
            conceptNotes: [
              {
                heading: 'Deployment Strategy Tradeoffs',
                body: 'Pick Rolling for cost efficiency, Blue/Green for instant rollback, or Canary for progressive verification.',
                codeSnippet: `# Canary rollout flow:
# 1. Deploy v2 alongside v1 -> route 5% traffic
# 2. Monitor 5xx error rate & p99 latency for 10m
# 3. Promote 25% -> 100% or instant abort back to v1`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand how DevOps unites development velocity with operational reliability.',
                'Compare in-place restarts against zero-downtime rolling deployments.',
                'Walk through Blue/Green infrastructure swaps and database migration compatibility.',
                'Minimize blast radius with progressive Canary traffic shifting.',
                'Measure the four Golden Signals: latency, traffic, errors, and saturation.',
                'Configure horizontal autoscaling safely using target CPU and queue-depth metrics.',
                'Write blameless postmortems focused on systemic safeguards and automated checks.',
                'Connect telemetry alerts directly to actionable runbooks.',
              ],
              7200
            ),
          },
        ],
      },
      {
        id: 'devops-mod-2',
        title: 'Module 2: Containers & Multi-Service Docker',
        description:
          'Build secure multi-stage Docker images and orchestrate local multi-container stacks cleanly.',
        lessons: [
          {
            id: 'devops-docker-full',
            title: 'Docker Images, Volumes, Networks & Multi-Stage Builds',
            durationSec: 10800,
            videoUrl: VIDEOS.DOCKER_3H,
            summary:
              'TechWorld with Nana complete 3-hour Docker course: containers, registries, layer caching, volumes, bridge networks, and multi-stage builds.',
            objectives: [
              'Author lean, non-root multi-stage Dockerfiles for compiled and Node/Python apps.',
              'Persist stateful database files cleanly across container upgrades using named volumes.',
              'Debug running containers via `docker logs`, `docker exec`, and healthcheck states.',
            ],
            keyTakeaways: [
              'Containers are ephemeral—persist database state strictly in volumes or managed services.',
              'Multi-stage builds eliminate compilers, SDKs, and build secrets from production runtime images.',
              'Never bake `.env` files into `COPY . .`—always exclude them via `.dockerignore`.',
              'Pin exact image digests or minor version tags (`node:20.18-alpine`) for reproducible builds.',
            ],
            conceptNotes: [
              {
                heading: 'Hardened Production Dockerfile',
                body: 'Drop privileges with `USER`, set healthchecks, and minimize image surface area.',
                codeSnippet: `FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY src/ ./src/
RUN useradd -m appuser && chown -R appuser /app
USER appuser
HEALTHCHECK --interval=30s --timeout=3s CMD curl -f http://localhost:8000/healthz || exit 1
CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Demystify Docker images, containers, registries, and Linux kernel isolation.',
                'Run, stop, inspect, and tail logs on containerized services.',
                'Understand image layers, copy-on-write storage, and build cache invalidation.',
                'Write crisp Dockerfiles with .dockerignore and dependency-first layering.',
                'Cut image sizes up to 80% using multi-stage builder and distroless/alpine targets.',
                'Attach persistent named volumes and bind mounts for data and local dev.',
                'Connect multi-container apps over custom Docker DNS bridge networks.',
                'Push verified, vulnerability-scanned images to private container registries.',
              ],
              10800
            ),
          },
          {
            id: 'devops-docker-compose',
            title: 'Multi-Container Stacks with Docker Compose',
            durationSec: 2100,
            videoUrl: VIDEOS.DOCKER_COMPOSE,
            summary:
              'Define reproducible multi-service application stacks (web + API + PostgreSQL + Redis) declaratively with Docker Compose and health checks.',
            objectives: [
              'Wire service discovery by container service name (`postgres:5432`, `redis:6379`).',
              'Gate API startup on real database readiness using `depends_on` + `condition: service_healthy`.',
              'Manage local environment variables and persistent volumes cleanly.',
            ],
            keyTakeaways: [
              '`depends_on` alone only waits for container start—pair with `healthcheck` + `service_healthy`.',
              'Containers on the same Compose network resolve each other directly by service name.',
              'Keep local development compose overrides separate from production deployment manifests.',
              'Set memory limits and restart policies so crashing workers recover cleanly.',
            ],
            conceptNotes: [
              {
                heading: 'Health-Gated Docker Compose Service',
                body: 'Wait until PostgreSQL actually accepts queries before starting the API server.',
                codeSnippet: `services:
  db:
    image: postgres:16-alpine
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 5
  api:
    build: .
    depends_on:
      db:
        condition: service_healthy`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Replace fragile long docker run commands with declarative compose.yaml files.',
                'Define web, API, PostgreSQL, and Redis services cleanly in one stack.',
                'Use Docker Compose internal DNS to connect services by hostname.',
                'Configure pg_isready healthchecks with condition: service_healthy.',
                'Mount named volumes for persistent local databases and source hot-reloading.',
                'Inject configuration safely via env_file without committing production secrets.',
                'Inspect aggregated service logs and tear down clean test environments.',
                'Bridge local Compose workflows cleanly into Kubernetes manifests.',
              ],
              2100
            ),
          },
        ],
      },
];
