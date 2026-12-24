/**
 * Centralized Portfolio Content Configuration
 * --------------------------------------------------------------------------
 * Edit this single file to personalize your Technical Program Manager
 * portfolio before pushing to GitHub Pages. No build step required.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Arjun Mehta",
    shortRole: "Principal TPM",
    eyebrow: "Technical Program Management · Seattle, WA",
    headlineLead: "Turning complex engineering ambiguity into",
    headlineEmphasis: "reliable delivery.",
    summary:
      "I lead multi-quarter, cross-organizational programs across cloud infrastructure, distributed payments, AI governance, and developer velocity—aligning executives, architects, and delivery teams around clear milestones.",
    location: "Seattle, WA · Open to Principal & Director TPM roles",
    email: "arjun.mehta@example.com",
    linkedin: "https://www.linkedin.com/in/your-handle",
    github: "https://github.com/your-username",
    portrait: "assets/hero-portrait.jpg",
    portraitCaptionLeft: "Principal TPM — Platform & Infra",
    portraitCaptionRight: "Edition 2026",
    domains: [
      "Cloud Infrastructure",
      "Payments Reliability",
      "AI Governance",
      "Org Execution"
    ],
    metrics: [
      { value: "9+ yrs", label: "Technical program & engineering leadership" },
      { value: "$48M", label: "Annualized infra & operational savings" },
      { value: "140+", label: "Engineers aligned across global squads" },
      { value: "99.99%", label: "Peak availability across live cutovers" }
    ]
  },

  programs: [
    {
      id: "cloud-consolidation",
      code: "PRG-01",
      category: "infrastructure",
      categoryLabel: "Infrastructure",
      year: "2024–2025",
      startYear: 2024.0,
      endYear: 2025.6,
      tone: "primary",
      barLabel: "Zero-downtime cutover · 11 squads",
      milestoneYear: 2025.35,
      title: "Multi-Region Cloud Platform Consolidation",
      image: "assets/case-cloud-migration.jpg",
      imageAlt: "Minimalist architectural corridor of modern data center infrastructure",
      summary:
        "Retired three legacy regional clusters and migrated 180+ production microservices to a unified multi-region platform with zero customer-facing downtime.",
      stats: [
        { value: "-$18.4M", label: "Annual run-rate" },
        { value: "0 min", label: "Cutover downtime" },
        { value: "11", label: "Teams aligned" }
      ],
      context:
        "Following two acquisitions, infrastructure spend had climbed 34% year-over-year while reliability teams maintained three divergent Kubernetes control planes, duplicating on-call load and slowing incident response.",
      scope:
        "Owned the executive steering committee, dependency map across 11 platform and product engineering squads, automated cutover readiness gates, FinOps forecasting, and customer communication playbooks.",
      risks: [
        {
          risk: "Stateful database replication lag during peak traffic windows",
          severity: "High",
          mitigation: "Introduced dual-write shadow traffic for 21 days with automated parity diffing and one-click DNS rollback."
        },
        {
          risk: "Feature freeze pushback from revenue-generating product teams",
          severity: "Medium",
          mitigation: "Sequenced migrations in four opt-in waves tied to shared quarterly OKRs and self-service migration templates."
        },
        {
          risk: "Hidden cross-region egress costs spiking mid-migration",
          severity: "Medium",
          mitigation: "Partnered with FinOps to add weekly per-service egress scorecards reviewed during the Friday Go/No-Go sync."
        }
      ],
      outcomes: [
        "Reduced annualized cloud compute and licensing spend by $18.4M—hitting 112% of the board-approved target.",
        "Cut mean time to recovery (MTTR) by 46% through standardized observability and unified runbooks.",
        "Completed final regional decommissioning six weeks ahead of the original 18-month contract renewal."
      ]
    },
    {
      id: "ai-governance",
      code: "PRG-02",
      category: "platform",
      categoryLabel: "Platform & AI",
      year: "2025",
      startYear: 2025.0,
      endYear: 2026.15,
      tone: "secondary",
      barLabel: "Eval pipeline & launch readiness",
      milestoneYear: 2025.85,
      title: "Enterprise AI Platform & Safety Governance",
      image: "assets/case-ai-platform.jpg",
      imageAlt: "Minimalist strategy desk with laptop, linen notebook, brass pen, and glass prism",
      summary:
        "Built a unified model evaluation pipeline, legal-security review cadence, and production launch checklist spanning six customer-facing product lines.",
      stats: [
        { value: "4.2×", label: "Faster review" },
        { value: "14", label: "Models shipped" },
        { value: "100%", label: "Audit pass rate" }
      ],
      context:
        "Product teams were racing to ship LLM-powered workflows without consistent evaluation benchmarks, prompt-injection testing, or privacy sign-off—creating a six-week launch bottleneck before enterprise deals.",
      scope:
        "Facilitated joint architecture between ML Infrastructure, AppSec, Legal, and Product to establish a single intake gate, automated regression evals, and tiered risk approvals.",
      risks: [
        {
          risk: "Subjective quality sign-off stalling weekly release trains",
          severity: "High",
          mitigation: "Replaced manual slide decks with quantitative golden-dataset thresholds integrated directly into CI."
        },
        {
          risk: "Divergent vendor data-retention policies across six teams",
          severity: "High",
          mitigation: "Centralized inference routing through a single audited gateway enforcing zero-retention enterprise contracts."
        }
      ],
      outcomes: [
        "Compressed end-to-end AI launch readiness from 42 days to 10 days without lowering compliance standards.",
        "Enabled 14 production generative features serving 1.8M monthly active enterprise seats.",
        "Passed external SOC 2 Type II and ISO 42001 readiness assessments with zero material findings."
      ]
    },
    {
      id: "payments-modernization",
      code: "PRG-03",
      category: "reliability",
      categoryLabel: "Reliability",
      year: "2023–2024",
      startYear: 2023.1,
      endYear: 2024.45,
      tone: "warm",
      barLabel: "$12B+ ledger migration · 19 currencies",
      milestoneYear: 2024.15,
      title: "Cross-Border Payments Ledger Modernization",
      image: "assets/case-payments-scale.jpg",
      imageAlt: "Architectural glass and limestone atrium representing global financial infrastructure",
      summary:
        "Re-architected real-time settlement across 19 currencies using ledger shadowing, automated reconciliation, and staged merchant ramp plans.",
      stats: [
        { value: "$12B+", label: "Annual volume" },
        { value: "-42%", label: "p99 latency" },
        { value: "99.995%", label: "Availability" }
      ],
      context:
        "Legacy batch settlement jobs created multi-hour reconciliation delays and intermittent ledger drift during seasonal peak volume, exposing the company to operational write-offs and partner SLA penalties.",
      scope:
        "Partnered with Treasury, Risk, Compliance, and Core Payments Engineering to deliver an idempotent double-entry ledger with continuous balance verification and zero disruption to merchant payouts.",
      risks: [
        {
          risk: "Sub-cent rounding discrepancies across multi-currency FX legs",
          severity: "High",
          mitigation: "Ran a 90-day parallel shadow ledger checking 100% of transactions nightly against finance close totals."
        },
        {
          risk: "Partner bank webhook outages masking true settlement status",
          severity: "Medium",
          mitigation: "Established synthetic canary payouts and automated circuit breakers prior to every merchant cohort ramp."
        }
      ],
      outcomes: [
        "Migrated $12B+ in annualized payout volume with zero unbalanced journal entries.",
        "Reduced p99 cross-border settlement latency by 42% and halved manual finance reconciliation hours.",
        "Improved ledger availability from 99.93% to 99.995% over the trailing four quarters."
      ]
    },
    {
      id: "developer-velocity",
      code: "PRG-04",
      category: "platform",
      categoryLabel: "Platform & AI",
      year: "2022–2023",
      startYear: 2022.15,
      endYear: 2023.4,
      tone: "primary",
      barLabel: "Unified CI/CD & release train",
      milestoneYear: 2023.05,
      title: "Internal Developer Platform & Release Train",
      image: "assets/case-dev-platform.jpg",
      imageAlt: "Serene architectural engineering studio library with pale oak table and skylight",
      summary:
        "Consolidated fragmented CI/CD tooling, quarterly capacity planning, and blameless incident rituals across a 320-person engineering organization.",
      stats: [
        { value: "-38%", label: "Lead time" },
        { value: "-51%", label: "Failure rate" },
        { value: "+24 pts", label: "Eng NPS" }
      ],
      context:
        "Rapid hiring doubled engineering headcount in 14 months, resulting in brittle deployments, ad-hoc release coordination, and high cognitive load reported in developer surveys.",
      scope:
        "Co-designed the DORA metrics baseline, led the deprecation of four legacy build runners, stood up weekly cross-team release readiness, and coached 18 engineering managers on predictable planning.",
      risks: [
        {
          risk: "Tooling migration fatigue across product squads",
          severity: "Medium",
          mitigation: "Embedded platform champions inside pilot teams and published copy-paste templates reducing setup from days to 20 minutes."
        },
        {
          risk: "Executive pressure to turn velocity metrics into individual KPIs",
          severity: "Medium",
          mitigation: "Locked charter language restricting DORA metrics to system-level bottleneck discovery only."
        }
      ],
      outcomes: [
        "Cut median PR-to-production lead time by 38% and CI queue wait times by 63%.",
        "Dropped change failure rate from 14.2% to 6.9% while increasing weekly deployment frequency.",
        "Lifted quarterly internal developer satisfaction (eNPS) by 24 points within two quarters."
      ]
    }
  ],

  phases: [
    {
      num: "01",
      name: "Frame & Align",
      title: "Convert fuzzy goals into crisp, testable program charters.",
      description:
        "Most multi-quarter failures happen in week one, not week thirty. Before mobilizing engineering capacity, I align executive sponsors, architects, and product leads on the non-goals, success metrics, hard deadlines, and explicit trade-offs.",
      artifacts: ["2-Page Program Charter", "Success Metrics Baseline", "Non-Goals & Trade-off Memo", "Executive RACI"],
      cadence: "Kickoff alignment sprint (1–2 weeks), followed by bi-weekly sponsor checkpoints."
    },
    {
      num: "02",
      name: "Map Dependencies",
      title: "Surface hidden technical seams before they block critical paths.",
      description:
        "I work shoulder-to-shoulder with staff engineers to trace data contracts, API schemas, compliance reviews, and shared infra capacity—building a living critical path that exposes single points of failure early.",
      artifacts: ["Critical-Path Dependency Graph", "Architecture Decision Records", "Capacity & FinOps Forecast", "RAID Log"],
      cadence: "Weekly cross-team engineering triage focused solely on blockers and interface changes."
    },
    {
      num: "03",
      name: "Execute & De-Risk",
      title: "Trade theatrical status meetings for signal-rich readiness gates.",
      description:
        "Status decks rarely reveal real trouble. I instrument automated progress signals from code, CI, and staging telemetry, reserving synchronous time for escalating concrete risks with pre-built mitigation options.",
      artifacts: ["Traffic-Light Readiness Scorecards", "Dual-Write / Shadow Plans", "Pre-Mortem Playbooks", "Go / No-Go Checklists"],
      cadence: "Concise async Friday digest for execs + 30-minute blocker-clearing standups for leads."
    },
    {
      num: "04",
      name: "Ship & Institutionalize",
      title: "Land the cutover calmly—and leave the organization stronger.",
      description:
        "Shipping is only half the outcome. Every program closes with verified SLO stability, decommissioned legacy systems, clear ownership handoff, and crisp operational playbooks so teams never inherit surprise debt.",
      artifacts: ["Cutover Runbook & Rollback Guide", "30/60/90-Day Impact Review", "Post-Program Retrospective", "Ownership Handoff"],
      cadence: "Hypercare bridge during launch + formal closeout readout within 30 days."
    }
  ],

  experience: [
    {
      period: "2023 – Present",
      role: "Principal Technical Program Manager",
      company: "Northstar Cloud Systems · Seattle",
      impact:
        "Directing core infrastructure and enterprise AI governance programs across 11 engineering squads. Delivered an $18.4M annual cloud consolidation and built the company's zero-finding SOC 2 AI launch process."
    },
    {
      period: "2020 – 2023",
      role: "Staff Technical Program Manager",
      company: "Meridian Financial Technologies · Seattle",
      impact:
        "Led real-time payments reliability, multi-currency ledger modernization ($12B+ volume), and the internal developer velocity initiative serving 320+ engineers across North America and Europe."
    },
    {
      period: "2018 – 2020",
      role: "Senior Technical Program Manager",
      company: "Cascade Retail Infrastructure · Bellevue",
      impact:
        "Owned peak-season readiness for distributed inventory and checkout services handling 45K requests/second. Cut holiday Sev-1 incidents by 62% across two consecutive peak cycles."
    },
    {
      period: "2016 – 2018",
      role: "Software Engineer → Tech Lead",
      company: "Harbor Data Labs · San Francisco",
      impact:
        "Built distributed ingestion pipelines in Go and Python, mentored four junior engineers, and transitioned into program leadership after coordinating a six-month storage engine migration."
    }
  ],

  credentials: [
    "PMP Certified (PMI)",
    "AWS Solutions Architect",
    "Professional Scrum Master II",
    "B.S. Computer Engineering"
  ],

  toolkit: [
    "Linear & Jira Align",
    "GitHub Actions & Projects",
    "Confluence / Notion",
    "SQL & Looker",
    "Terraform & Kubernetes (Reading/Review)",
    "FinOps & Capacity Modeling"
  ],

  notes: [
    {
      id: "raid-logs",
      date: "Oct 2026",
      readTime: "4 min read",
      title: "Why most RAID logs fail before week three—and what works instead",
      paragraphs: [
        "Open ten corporate RAID logs and you'll find the same museum of outdated anxiety: thirty-seven rows marked 'Yellow,' zero concrete trigger dates, and owners who stopped looking at the spreadsheet after kickoff.",
        "A risk register only earns its keep when it behaves like a decision queue. Every row needs three hard constraints: a falsifiable trigger condition, a named owner with authority to spend or cut scope, and a concrete option memo attached before escalation.",
        "In practice, I cap active program risks at seven visible items per executive digest. If something drops off the top seven, it's either mitigated with evidence or converted into a tracked engineering ticket with an SLA. Calm clarity beats exhaustive spreadsheets every single time."
      ]
    },
    {
      id: "zero-drama-cutovers",
      date: "Jun 2026",
      readTime: "5 min read",
      title: "Running zero-drama migration cutovers",
      paragraphs: [
        "If a production cutover feels thrilling, something went wrong during preparation. The best migrations I've ever led were remarkably boring—short check-ins, pre-verified parity dashboards, and everyone logging off on time.",
        "The secret is separating the code launch from the risk event. Dual-write shadowing, dark launches, feature-flag cohort ramps, and rehearsed rollback drills turn a single cliff-edge weekend into a sequence of reversible Tuesday afternoon steps.",
        "My rule of thumb: if you haven't timed the rollback path in staging under realistic load, you aren't ready for Go/No-Go—no matter how green the Gantt chart looks."
      ]
    },
    {
      id: "engineering-to-cfo",
      date: "Feb 2026",
      readTime: "4 min read",
      title: "Translating architectural debt into CFO language",
      paragraphs: [
        "Engineering leaders rarely lose funding arguments because the technical problem isn't real. They lose them because they pitch the mechanism ('we need to refactor the ingestion bus') instead of the economic exposure ('each new enterprise region adds 11 weeks and $180K in manual ops').",
        "Whenever a platform program competes for annual budget, frame it across three levers finance executives immediately recognize: cost-to-serve trajectory, revenue unlock velocity, and tail-risk containment.",
        "Attach a disciplined range estimate, state the explicit cost of doing nothing for two more quarters, and give leadership a staged investment option where Phase 1 proves the ROI before committing Phase 2."
      ]
    }
  ]
};
