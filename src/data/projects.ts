export interface ProjectData {
  id: string;
  number: string; // e.g. "PROJECT 01"
  name: string;
  tagline: string;
  status: 'In Progress' | 'Completed' | 'Deployed' | 'Learning Project';
  shortDescription: string;
  technologies: string[];
  githubUrl: string;
  repositories?: {
    label: string;
    url: string;
  }[];
  demoUrl?: string;
  youtubeUrl?: string;
  videoUrl?: string;
  screenshotUrl: string;
  screenshotFit?: 'cover' | 'contain';
  screenshotBg?: 'dark' | 'light';
  screenshotLabel?: string;
  gallery?: {
    src: string;
    title: string;
    caption: string;
    badge?: string;
    cropPreview?: boolean;
  }[];
  metrics: {
    label: string;
    value: string;
  }[];
  overview: string;
  constraints: string;
  features: string[];
  techStackDetailed: {
    category: string;
    items: string[];
  }[];
  architecture: {
    description: string;
    diagramFlow: string[];
    components: {
      step: number;
      name: string;
      role: string;
      details: string;
    }[];
  };
  decisions: {
    title: string;
    why: string;
    rejected: string;
  }[];
  whatWentWrong?: {
    title: string;
    story: string;
    learned: string;
  };
  evidence?: {
    p99Latency: string;
    sustainedLoad: string;
    failureTests: string;
    benchmarkSnippet: string;
  };
}

