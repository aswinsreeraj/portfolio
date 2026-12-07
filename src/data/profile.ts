export interface ProfileData {
  name: string;
  handle: string;
  initials: string;
  role: string;
  location: string;
  phone?: string;
  availability: string;
  headline: string;
  shortBio: string;
  aboutBio: string;
  email: string;
  github: string;
  linkedin: string;
  youtube?: string;
  leetcode?: string;
  resumeUrl: string;
  lastUpdated: string;
  stats: {
    label: string;
    value: string;
    detail: string;
  }[];
  usefulAreas: {
    icon: string;
    title: string;
    description: string;
  }[];
  habits: {
    num: string;
    title: string;
    principle: string;
    example: string;
    summary?: string;
  }[];
}

export const profile: ProfileData = {
  name: "Aswin Sreeraj",
  handle: "aswinsreeraj",
  initials: "AS",
  role: "Backend Engineer | Go, Python, React & Distributed Systems",
  location: "Kerala, India",
  availability: "Open to relocation and remote",
  headline: "Backend engineer building reliable services.",
  shortBio: "Software engineer building applications from design through deployment—REST & gRPC APIs, distributed services, durable workflows, and database-driven platforms in Go and Python.",
  aboutBio: "I am a backend engineer focused on building applications from design through deployment—including REST and gRPC services, durable workflows, and database-backed platforms in Go, Python, and React. My engineering foundation started in electronics (GGSIPU, Delhi), followed by financial account reconciliation and fraud investigation at NatWest Group (Jan 2019 – Feb 2022), product compliance and risk mitigation at Amazon (Mar 2022 – Dec 2022), and Honours graduate study in Electronics & Embedded Systems at Fanshawe College, Canada (PIC microcontrollers & Embedded C; GPA 4.04 / 4.2). I transitioned into software engineering through Brototype (Aug 2025 – Present), where I was recognized as Overall Best Performer for June 2026.\n\nWithin my engineering work, I have built and deployed platforms including ARDA (live at arda.aswinsreeraj.online — multi-tenant AI agent control plane across Go, Python, and React 19, pgvector HNSW gating, and 3-cloud K3s/WireGuard deployment), EVNTX (multi-role event ticketing & escrow wallet platform), and Tenome Micro (4-service Go/gRPC/Kafka/Ollama/OTel platform).",
  email: "aswinsreeraj96@gmail.com",
  github: "https://github.com/aswinsreeraj",
  linkedin: "https://linkedin.com/in/aswinsreeraj",
  youtube: "https://youtube.com/@aswinsreeraj96",
  resumeUrl: "/Aswin_Sreeraj.pdf",
  lastUpdated: "2026-12",
  stats: [
    {
      value: "11.9× faster",
      label: "HNSW 100K RETRIEVAL",
      detail: "pgvector HNSW p50 speedup (11.43 ms vs exact; 5.50 ms p95 @ 10k) in ARDA"
    },
    {
      value: "98.9 µs",
      label: "TOOL GATEWAY WRITE",
      detail: "Go 10-step ToolGateway write microbenchmark in ARDA control plane"
    },
    {
      value: "Live · 3 Clouds",
      label: "ARDA ON K3S + VERCEL",
      detail: "AWS, GCP & Oracle Cloud K3s over WireGuard + Neon & AWS RDS + Argo CD"
    },
    {
      value: "Pytest · Testify",
      label: "PLATFORM REGRESSION",
      detail: "325 Python specs (79% cov), 47 React/Vitest specs & Go Testify suites"
    }
  ],
  usefulAreas: [
    {
      icon: "layers",
      title: "APIs and services",
      description: "Designing high-concurrency Go microservices, REST & gRPC endpoints, and deterministic state-machines following Clean Architecture."
    },
    {
      icon: "shield-check",
      title: "Reliability and performance",
      description: "Hardening distributed services with optimistic concurrency control, idempotency keys, Kafka event streaming, and connection pool tuning."
    },
    {
      icon: "database",
      title: "Data and integrations",
      description: "PostgreSQL transactional ledgers, row-level locks, Redis/Dragonfly caching, pgvector dense embeddings, and Model Context Protocol (MCP) toolkits."
    }
  ],
  habits: [
    {
      num: "01",
      title: "Design before coding",
      principle: "Model database schemas, state machines, and API contracts before touching implementation code.",
      example: "In EVNTX, drafting the multi-party wallet ledger and explicit booking state transitions eliminated concurrency bugs early.",
      summary: "Model database schemas, state machines, and API contracts before touching implementation code — e.g. in EVNTX, drafting the multi-party wallet ledger and explicit booking state transitions eliminated concurrency bugs early."
    },
    {
      num: "02",
      title: "Instrument from day one",
      principle: "Structured JSON logging, OpenTelemetry traces, and Prometheus metrics on every synchronous and async path.",
      example: "In Tenome Micro, OpenTelemetry traceparent headers propagate from Gin across gRPC, Kafka, and Ollama into Grafana Tempo.",
      summary: "Structured JSON logging (`zerolog`/`zap`) and distributed OpenTelemetry traces on every hop — e.g. in Tenome Micro, OTel context flows across HTTP, gRPC, Kafka & Ollama into Tempo."
    },
    {
      num: "03",
      title: "Test failure paths first",
      principle: "Write integration tests for payment verification recovery, expired locks, and worker crashes before the happy path.",
      example: "In EVNTX, VerifyPayment triggers automatic Razorpay refunds when payments clear after the 1-minute reservation hold has expired.",
      summary: "Write integration tests for payment verification recovery, expired locks, and worker crashes before the happy path — e.g. in EVNTX, VerifyPayment automatically triggers Razorpay refunds when payments clear after the 1-minute hold expired."
    }
  ]
};
