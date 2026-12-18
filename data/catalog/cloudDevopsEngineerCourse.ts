import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';
import { cloudDevopsEngineerFoundationModules } from './cloudDevopsEngineerFoundationModules';

export const cloudDevopsEngineerCourse: Course = {
    id: 'cloud-devops-engineer',
    title: 'Cloud & DevOps Engineer',
    subtitle:
      'Complete Cloud & DevOps roadmap: Linux & Git, Docker & Compose, Kubernetes Orchestration, AWS Cloud, Terraform IaC & GitHub Actions CI/CD.',
    description:
      'Master modern cloud infrastructure, containers, and automated delivery pipelines. This four-module Cloud & DevOps Engineer roadmap takes you from Linux administration and DevOps workflows through production Docker containers, Kubernetes orchestration, AWS Cloud architecture, Terraform Infrastructure as Code, and GitHub Actions CI/CD.',
    category: 'System Design',
    level: 'Intermediate',
    rating: 4.9,
    enrolledCount: 41600,
    durationMinutes: 2790,
    updatedAt: '2026-10-21',
    coverGradient: 'from-cyan-950 via-slate-900 to-emerald-950',
    coverAccent: '#22D3EE',
    coverMotif: 'container-cluster',
    instructor: {
      name: 'Carlos Mendez',
      role: 'Principal Platform & SRE Lead',
      company: 'KubeGrid Cloud',
      bio: 'Operated multi-cluster Kubernetes infrastructure, Terraform landing zones, and zero-downtime GitOps CI/CD pipelines.',
      initials: 'CM',
      coursesCount: 3,
      studentsCount: 54700,
    },
    modules: [
      ...cloudDevopsEngineerFoundationModules,
      {
        id: 'devops-mod-3',
        title: 'Module 3: Kubernetes Orchestration & Cluster Operations',
        description:
          'Run resilient distributed workloads on Kubernetes using Pods, Deployments, Services, Ingress, ConfigMaps, and Probes.',
        lessons: [
          {
            id: 'devops-k8s-full',
            title: 'Kubernetes Architecture — Pods, Services, Ingress & Helm',
            durationSec: 14400,
            videoUrl: VIDEOS.K8S_4H,
            summary:
              'TechWorld with Nana complete 4-hour Kubernetes course covering control plane nodes, Pods, Deployments, Services, Ingress routing, ConfigMaps, Secrets, and StatefulSets.',
            objectives: [
              'Distinguish Pods, ReplicaSets, Deployments, Services, and Ingress controllers.',
              'Inject non-sensitive config via ConfigMaps and credentials cleanly via Secrets/external vaults.',
              'Configure rolling-update `maxUnavailable` and `readinessProbe` for zero-downtime rollouts.',
            ],
            keyTakeaways: [
              'Never treat individual Pods as durable—declare `Deployments` so crashed Pods auto-reschedule.',
              'Set `readinessProbe` (gates Service traffic) separately from `livenessProbe` (triggers Pod restart).',
              'Always specify CPU/memory `requests` and `limits` so noisy Pods cannot starve nodes.',
              'Remember Kubernetes `Secrets` are base64-encoded by default—encrypt etcd at rest or use KMS.',
            ],
            conceptNotes: [
              {
                heading: 'Zero-Downtime Deployment Probes & Resources',
                body: 'Pair `readinessProbe` with `resources` and `PodDisruptionBudget` to eliminate dropped requests.',
                codeSnippet: `readinessProbe:
  httpGet: { path: /readyz, port: 8080 }
  initialDelaySeconds: 5
  periodSeconds: 5
resources:
  requests: { cpu: "100m", memory: "128Mi" }
  limits: { cpu: "500m", memory: "512Mi" }`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore Kubernetes Control Plane components: API Server, etcd, Scheduler, and Controller Manager.',
                'Trace kubelet and container runtime execution on Worker Nodes.',
                'Write declarative YAML manifests for Pods, ReplicaSets, and Deployments.',
                'Expose internal and external endpoints via ClusterIP, LoadBalancer, and Ingress.',
                'Separate environment config and credentials using ConfigMaps and Secrets.',
                'Configure liveness, readiness, and startup probes for safe zero-downtime rollouts.',
                'Manage stateful workloads with PersistentVolumeClaims and StatefulSets.',
                'Package multi-environment manifests cleanly with Helm charts and namespaces.',
              ],
              14400
            ),
          },
          {
            id: 'devops-docker-k8s-lab',
            title: 'End-to-End Docker & Kubernetes Production Lab',
            durationSec: 7200,
            videoUrl: VIDEOS.DOCKER_K8S,
            summary:
              'Practical hands-on lab taking containerized applications from local builds through Kubernetes cluster scheduling, scaling, and rolling upgrades.',
            objectives: [
              'Deploy multi-replica stateless services with Horizontal Pod Autoscaler (HPA) rules.',
              'Inspect CrashLoopBackOff, ImagePullBackOff, and Pending Pod events with `kubectl describe`.',
              'Execute safe rollouts and instant `kubectl rollout undo` recovery.',
            ],
            keyTakeaways: [
              '`kubectl describe pod` and `kubectl logs --previous` immediately reveal CrashLoopBackOff root causes.',
              'Ensure database schema migrations stay backward-compatible during rolling pod updates.',
              'Horizontal Pod Autoscalers rely on accurate `resources.requests` to compute utilization.',
              'Practice rollback drills before real production outages occur.',
            ],
            conceptNotes: [
              {
                heading: 'Essential Kubectl Debugging Commands',
                body: 'Inspect Pod scheduling events and previous crashed container logs rapidly.',
                codeSnippet: `kubectl get pods -A
kubectl describe pod api-7f9b8c -n prod
kubectl logs api-7f9b8c -n prod --previous
kubectl rollout undo deployment/api -n prod`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Package an API and frontend cleanly into versioned container images.',
                'Spin up a local Kubernetes cluster and verify kubectl context safety.',
                'Apply Deployment and Service manifests declaratively.',
                'Debug ImagePullBackOff, OOMKilled, and CrashLoopBackOff failures systematically.',
                'Scale replica counts dynamically using Horizontal Pod Autoscaling.',
                'Perform a live rolling image upgrade while monitoring zero-drop HTTP checks.',
                'Trigger an intentional bad release and execute kubectl rollout undo.',
                'Harden namespaces using RBAC roles and network policies.',
              ],
              7200
            ),
          },
        ],
      },
      {
        id: 'devops-mod-4',
        title: 'Module 4: AWS Cloud, Terraform IaC & CI/CD Pipelines',
        description:
          'Architect secure cloud environments on AWS, codify infrastructure in Terraform, and automate CI/CD with GitHub Actions.',
        lessons: [
          {
            id: 'devops-aws-cloud',
            title: 'AWS Cloud Practitioner — IAM, VPC, EC2, S3 & Serverless',
            durationSec: 25200,
            videoUrl: VIDEOS.AWS_CCP,
            summary:
              'Comprehensive AWS Cloud certification course covering IAM least privilege, VPC subnets/routing, EC2, S3 object storage, RDS, Lambda, and cloud cost governance.',
            objectives: [
              'Design least-privilege IAM roles and policies instead of long-lived root/admin keys.',
              'Isolate public load balancers from private database subnets inside custom VPCs.',
              'Select compute and storage tiers (EC2, ECS/EKS, Lambda, S3, RDS) cleanly by workload.',
            ],
            keyTakeaways: [
              'Never use the AWS root account for daily work—enable MFA and delegate short-lived IAM roles.',
              'Keep databases and internal workers in private VPC subnets with zero public IP assignment.',
              'Block public S3 bucket access by default and serve private objects via signed URLs or CloudFront.',
              'Set CloudWatch billing alarms and tag resources by team/environment for cost control.',
            ],
            conceptNotes: [
              {
                heading: 'Least-Privilege S3 Read IAM Policy',
                body: 'Scope permissions to explicit actions and bucket ARNs rather than `*` wildcards.',
                codeSnippet: `{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject"],
    "Resource": "arn:aws:s3:::kestrel-course-assets/*"
  }]
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand AWS global infrastructure: Regions, Availability Zones, and Edge Locations.',
                'Secure cloud accounts with IAM users, groups, roles, MFA, and least-privilege policies.',
                'Architect VPC networking: CIDR blocks, public/private subnets, NAT gateways, and Security Groups.',
                'Provision scalable compute across EC2 Auto Scaling Groups, Containers, and AWS Lambda.',
                'Store durable unstructured files cleanly in S3 with lifecycle rules and encryption.',
                'Manage relational databases with Multi-AZ RDS and automated point-in-time backups.',
                'Monitor applications and billing thresholds using CloudWatch and CloudTrail audits.',
                'Apply Well-Architected best practices across security, reliability, and cost.',
              ],
              25200
            ),
          },
          {
            id: 'devops-terraform-iac',
            title: 'Terraform Infrastructure as Code & Remote State',
            durationSec: 9000,
            videoUrl: VIDEOS.TERRAFORM_FULL,
            summary:
              'Complete Terraform IaC course: HCL resources, remote encrypted state locking, reusable modules, `terraform plan` safety, and multi-environment drift prevention.',
            objectives: [
              'Store Terraform state remotely with state locking instead of local laptop files.',
              'Review `terraform plan` diffs carefully to catch destructive replacements before `apply`.',
              'Compose reusable Terraform modules cleanly across dev, staging, and production.',
            ],
            keyTakeaways: [
              'Never commit `terraform.tfstate` to Git—it often contains sensitive credentials and secrets.',
              'Use remote state backends with locking so two engineers never corrupt state concurrently.',
              'Watch for `-/+ destroy and then create replacement` in `terraform plan` on stateful databases.',
              'Use `prevent_destroy` lifecycle rules on production databases and S3 buckets.',
            ],
            conceptNotes: [
              {
                heading: 'Protected Stateful Resource Lifecycle',
                body: 'Guard production storage against accidental deletion in Terraform HCL.',
                codeSnippet: `resource "aws_db_instance" "primary" {
  identifier = "kestrel-prod-db"
  engine     = "postgres"
  lifecycle {
    prevent_destroy = true
  }
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand declarative Infrastructure as Code vs brittle manual console clicks.',
                'Write HCL providers, resources, data sources, input variables, and outputs.',
                'Inspect Terraform dependency graphs and state-tracking mechanics.',
                'Configure encrypted remote backends with state locking for team collaboration.',
                'Read terraform plan diffs carefully to avoid accidental database replacements.',
                'Refactor repeated VPC and cluster blocks into clean versioned modules.',
                'Manage dev, staging, and prod cleanly with isolated state files.',
                'Run automated plan checks inside pull request CI workflows.',
              ],
              9000
            ),
          },
          {
            id: 'devops-github-actions',
            title: 'Automated CI/CD Pipelines with GitHub Actions',
            durationSec: 14400,
            videoUrl: VIDEOS.GH_ACTIONS,
            summary:
              'Complete GitHub Actions certification course covering YAML workflows, matrix testing, caching, OIDC keyless cloud auth, and protected production deployments.',
            objectives: [
              'Build fast CI workflows running lint, typecheck, unit tests, and container builds in parallel.',
              'Authenticate to AWS/GCP cleanly using short-lived OIDC tokens rather than static secrets.',
              'Gate production deployments behind manual environment approvals and pinned action SHAs.',
            ],
            keyTakeaways: [
              'Pin third-party GitHub Actions to full commit SHAs (not mutable `@v4` tags) for supply-chain safety.',
              'Use OIDC federation instead of copying long-lived IAM access keys into repository secrets.',
              'Apply least-privilege `permissions:` blocks at the workflow level (`contents: read`).',
              'Cache `node_modules` / pip wheels cleanly by lockfile hash to keep CI feedback under 2 minutes.',
            ],
            conceptNotes: [
              {
                heading: 'Least-Privilege CI Build & Test Workflow',
                body: 'Restrict `GITHUB_TOKEN` permissions and cache dependencies cleanly by lockfile hash.',
                codeSnippet: `name: CI
on: [push, pull_request]
permissions:
  contents: read
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci && npm run lint && npm run build`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand GitHub Actions triggers, runners, jobs, steps, and artifacts.',
                'Run linting, typechecking, unit tests, and build verification on every pull request.',
                'Speed up pipelines dramatically with dependency caching and job matrices.',
                'Lock down GITHUB_TOKEN permissions and pin third-party actions safely.',
                'Authenticate deployments using short-lived OIDC federation instead of static keys.',
                'Build and push Docker images securely to container registries.',
                'Configure staging and production environments with manual approval gates.',
                'Monitor deployment runs and automate instant rollback workflows.',
              ],
              14400
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-cloud-devops',
        title: 'Cloud & DevOps Engineer Mastery Quiz',
        description:
          'Verify mastery across Linux, Docker multi-stage builds, Kubernetes probes, AWS IAM/VPC, Terraform state, and GitHub Actions CI/CD.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-devops-1',
            type: 'multiple-choice',
            prompt: 'Why does Kubernetes distinguish `readinessProbe` from `livenessProbe`?',
            options: [
              { id: 'a', text: '`readinessProbe` pauses Service traffic to warming/overloaded Pods; `livenessProbe` restarts stuck Pods' },
              { id: 'b', text: '`livenessProbe` deletes PersistentVolumes automatically' },
              { id: 'c', text: '`readinessProbe` only runs on GitHub Actions' },
              { id: 'd', text: 'Both probes do the exact same thing' },
            ],
            correctOptionId: 'a',
            explanation:
              'Separating readiness from liveness avoids restarting temporarily busy Pods while shielding users from unready instances.',
          },
          {
            id: 'q-devops-2',
            type: 'multi-select',
            prompt: 'Which practices secure Docker, Terraform, and CI/CD infrastructure? (Select all that apply)',
            options: [
              { id: 'a', text: 'Storing Terraform state in an encrypted, locked remote backend rather than Git' },
              { id: 'b', text: 'Running production containers as a non-root `USER` with `.dockerignore` excluding `.env`' },
              { id: 'c', text: 'Using short-lived OIDC federation in GitHub Actions instead of static cloud keys' },
              { id: 'd', text: 'Deploying production apps using floating `:latest` Docker tags' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Remote locked state, non-root containers, and OIDC auth harden production; `:latest` tags break deterministic rollbacks.',
          },
          {
            id: 'q-devops-3',
            type: 'drag-to-order',
            prompt: 'Order the safe Canary deployment rollout sequence:',
            items: [
              { id: 'do-3', text: 'Shift 100% traffic cleanly (or roll back instantly to v1 on errors)' },
              { id: 'do-1', text: 'Deploy v2 Pods alongside v1 and route 5% canary traffic' },
              { id: 'do-2', text: 'Monitor 5xx error rates, p99 latency, and readiness probes' },
            ],
            correctOrder: ['do-1', 'do-2', 'do-3'],
            explanation:
              'Exposing a small canary percentage and checking Golden Signals catches bad releases before full promotion.',
          },
          {
            id: 'q-devops-4',
            type: 'multiple-choice',
            prompt: 'In Docker Compose, how do you prevent an API container from booting before PostgreSQL accepts connections?',
            options: [
              { id: 'a', text: 'Pair a PostgreSQL `pg_isready` `healthcheck` with `depends_on` `condition: service_healthy`' },
              { id: 'b', text: 'Use `depends_on` with no healthcheck' },
              { id: 'c', text: 'Mount `/etc/passwd` as a volume' },
              { id: 'd', text: 'Remove the database port' },
            ],
            correctOptionId: 'a',
            explanation:
              '`depends_on` alone only waits for process start; `condition: service_healthy` waits until the DB passes readiness checks.',
          },
          {
            id: 'q-devops-5',
            type: 'multiple-choice',
            prompt: 'Where should production RDS/PostgreSQL databases live inside an AWS VPC?',
            options: [
              { id: 'a', text: 'Inside private subnets with no public IP, accessible only from app Security Groups' },
              { id: 'b', text: 'Inside public subnets open to `0.0.0.0/0` on port 5432' },
              { id: 'c', text: 'Inside a public S3 bucket' },
              { id: 'd', text: 'Inside browser `localStorage`' },
            ],
            correctOptionId: 'a',
            explanation:
              'Private subnets plus strict Security Group rules prevent direct internet exposure of stateful databases.',
          },
        ],
      },
    ],
};
