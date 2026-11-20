export interface TimelineItem {
  id: string;
  type: 'EDUCATION' | 'EXPERIENCE' | 'NOW' | 'NEXT';
  period: string;
  title: string;
  organization: string;
  location?: string;
  summary: string;
  details: string[];
  skillsLabel: 'Picked up' | 'Working with' | 'Aiming for';
  skills: string[];
  isCurrent?: boolean;
  isNext?: boolean;
}

export const timelineData: TimelineItem[] = [
  {
    id: 'target-role',
    type: 'NEXT',
    period: 'Immediate',
    title: 'A backend engineering role',
    organization: 'Engineering-first team building scalable distributed systems or AI infrastructure',
    location: 'Remote / Hybrid / On-site',
    summary: 'Seeking a team building reliable backend services, distributed systems, or AI-powered platforms where code quality, reliability, and systems thinking are prized.',
    details: [
      'Ready to own backend microservices, database schemas, and message queues under real-world load.',
      'Eager to collaborate with engineers who value Clean Architecture, comprehensive testing, and observability.'
    ],
    skillsLabel: 'Aiming for',
    skills: ['Backend Engineer (Go)', 'Distributed Systems Engineer', 'Platform / Infrastructure Engineer'],
    isNext: true
  },
  {
    id: 'brototype',
    type: 'EXPERIENCE',
    period: 'Aug 2025 – Present',
    title: 'Full-Stack Software Engineering Intern (Go & React)',
    organization: 'Brototype',
    location: 'Kochi, Kerala',
    summary: 'Full-stack software engineering internship developing production-grade backend microservices and modern web interfaces, spanning AI agent governance, event ticketing, and distributed search systems.',
    details: [
      'Developed three core projects spanning AI agent governance (ARDA), event ticketing and escrow wallets (EVNTX), and distributed search & web crawling (Tenome Micro).',
      'Built high-throughput REST APIs with Go, Gin, and PostgreSQL, and developed responsive React and TypeScript interfaces with client-side routing, Redux state management, and form validation.',
      'Wrote Go unit tests and automated CI checks with GitHub Actions; containerized Go services with Docker, deployed applications to AWS EC2, and practiced Jenkins pipelines and Kubernetes deployments.',
      'Named Overall Best Performer in June 2026 for technical performance, systems architecture, and engineering community contribution.'
    ],
    skillsLabel: 'Picked up',
    skills: ['Go', 'PostgreSQL', 'pgvector', 'Docker', 'Kubernetes', 'Kafka', 'gRPC', 'React'],
    isCurrent: true
  },
  {
    id: 'fanshawe',
    type: 'EDUCATION',
    period: 'Jan 2023 – Aug 2024',
    title: 'Ontario College Graduate Certificate, Electronics & Embedded Systems',
    organization: 'Fanshawe College',
    location: 'London, Canada',
    summary: "President's Honour Roll & Dean's Honour Roll (four terms, GPA 4.04 / 4.2). Graduate program focused primarily on PIC microcontroller development and Embedded C programming.",
    details: [
      'Studied Operating Systems, Systems Programming, RTOS, Digital Logic, Embedded Network Protocols, Telecommunications, and PIC microchip hardware interfacing in Embedded C.',
      'Completed Web Interfaces for HMI and Application Development coursework with brief beginner exposure to Vue.js and React Native.'
    ],
    skillsLabel: 'Picked up',
    skills: []
  },
  {
    id: 'amazon',
    type: 'EXPERIENCE',
    period: 'Mar 2022 – Dec 2022',
    title: 'Senior Product Compliance Associate',
    organization: 'Amazon',
    location: 'Bangalore, India',
    summary: 'Safeguarded consumer safety and marketplace integrity through regulatory product compliance assessments, SOP-driven risk classification, and cross-functional safety initiatives.',
    details: [
      'Conducted detailed assessments against rules, regulations, and industry standards—identifying, classifying, and restricting non-compliant products using established SOPs and risk rationale.',
      'Monitored and analyzed product data to proactively detect safety concerns, preventing non-compliant products from reaching consumers.',
      'Collaborated with legal, quality assurance, and operations teams to track evolving regulatory requirements and implement mitigation strategies.'
    ],
    skillsLabel: 'Picked up',
    skills: ['Regulatory Compliance', 'Risk Mitigation', 'Product Vetting', 'SOP Governance', 'Cross-Functional Ops']
  },
  {
    id: 'natwest',
    type: 'EXPERIENCE',
    period: 'Jan 2019 – Feb 2022',
    title: 'Operations Analyst',
    organization: 'NatWest Group',
    location: 'Chennai, India',
    summary: 'Maintained and reconciled multiple financial accounts, audited chargeback discrepancies, and investigated complex fraud cases under strict bookkeeping and regulatory standards.',
    details: [
      'Maintained and balanced multiple accounts via computerized bookkeeping systems, verifying transaction accuracy, flagging suspicious activity, and producing compliance reports.',
      'Performed in-depth audits and reconciliations across chargeback operations and fraud cases to resolve discrepancies and uphold policy and legal compliance.',
      'Investigated complex fraud cases and authored detailed resolution reports supporting organizational fraud prevention and mitigation.'
    ],
    skillsLabel: 'Picked up',
    skills: ['Account Reconciliation', 'Fraud Investigation', 'Chargeback Operations', 'Transaction Auditing', 'Regulatory Compliance']
  },
  {
    id: 'ece',
    type: 'EDUCATION',
    period: '2014 – 2018',
    title: 'B.Tech, Electronics & Communication Engineering',
    organization: 'Guru Gobind Singh Indraprastha University',
    location: 'Delhi, India',
    summary: 'Core engineering foundation in computer architecture, digital logic, networking protocols, and signal processing.',
    details: [
      'Gained first-principles understanding of hardware-software boundaries, memory registers, and discrete mathematics.',
      'Completed embedded micro-controller projects with real-time sensor data telemetry and C programming.'
    ],
    skillsLabel: 'Picked up',
    skills: ['C++', 'Digital Logic', 'Network Protocols', 'Algorithms', 'Mathematics']
  }
];