export const projectsData: ProjectData[] = [
  {
    id: 'arda',
    number: 'PROJECT 01',
    name: 'ARDA',
    tagline: 'Auditable, Reliable, Durable Agents Platform',
    status: 'Deployed',
    shortDescription: 'A polyglot multi-tenant control plane, reliability gate, and React operations console (Go + Python + React 19) that executes AI agents inside durable Temporal workflows, enforces 10-step MCP tool guardrails and Vault BYOK custody, scores decisions via pgvector HNSW precedent retrieval, and pauses for human review over a transactional outbox and live WebSockets.',
    technologies: ['Go', 'Python', 'PostgreSQL', 'pgvector', 'Temporal', 'gRPC', 'Redpanda', 'Vault', 'MCP', 'React', 'Kubernetes', 'OpenTelemetry'],
    githubUrl: 'https://github.com/aswinsreeraj/arda-platform',
    repositories: [
      {
        label: 'Platform: arda-platform (Umbrella)',
        url: 'https://github.com/aswinsreeraj/arda-platform'
      },
      {
        label: 'Source: arda (Go Control Plane)',
        url: 'https://github.com/aswinsreeraj/arda'
      },
      {
        label: 'Source: arda-reliability-service (Python)',
        url: 'https://github.com/aswinsreeraj/arda-reliability-service'
      },
      {
        label: 'Source: arda-frontend (React 19 UI)',
        url: 'https://github.com/aswinsreeraj/arda-frontend'
      }
    ],
    videoUrl: '/projects/arda.mp4',
    screenshotUrl: '/projects/arda-communication.jpg',
    screenshotFit: 'cover',
    screenshotBg: 'light',
    screenshotLabel: 'control plane · guardrails, vector gate & hitl',
    gallery: [
      {
        src: '/projects/arda-communication.jpg',
        title: 'Service Communication & Trust Boundaries',
        badge: 'System Architecture',
        caption: 'Fig. 1 · Multi-service communication topology across the React 19 Operations Console, API Gateway (REST/WebSocket), Agent Registry & Execution Plane, 10-step Tool Gateway / MCP Connection Manager, pgvector Reliability Service (gRPC), Temporal durable workflows, HashiCorp Vault KV v2, and Redpanda transactional outbox streams.'
      },
      {
        src: '/projects/arda-scalability.jpg',
        title: 'Multi-Cloud Deployment & Scaling Topology',
        badge: 'Deployment & Scale',
        caption: 'Fig. 2 · Kubernetes deployment and scaling architecture isolating I/O-bound Go control/execution pods from embedding-bound Python Reliability workers across k3d (local) and multi-cloud K3s clusters (AWS, GCP, Oracle Cloud over WireGuard) via Helm, Terraform, Ansible, and Argo CD.'
      }
    ],
    metrics: [
      { label: 'PGVECTOR HNSW (10K / 100K)', value: '5.50 ms p95 · 11.9×' },
      { label: 'TOOL GATEWAY WRITE', value: '98.9 µs' },
      { label: 'VERIFIED TEST SUITES', value: '325 Py · 47 UI · 23 Go' }
    ],
    overview: 'ARDA (Auditable, Reliable, Durable Agents) separates deterministic governance from probabilistic LLM reasoning across three integrated repositories under arda-platform: a Go control plane, execution engine, and Human Review service (arda), a hexagonal Python reliability and pgvector similarity microservice (arda-reliability-service), and a 4-role React 19 / TypeScript Operations Console (arda-frontend). Each run binds to an immutable agent_versions snapshot and Vault KV v2 BYOK credentials, runs through Temporal workflows or realtime sync mode, routes low-confidence and policy-flagged actions to human review via gRPC, updates pgvector precedents over an HMAC-signed Redpanda transactional outbox with live WebSocket UI pushes, and exports end-to-end OpenTelemetry traces.',
    constraints: 'Tenant isolation strips client-supplied X-Tenant-ID headers at Gateway/Execution ingress and re-verifies HS256 JWT claims across gRPC metadata, Vault paths (tenants/<tenant_id>/...), and pgvector row partitions. Plaintext secrets are rejected at registration and masked ([REDACTED]) in logs; published agent_versions are locked via PostgreSQL triggers (SQLSTATE P0001); custom Draft-07 validation caps schemas at 64 KB / 100k steps with remote $refs disabled; MCP blocks SSRF metadata IPs; and both the 10-step Tool Gateway and 6-stage Reliability Gate fail closed—pausing Temporal workflows until human adjudication.',
    features: [
      'Control Plane, Immutable Versions & Vault BYOK Custody: Gin REST Gateway (HS256 JWT + 4-role RBAC), gRPC Agent Registry with PostgreSQL immutability triggers, and HashiCorp Vault KV v2 credential isolation with DestroySecret purging.',
      'Bounded Runtime & 10-Step Tool Gateway (MCP): Shared AgentRuntime running Temporal durable workflows (surviving worker SIGTERM crashes without duplicating tool calls) and realtime sync mode across 6 LLM adapters, enforcing BudgetTracker caps, Draft-07 schemas, SHA-256 idempotency locks, and SSRF-safe MCP execution.',
      'pgvector HNSW Reliability Gate (Python): Embeds neutral case_description narratives via BAAI/bge-small-en-v1.5 (384-d), runs iterative_scan=strict_order HNSW retrieval (5.50 ms p95 / 243.2 QPS @ 10k; 11.43 ms p50 / 11.9× speedup @ 100k), and scores Agreement × Density × Coverage under a 6-stage fail-closed gate.',
      'Human-in-the-Loop Review, Transactional Outbox & Live WebSockets: Escalated decisions pause Temporal via HumanResolutionSignal; adjudications save to an outbox table, publish canonical 13-field HMAC-SHA256 Redpanda events via OutboxRelay into pgvector active learning, and fan out live WebSocket updates to reviewers.',
      'React 19 Operations Console, OTel & Multi-Cloud Kubernetes: Dedicated Super Admin (embedded Grafana dashboards), Company Admin, Agent Developer, and Reviewer portals with W3C traceparent tracing into Tempo/Prometheus/Loki/Alloy; deployed via k3d locally and Terraform/Ansible/WireGuard/K3s/Helm/Argo CD across AWS, GCP, and Oracle Cloud.'
    ],
    techStackDetailed: [
      { category: 'Control, Execution & Review (Go)', items: ['Go 1.27', 'Gin HTTP & WebSockets', 'Temporal Go SDK', 'gRPC & Protobuf (bufconn)', 'PostgreSQL + OutboxRelay'] },
      { category: 'Reliability & ML Service (Python)', items: ['Python 3.15', 'BAAI/bge-small-en-v1.5', 'SQLAlchemy + asyncpg', 'Alembic & pgvector HNSW', 'scikit-learn / NumPy'] },
      { category: 'Operations Console (Frontend)', items: ['React 19 & TypeScript', 'Vite & Tailwind CSS', 'TanStack Query v5 & Zustand', 'Vitest (47 passing specs)'] },
      { category: 'Infra, Governance & Observability', items: ['Redpanda (Kafka / aiokafka)', 'HashiCorp Vault KV v2', 'Model Context Protocol (mcp-go)', 'OTel / Tempo / Loki / Alloy / Grafana', 'Kubernetes (k3d / K3s), Helm, Argo CD, Terraform, Ansible, WireGuard'] }
    ],
    architecture: {
      description: 'End-to-end polyglot architecture unifying the Go Control/Execution/Review services (arda), Python pgvector Reliability Gate (arda-reliability-service), and React 19 Operations Console (arda-frontend) under arda-platform. Every autonomous execution propagates W3C OpenTelemetry trace context, enforces fail-closed Tool Gateway and Reliability Gate policies, pauses Temporal workflows on human escalation, and closes the active-learning loop via HMAC-signed Redpanda outbox events.',
      diagramFlow: [
        'React 19 Console (W3C OTel)',
        'Gin Gateway & RBAC (REST / WS)',
        'Temporal / Sync Runtime',
        '10-Step ToolGateway & MCP',
        'Python Reliability Gate (gRPC)',
        'HITL Outbox -> Redpanda -> pgvector'
      ],
      components: [
        {
          step: 1,
          name: 'API Gateway, Auth & WebSockets',
          role: 'Go · Gin · HS256 JWT · Gorilla WS',
          details: 'Terminates HTTP/REST and tenant-scoped WebSocket streams, enforces token-bucket rate limiting, validates HS256 JWTs and 4-role RBAC (super_admin, company_admin, agent_developer, reviewer), and strips untrusted client tenant headers.'
        },
        {
          step: 2,
          name: 'Agent Registry & Vault KV v2',
          role: 'Go · gRPC · Postgres · HashiCorp Vault',
          details: 'Enforces InternalAuthInterceptor x-tenant-id checks, blocks plaintext credentials, locks published agent_versions via PostgreSQL triggers (SQLSTATE P0001), and purges KV v2 metadata via Vault DestroySecret.'
        },
        {
          step: 3,
          name: 'Execution Plane & Temporal Runtime',
          role: 'Go · Temporal SDK · pkg/agentruntime',
          details: 'Executes crash-resilient Temporal workflows (verified to resume after worker SIGTERM without re-invoking tools) and realtime sync runs using one shared AgentRuntime bounded by BudgetTracker and custom Draft-07 validation.'
        },
        {
          step: 4,
          name: '10-Step Tool Gateway & MCP',
          role: 'Go · Guardrails · SHA-256 Idempotency',
          details: 'Mediates every MCP call across allowlists, Draft-07 input schemas, deterministic policy rules (~11.7 µs denials unaffected by 0.9999 LLM confidence), SHA-256 concurrent idempotency locks, SSRF blocking, and secret redaction.'
        },
        {
          step: 5,
          name: 'Reliability Gate Service',
          role: 'Python · Async gRPC · pgvector HNSW',
          details: 'Hexagonal Python microservice embedding neutral narratives via BAAI/bge-small-en-v1.5 (384-d) and querying pgvector HNSW (strict_order scans: 5.50 ms p95 @ 10k, 11.9× p50 speedup @ 100k) across a 6-stage multiplicative gate.'
        },
        {
          step: 6,
          name: 'Human Review & Transactional Outbox',
          role: 'Go · services/review · Redpanda',
          details: 'Routes escalated cases to human review, delivers HumanResolutionSignal to paused Temporal workflows, and persists signed resolutions to Postgres outbox tables relayed atomically to Redpanda (arda.human-resolutions.v1) for active pgvector learning.'
        },
        {
          step: 7,
          name: 'React 19 Operations Console',
          role: 'React 19 · TS · TanStack Query · Vitest',
          details: 'Role-routed web console (/platform, /org, /agents, /reviews) featuring live WebSocket review queue updates, W3C traceparent injection, embedded Grafana dashboards, and 47/47 Vitest tests with zero type or lint errors.'
        },
        {
          step: 8,
          name: 'Observability & Multi-Cloud K8s',
          role: 'OTel · Alloy · K3s · Terraform · Argo CD',
          details: 'Correlates Tempo traces, Prometheus metrics, and Loki logs (via Grafana Alloy) across 3 Grafana dashboards; deployed on k3d locally and K3s nodes across AWS, GCP, and Oracle Cloud over WireGuard using Terraform, Ansible, Helm, and Argo CD.'
        }
      ]
    },
    decisions: [
      {
        title: 'HTTP/JSON Public Gateway + Internal gRPC (with In-Process bufconn Mode)',
        why: 'Gives browsers and external callers ergonomic REST/WebSocket APIs while enforcing typed .proto contracts (AgentRegistryService and ReliabilityService) and x-tenant-id gRPC metadata internally. In-process bufconn keeps single-binary runs fast while testing real protobuf serialization.',
        rejected: 'Public gRPC APIs (incompatible with standard browser flows without Envoy) and un-typed internal HTTP forwarding (lost contract safety and bypassed interceptor auth).'
      },
      {
        title: 'PostgreSQL + pgvector HNSW (iterative_scan = strict_order) over Dedicated Vector DB',
        why: 'Co-locating 384-d BAAI/bge-small-en-v1.5 embeddings alongside relational tenant/agent scopes and human_feedback_events guarantees ACID commits across idempotency checks and conflict quarantine. Enabling SET LOCAL hnsw.iterative_scan = strict_order prevents filtered multi-tenant queries from dropping to 0 rows, yielding 5.50 ms p95 (6.9× speedup) @ 10k and 11.43 ms p50 (11.9× speedup) @ 100k.',
        rejected: 'Standalone/SaaS vector stores (introduced split-brain consistency between precedent vectors and Postgres idempotency tables) and 768-d E5-base embeddings (2× HNSW memory footprint without accuracy gain).'
      },
      {
        title: 'Transactional Outbox + HMAC-Signed Redpanda over Dual-Write Publishing',
        why: 'Writing human resolutions and pending events in one PostgreSQL transaction (OutboxRelay flushing canonical 13-field HMAC-SHA256 payloads to Redpanda and triggering WebSocket fanout) eliminates dual-write drift while letting Python aiokafka consumers quarantine conflicts atomically.',
        rejected: 'Best-effort inline Kafka publishes inside HTTP handlers (risked losing precedent feedback on broker hiccups or committing unresolved review states).'
      },
      {
        title: 'Multi-Cloud K3s Mesh + Argo CD GitOps over Single-VM Scripts',
        why: 'Using Terraform and Ansible to provision K3s nodes networked over WireGuard across AWS, GCP, and Oracle Cloud—paired with Helm packaging, k3d local parity, and Argo CD GitOps—demonstrates portable, reproducible multi-cloud deployment without vendor lock-in.',
        rejected: 'Keeping deployment restricted to local Docker Compose or single-instance host scripts.'
      }
    ],
    evidence: {
      p99Latency: '5.50 ms p95 (10k)',
      sustainedLoad: '394.7 QPS @ 10w',
      failureTests: '325 Py · 47 UI · 23 Go',
      benchmarkSnippet: `# Verified Automated Test Suites Across ARDA Platform
- Go Backend (arda):           23 packages passed (go test ./..., isolation & crash recovery)
- Python Reliability:          325 passed, 1 skipped, 79% coverage (pytest + ruff + mypy)
- React Console (arda-frontend): 47 passed across 5 Vitest suites (0 tsc/oxlint errors)

# Go Tool Gateway Microbenchmarks (pkg/toolgateway/benchmarks_test.go)
Benchmark_SuccessfulRead       ~93.4 µs/op    28.4 KB/op    450 allocs/op
Benchmark_SuccessfulWrite      ~98.9 µs/op    31.2 KB/op    496 allocs/op
Benchmark_GuardrailDenial      ~11.7 µs/op     6.3 KB/op     64 allocs/op

# pgvector HNSW ANN Benchmarks (PostgreSQL 16 + pgvector v0.8.7, N=10k & N=100k)
- 10k rows:   5.50 ms p95 | 243.2 QPS (6.9x vs exact) | Peak 394.7 QPS @ 10 concurrent workers
- 100k rows:  11.43 ms p50 (11.9x p50 speedup vs exact sequential scan; 99.18% cache hit)`
    },
    whatWentWrong: {
      title: 'Silent Zero-Row Truncation on Filtered pgvector HNSW Scans',
      story: 'On a shared 12,650-row multi-tenant table, filtered cosine queries for a 1,000-row partition silently returned 0 rows (0.0% recall) under default hnsw.iterative_scan = off because HNSW exhausted ef_search scanning other agents\' vectors. Adding SET LOCAL hnsw.iterative_scan = strict_order restored filtered recall cleanly across 10k and 100k benchmarks.',
      learned: 'Always test filtered HNSW recall across multi-tenant partition densities, and enable iterative_scan = strict_order on shared pgvector tables.'
    }
  },
  {
    id: 'evntx',
    number: 'PROJECT 02',
    name: 'EVNTX',
    tagline: 'Multi-Role Event Discovery, Ticketing & Escrow Wallet Platform',
    status: 'Completed',
    shortDescription: 'A full-stack multi-role event management and ticketing platform built with Go (Clean Architecture, Gin, PostgreSQL/GORM) and React 19/TypeScript. Solves ticket tier overselling, 1-minute checkout hold expiration, escrow organizer settlement, and split-fee refund accounting across Razorpay and an internal wallet ledger.',
    technologies: ['Go', 'Gin', 'GORM', 'PostgreSQL', 'React', 'TypeScript', 'TanStack Query', 'Zustand', 'Docker', 'Razorpay', 'AWS S3'],
    githubUrl: 'https://github.com/aswinsreeraj/evntx',
    videoUrl: '/projects/evntx.mp4',
    screenshotUrl: '/projects/evntx-landing.jpg',
    screenshotFit: 'cover',
    screenshotBg: 'light',
    screenshotLabel: 'ticketing · atomic locks & escrow vault',
    gallery: [
      {
        src: '/projects/evntx-landing.jpg',
        title: 'EVNTX — Event Discovery & Multi-Role Frontend',
        badge: 'Frontend UI',
        cropPreview: true,
        caption: 'Fig. 1 · EVNTX landing page UI featuring category/city search, upcoming event cards, organizer onboarding CTA, and multi-role React 19 SPA entrypoints. Click to view full scrollable page.'
      }
    ],
    metrics: [
      { label: 'CHECKOUT HOLD TTL', value: '1 min window' },
      { label: 'DB CONNECTION POOL', value: '25 max / 10 idle' },
      { label: 'EVENT CACHE TTL', value: '60s RWMutex' }
    ],
    overview: 'EVNTX serves attendees (goer), event hosts (organizer), and platform operators (admin) across a Clean Architecture Go monolith (29 AutoMigrate tables in PostgreSQL) and a feature-modular React 19 TypeScript SPA. Attendees log in passwordlessly via 6-digit bcrypt Email OTP or Google OAuth, reserve ticket tiers under a 1-minute hold via optimistic compare-and-swap, check out via Razorpay or their internal wallet, and present single-use QR tickets scanned live in-browser. Organizers manage draft-to-live lifecycles, monitor anonymous-to-booking engagement funnels, and withdraw settled escrow earnings into AES-256-GCM-encrypted bank/UPI accounts.',
    constraints: 'Ticket reservations must prevent overselling without locking out concurrent browsers (3-attempt optimistic CAS on ticket_type_models.version); QR check-ins (CheckInTicket) and wallet transfers must run inside ACID transactions with PostgreSQL FOR UPDATE row locks enforcing valid -> used ticket exclusivity and non-negative withdrawable balance (available_balance - abs(reserve_balance)); Razorpay late captures past the 1-minute hold must fail safely (EVT_015) and trigger an automatic Razorpay refund API call; auth routes enforce per-IP token-bucket rate limits; and payout bank/IFSC/UPI credentials are encrypted via AES-256-GCM.',
    features: [
      'Concurrency-Safe Ticket Reservation & QR Check-In: Optimistic CAS on ticket_type_models (version = version + 1 WHERE available_quantity >= qty) across 3 retry attempts, paired with FOR UPDATE row locks on single-use QR ticket scans via html5-qrcode.',
      'Escrow Settlement & Multi-Bucket Wallet Ledger: Multi-bucket user/organizer wallets (available, pending, reserve) plus singleton platform treasury ledger; completed events release earnings via SettleEventEarnings (5% organizer fee) while reserve_balance guards refunded platform fees.',
      'Razorpay Signature Verification & Late-Capture Auto-Refunds: HMAC signature verification (POST /payments/razorpay/verify), FetchOrder verification for wallet top-ups, and automatic RefundPayment calls when payment completes after the 1-minute reservation expired.',
      'In-Process Caching & Cron Lifecycle Workers: 60s sync.RWMutex cache on event details, IP token-bucket rate limiting, and embedded robfig/cron workers every 10m (booking expiry), 30m (payout settlement), and 45m (event settlement) logged to job_log_models.',
      'Passwordless Security, AES-GCM Secrets & Funnel Analytics: 6-digit CSPRNG bcrypt OTP, 15m JWT / SHA-256 hashed 7d refresh sessions, Google OAuth, AES-256-GCM payout encryption, S3/local storage uploads, and daily ON CONFLICT funnel rollups.'
    ],
    techStackDetailed: [
      { category: 'Backend Engine', items: ['Go 1.25', 'Gin v1.12', 'Clean Architecture', 'robfig/cron/v3', 'zerolog'] },
      { category: 'Database & Locking', items: ['PostgreSQL', 'GORM + pgx/v5', 'Optimistic CAS (version)', 'FOR UPDATE Row Locks'] },
      { category: 'Payments & Security', items: ['Razorpay Go SDK', 'HMAC + Auto-Refund', 'HS256 JWT / Google OAuth', 'AES-256-GCM Payouts'] },
      { category: 'Frontend & Hosting', items: ['React 19', 'TypeScript 5.9', 'TanStack Query v5', 'Zustand v5', 'Recharts', 'Docker', 'AWS S3', 'Vercel'] }
    ],
    architecture: {
      description: 'Clean Architecture Go monolith (internal/domain -> repository -> usecase -> GORM/infra -> Gin HTTP delivery) paired with a feature-modular React 19 TypeScript SPA on Vercel. Designed for predictable single-instance deployment over AWS S3 and PostgreSQL without extra Redis or message broker hops.',
      diagramFlow: [
        'SPA / Browser Client',
        'Gin REST & JWT/RBAC',
        '60s Cache / CAS Hold (1m TTL)',
        'Razorpay & Wallet FOR UPDATE',
        'QR Check-In & AES Payouts',
        'Cron Reconcilers (10m / 30m / 45m)'
      ],
      components: [
        {
          step: 1,
          name: 'HTTP Delivery & In-Memory Cache',
          role: 'Go · Gin · Middleware · sync.RWMutex',
          details: '10 Gin REST handlers with JWT/RBAC middleware, IP token-bucket rate limiters, Zerolog error logging, pprof routes, and a 60s TTL cache invalidated on organizer updates.'
        },
        {
          step: 2,
          name: 'Booking & QR Check-In Engine',
          role: 'Go · Optimistic CAS & FOR UPDATE',
          details: 'Executes compare-and-swap ticket_type_models reservations (1-minute TTL, 3 retries), enforces RefundWindowDays cancellations, and locks CheckInTicket rows against double entry.'
        },
        {
          step: 3,
          name: 'Payment & Late-Capture Recovery',
          role: 'Razorpay SDK · HMAC · Wallet Rail',
          details: 'Handles free tickets, Razorpay signature verification, FetchOrder top-up verification, split-fee refunds, and automatic RefundPayment calls on late captures.'
        },
        {
          step: 4,
          name: 'Escrow Wallet & Treasury Ledger',
          role: 'PostgreSQL ACID · AES-256-GCM',
          details: 'Maintains available/pending/reserve organizer buckets plus a singleton platform treasury wallet with append-only transaction trails and AES-GCM encrypted payout info.'
        },
        {
          step: 5,
          name: 'Cron Reconcilers & Funnel DB',
          role: 'robfig/cron · AWS S3 · Engagement',
          details: 'Runs 2m-timeout cron jobs (3 retries -> job_log_models), upserts anonymous-to-booking funnel metrics via ON CONFLICT, and abstracts local/S3 storage.'
        },
        {
          step: 6,
          name: 'React 19 Feature SPA',
          role: 'React 19 · TS · TanStack Query · Vercel',
          details: 'Role-segmented modules (goer, organizer, admin) with Axios refresh interceptors, Razorpay checkout, Recharts funnel reports, RFC-4180 CSV export, and html5-qrcode scanner.'
        }
      ]
    },
    decisions: [
      {
        title: 'Hybrid Locking: Optimistic CAS on Inventory vs. FOR UPDATE on Wallets & Check-In',
        why: 'ReserveTickets performs compare-and-swap updates on ticket_type_models.version with 3 retries to eliminate lock contention on concurrent browsers, whereas PayWithWallet, ApplyPlatformTransaction, and CheckInTicket acquire PostgreSQL FOR UPDATE row locks so ledger balances and one-time QR scans never read stale state.',
        rejected: 'Pessimistic FOR UPDATE locks on browsed ticket tiers (bottlenecks concurrent buyers) or lock-free optimistic retries on interdependent multi-wallet debits.'
      },
      {
        title: 'In-Process Cache, IP Token Buckets & Embedded Cron over Redis/Brokers',
        why: 'Consolidating the 60s event cache (sync.RWMutex), per-IP auth rate limiters, and robfig/cron reconcilers inside one Go monolith minimizes EC2 operational surface down to Go + PostgreSQL + S3.',
        rejected: 'Running extra Redis and queue broker infrastructure on a single-instance deployment (acknowledged trade-off: requires externalizing state before multi-replica horizontal scaling).'
      },
      {
        title: 'Escrow Settlement (pending_balance) & Split-Fee Reserve Tracking',
        why: 'Booking proceeds enter pending_balance until SettleEventEarnings releases funds after event completion (deducting a 5% platform fee). Buyer cancellations calculate ticket-only refunds (payment.Amount - booking.TotalAmount) and record non-refundable fee obligations in reserve_balance, blocking payouts below zero withdrawable funds.',
        rejected: 'Allowing immediate organizer withdrawals before event completion or ignoring retained fee deficits during partial cancellations.'
      },
      {
        title: 'Automatic Razorpay Source Refunds on Expired Hold Captures',
        why: 'When a user finishes Razorpay payment after the 1-minute booking hold expired (ErrBookingExpiredPaymentSuccess / EVT_015), VerifyPayment automatically invokes RazorpayService.RefundPayment directly to the source method.',
        rejected: 'Keeping a manual admin refund queue (replaced in commit 38991b6) or stranding expired payments for support escalation.'
      }
    ],
    evidence: {
      p99Latency: '14.0% usecase cov',
      sustainedLoad: '60s RWMutex Cache',
      failureTests: '6/6 -race unit pass',
      benchmarkSnippet: `# Verified Go Race-Detector Unit Suite (internal/usecase/...)
$ go test -race -v ./internal/usecase/...
ok    evntx/internal/usecase    5.757s    6 top-level tests (11 subtests) PASS

# Integration & E2E Suites (require TEST_DB_DSN PostgreSQL instance)
- tests/integration/{auth,booking,wallet}_int_test.go (AutoMigrate + TRUNCATE CASCADE)
- tests/e2e/workflow_e2e_test.go (/health, reserve -> bookings, approve -> live event)
# Note: benchmark_test.go defines 4 HTTP benchmarks without checked-in run logs.`
    },
    whatWentWrong: {
      title: 'Expired-Hold Razorpay Captures & Split-Fee Organizer Reserve Deficits',
      story: 'Earlier builds used a manual admin refund queue when payments cleared after BookingExpirationJob freed inventory, and cancellations did not account for non-refundable platform fees in organizer balances. Refactoring VerifyPayment to trigger automatic Razorpay refunds on ErrBookingExpiredPaymentSuccess and tracking reserve_balance prevented unbacked withdrawals and manual refund queues.',
      learned: 'Automate late-capture gateway refunds right inside payment verification and explicitly model retained fee deficits inside escrow wallet accounting.'
    }
  },
  {
    id: 'tenome',
    number: 'PROJECT 03',
    name: 'Tenome Micro',
    tagline: 'Event-Driven Crawler, Search & Local-LLM Summarization Microservices',
    status: 'Completed',
    shortDescription: 'A 4-service event-driven Go platform (tenome-gateway, tenome-search, tenome-ai, tenome-notify) keeping synchronous Gin REST/gRPC search & crawl endpoints responsive while offloading HTML scraping, claim-check retrieval, local Ollama inference, DLT retries, and full OpenTelemetry tracing across Apache Kafka.',
    technologies: ['Go', 'Gin', 'gRPC', 'Kafka', 'Dragonfly', 'SQLite', 'Ollama', 'OpenTelemetry', 'Kubernetes', 'Docker'],
    githubUrl: 'https://github.com/aswinsreeraj/tenome-micro',
    videoUrl: '/projects/tenome.mp4',
    screenshotUrl: '/projects/tenome-architecture.jpg',
    screenshotFit: 'cover',
    screenshotBg: 'light',
    screenshotLabel: 'crawler · search, local llm & otel traces',
    gallery: [
      {
        src: '/projects/tenome-architecture.jpg',
        title: 'System Architecture & Event Flow',
        badge: 'System Architecture',
        caption: 'Fig. 1 · High-level service topology across API Gateway (tenome-gateway), Search Service (tenome-search), AI Service (tenome-ai + Ollama), Notify Worker (tenome-notify), Apache Kafka claim-check event streaming, SQLite/Dragonfly persistence, and OpenTelemetry/Grafana observability.'
      }
    ],
    metrics: [
      { label: 'GO MICROSERVICES', value: '4 standalone mods' },
      { label: 'CRAWL BACKPRESSURE', value: '100-slot / 4 workers' },
      { label: 'CACHE & EVENTS', value: 'Dragonfly + Kafka DLT' }
    ],
    overview: 'Tenome Micro separates API ingress, concurrent HTML crawling, full-text inverted-index search, local Ollama AI summarization, and fault-isolated notifications across four standalone Go modules (tenome-gateway, tenome-search, tenome-ai, and tenome-notify). Gin handles external REST traffic and translates it to internal gRPC calls with OpenTelemetry trace propagation; tenome-search maintains a startup-rehydrated in-memory inverted index fronted by Dragonfly cache and idempotent SQLite storage; tenome-ai hydrates lightweight Kafka page-processed claim-checks over gRPC for Ollama summarization; and tenome-notify handles retry backoff and Dead Letter Topic isolation alongside full Kubernetes/Helm and Docker Compose observability stacks.',
    constraints: 'Crawl ingestion enforces non-blocking bounded backpressure via a 100-job buffered channel returning ErrQueueFull (gRPC ResourceExhausted -> HTTP 429) rather than blocking callers; SQLite persistence enforces url UNIQUE + ON CONFLICT(url) DO UPDATE ... RETURNING id; per-hop deadlines bound execution (15s crawl, 5s Kafka publish, 10s gRPC GetPage, 60s Ollama HTTP, 120s gateway timeout); tenome-ai handles producer type/casing skew via FlexString; tenome-notify isolates poison pills immediately and routes exhausted retries to summary-generated-dlt; and active engineering gaps (0 automated tests, stubbed JWT auth, CrawlBatch drift, and ReadWriteOnce SQLite vs HPA limits) are tracked explicitly.',
    features: [
      'API Gateway & Trace Ingress (tenome-gateway): Gin middleware stack running otelgin, RequestID propagation (HTTP + gRPC metadata), structured Zap request logging, CORS, panic recovery, 120s timeout tolerating CPU LLM inference, gRPC status mapping, and aggregated health checks.',
      'Bounded Crawl Pool & Embedded Search Engine (tenome-search): 100-slot buffered channel -> 4 worker goroutines (15s timeout), pure-Go modernc.org/sqlite ON CONFLICT upserts, startup-rehydrated InvertedIndex, and Dragonfly 5m TTL cache-aside reads.',
      'Kafka Claim-Check Choreography & Local Ollama AI (tenome-ai): Consumes lightweight page-processed events, calls SearchService.GetPage via gRPC with 3x exponential retries, prompts self-hosted Ollama (qwen2.5:0.5b), and persists summaries to GORM SQLite via unique page_id indexes.',
      'Poison-Pill Isolation & Dead Letter Topics (tenome-notify): Consumes summary-generated with upfront schema validation committing malformed offsets safely, plus jittered (±20%) exponential backoff forwarding failures to summary-generated-dlt.',
      'Full Observability & Kubernetes/Helm Deployment: Exports OTLP spans across otelgin, otelgrpc, kafkaHeadersCarrier, and otelhttp into Grafana Tempo, collects structured logs via Grafana Alloy into Loki, scrapes Prometheus ServiceMonitors, and deploys via NGINX Gateway Fabric & Helm.'
    ],
    techStackDetailed: [
      { category: 'Go Services & RPC', items: ['Go 1.26', 'Gin v1.12', 'gRPC & Protobuf', 'grpc_health_v1', 'Zap Logging'] },
      { category: 'Messaging, Cache & DB', items: ['Apache Kafka (KRaft / kafka-go)', 'Dragonfly DB (go-redis/v9)', 'Pure-Go SQLite (modernc + GORM)'] },
      { category: 'Local LLM & Resilience', items: ['Ollama (qwen2.5:0.5b)', '100-slot Bounded Pool', 'Jittered Backoff & DLT', 'Graceful Drain'] },
      { category: 'Infra & Observability', items: ['OpenTelemetry (OTLP)', 'Tempo / Prometheus / Loki / Alloy', 'Kubernetes + Helm', 'NGINX Gateway Fabric'] }
    ],
    architecture: {
      description: 'Event-driven & gRPC-bridged microservices across 4 independent Go modules. Synchronous client commands/queries travel HTTP -> Gin Gateway -> gRPC; slow HTML crawling, local Ollama summarization, and notifications execute asynchronously over Kafka with OTel trace headers. Known open work includes unit/integration test suites, full JWT signature enforcement in Gateway auth, aligning CrawlBatch/query-param contracts, and migrating SQLite PVCs before multi-pod HPA scaling.',
      diagramFlow: [
        'HTTP Request / Query',
        'tenome-gateway (gRPC)',
        'tenome-search (4 Workers & Cache)',
        'Kafka (page-processed)',
        'tenome-ai (gRPC + Ollama)',
        'tenome-notify (Retries & DLT)'
      ],
      components: [
        {
          step: 1,
          name: 'tenome-gateway',
          role: 'Go · Gin HTTP Ingress · gRPC Client',
          details: 'Terminates public HTTP/REST traffic with RequestID, 120s timeout, gRPC-to-HTTP error mapping, aggregated /health checks, Prometheus /metrics, and Helm deployment templates.'
        },
        {
          step: 2,
          name: 'tenome-search',
          role: 'Go · gRPC/HTTP · SQLite · Dragonfly',
          details: 'Owns the 4-worker crawl engine, 100-slot backpressure queue, pure-Go SQLite ON CONFLICT persistence, in-memory InvertedIndex, Dragonfly 5m cache, and Kafka page-processed producer.'
        },
        {
          step: 3,
          name: 'tenome-ai',
          role: 'Go · Kafka Consumer · Ollama · gRPC',
          details: 'Hydrates claim-check pages via SearchService.GetPage, parses schema variants with FlexString, generates summaries with self-hosted Ollama (qwen2.5:0.5b), and persists GORM summary records.'
        },
        {
          step: 4,
          name: 'tenome-notify',
          role: 'Go · Kafka Worker · Retries & DLT',
          details: 'Consumes summary-generated with upfront poison-pill offset commits, jittered exponential backoff retries, atomic health/readiness probes, and Dead Letter Topic (summary-generated-dlt) routing.'
        },
        {
          step: 5,
          name: 'Observability Stack',
          role: 'OTel · Tempo · Prometheus · Loki/Alloy',
          details: 'Propagates W3C TraceContext across Gin, gRPC, HTTP, and Kafka headers; feeds service-graphs and span-metrics in Tempo, 15s Prometheus ServiceMonitor scrapes, and Alloy/Loki logs.'
        },
        {
          step: 6,
          name: 'Kubernetes & Local Infra',
          role: 'NGINX Gateway Fabric · Helm · PVCs',
          details: 'Deploys Kafka KRaft, Dragonfly DB, 20Gi Ollama PVC, SQLite PVCs, HPAs, and NGINX HTTPRoute via Minikube/K8s manifests (with Compose Stack for local runs).'
        }
      ]
    },
    decisions: [
      {
        title: 'Gin REST API Gateway Externally + Typed gRPC/Protobuf Internally',
        why: 'Centralizes cross-cutting HTTP edge concerns (RequestID, CORS, timeout, gRPC status mapping, unified /metrics) behind Gin while keeping inter-service calls strongly typed over HTTP/2 Protobuf and standard grpc_health_v1 probes.',
        rejected: 'Directly exposing tenome-search raw net/http endpoints or untyped internal REST calls (acknowledged learning: duplicating .proto files across Go modules caused CrawlBatch schema drift).'
      },
      {
        title: 'Kafka Claim-Check Pattern (page-processed Metadata -> gRPC GetPage) over Fat Payloads',
        why: 'Emitting lightweight pageId/url references instead of raw scraped HTML keeps Kafka topics lean and decouples 4 crawl workers cleanly from slow 60s Ollama LLM inference in tenome-ai.',
        rejected: 'Synchronous HTTP/gRPC chains to tenome-ai at crawl time (blocks crawl workers on LLM latency) or streaming full HTML blobs directly through Kafka brokers.'
      },
      {
        title: 'Pure-Go SQLite + Startup Inverted Index + Dragonfly over Postgres & Elasticsearch',
        why: 'Enables CGO_ENABLED=0 static Alpine containers with zero external RDBMS servers, automatic boot index rehydration, and fast Dragonfly search:<term> (5m TTL) cache reads inside a 6GiB Minikube memory envelope.',
        rejected: 'Deploying heavy PostgreSQL + OpenSearch clusters locally (documented trade-off: ReadWriteOnce SQLite PVCs and process-local InvertedIndex state require shared DB migration before multi-pod HPA scaling).'
      },
      {
        title: 'Self-Hosted Local Ollama Inference (qwen2.5:0.5b) Behind llm.Provider',
        why: 'Runs LLM summarization inside the cluster on a dedicated 20Gi PVC with zero external API keys or billing, wrapped in an interface so providers stay swappable; downsized from 14b to 0.5b (with 120s gateway timeout) to run reliably under 6GiB Minikube RAM.',
        rejected: 'Cloud inference APIs requiring secrets or 14b weights that OOM-constrained local Kubernetes nodes (fixed in commit cd7b81b).'
      }
    ],
    evidence: {
      p99Latency: '4 Go Services',
      sustainedLoad: '100-slot / 4 workers',
      failureTests: '0 unit tests yet',
      benchmarkSnippet: `# Verified Codebase & Test Inventory
- Modules: tenome-gateway, tenome-search, tenome-ai, tenome-notify (Go 1.26)
- Automated tests: 0 *_test.go files currently in repository (open engineering item)
- Backpressure: ErrQueueFull at 100 buffered CrawlJobs -> gRPC ResourceExhausted -> HTTP 429
- Observability: W3C OTel traceparent propagated across HTTP -> gRPC -> Kafka -> Ollama`
    },
    whatWentWrong: {
      title: 'Single-Node KRaft Quorum, Ollama Memory Exhaustion & Duplicate URL Constraint Failures',
      story: 'During Minikube rollouts, Kafka KRaft stalled when KAFKA_CONTROLLER_QUORUM_VOTERS pointed to 1@kafka:9093 instead of 1@localhost:9093, Ollama qwen2.5-coder:14b exceeded 8GiB node memory while gateway 15s timeouts cut off long generations, and SQLite re-crawls failed on UNIQUE(url). Fixing quorum voters, downsizing to qwen2.5:0.5b with 120s gateway timeouts, and switching to ON CONFLICT(url) DO UPDATE ... RETURNING id stabilized end-to-end flows.',
      learned: 'Bind KRaft local quorums accurately, size local LLM weights and upstream gateway timeouts jointly to CPU inference realities, and make crawler storage writes idempotent by default.'
    }
  }
];
