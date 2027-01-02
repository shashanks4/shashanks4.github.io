/**
 * Personal Portfolio Configuration — 100% Grounded in Real Experience
 * --------------------------------------------------------------------------
 * Update `name`, `email`, `linkedin`, `github`, and `location` below with
 * your personal details before deploying to GitHub Pages.
 */

window.PORTFOLIO_DATA = {
  analytics: {
    // Option A (Recommended): GoatCounter — free, privacy-first, no cookie banner
    // Create a free account at https://www.goatcounter.com/signup and enter your site code (e.g. "shashanks4")
    goatcounterCode: "",
    // Option B: Google Analytics 4 — enter your Measurement ID (e.g. "G-XXXXXXXXXX")
    ga4MeasurementId: "G-NSMX4CPT2G",
    // Option C: Cloudflare Web Analytics — enter your site beacon token
    cloudflareToken: ""
  },

  profile: {
    name: "Shashank S",
    brandLabel: "Shashank S",
    shortRole: "Technical Project Manager",
    eyebrow: "Technical Project Manager · Web, Mobile & Enterprise Software",
    intro: "Hi, I’m Shashank S — I build clarity across engineering teams.",
    headlineLead: "Shipping complex software systems from",
    headlineEmphasis: "requirements to release.",
    summary:
      "I’m a Technical Project Manager with 3+ years of experience delivering web, mobile, and enterprise software initiatives across Siemens Energy, XNode Inc, and Philips. I bridge business goals and engineering execution—translating requirements into technical specs, untangling dependencies, and driving reliable releases backed by research in cybersecurity, healthcare systems, and ML.",
    location: "United States · Open to TPM & Program Roles",
    email: "shashank24448@gmail.com",
    linkedin: "https://www.linkedin.com/in/shashank-shivanand",
    github: "https://github.com/shashanks4",
    monogram: "S",
    metrics: [
      { target: 200, prefix: "", suffix: "+", label: "Software engineering initiatives (~$1.2M value)", decimals: 0 },
      { target: 180, prefix: "$", suffix: "K", label: "Annualized savings via Jira Automation", decimals: 0 },
      { target: 1.2, prefix: "", suffix: "s", label: "Media processing after AWS migration (from 2–3 min)", decimals: 1 },
      { target: 95, prefix: "", suffix: "%+", label: "On-time delivery across 10+ Web, iOS & Android releases", decimals: 0 }
    ]
  },

  heroNodes: [
    {
      id: "siemens",
      company: "Siemens Energy",
      period: "Aug 2025 – Jul 2026",
      focus: "Enterprise Delivery & Jira Automation",
      primaryStat: "~90%",
      primaryLabel: "Milestone adherence across 200+ software initiatives",
      secondaryStat: "65 hrs/wk",
      secondaryLabel: "Eliminated via Jira Automation (~$180K/yr)",
      tertiaryStat: "20% → 100%",
      tertiaryLabel: "Jira adoption across 50+ stakeholders",
      nodes: ["Intake", "Figma Spec", "Schema Map", "Jira Rules", "Exec KPI"],
      flowCaption: "200+ concurrent software engineering tracks · ~$1.2M portfolio value"
    },
    {
      id: "xnode",
      company: "XNode Inc",
      period: "Apr 2025 – Aug 2025",
      focus: "Cloud Migration, Releases & LLM Tooling",
      primaryStat: "1.2s",
      primaryLabel: "Cut media processing from 2–3 minutes",
      secondaryStat: "95%+",
      secondaryLabel: "On-time across 10+ Web/iOS/Android releases",
      tertiaryStat: "-15%",
      tertiaryLabel: "Reduction in Mean Time to Resolution (MTTR)",
      nodes: ["PRD Parser", "API Ready", "Stress Test", "Cloud Pipe", "Release"],
      flowCaption: "16-engineer squad · Wallet MVP · 400 users · $12K revenue"
    },
    {
      id: "philips",
      company: "Philips",
      period: "Aug 2021 – Jun 2023",
      focus: "Healthcare Software & UAT Coordination",
      primaryStat: "+10%",
      primaryLabel: "Patient record processing efficiency",
      secondaryStat: "-5%",
      secondaryLabel: "Contribution to medication error reduction",
      tertiaryStat: "~12%",
      tertiaryLabel: "Increase in clinician satisfaction",
      nodes: ["Clinical Need", "User Stories", "Sprint QA", "UAT Gate", "Prod Deploy"],
      flowCaption: "Cross-functional clinicians, developers & QA release readiness"
    }
  ],

  programs: [
    {
      id: "siemens-platform",
      code: "PRG-01",
      company: "Siemens Energy",
      category: "enterprise",
      categoryLabel: "Enterprise Delivery",
      scopeMeta: "200+ software initiatives · Jira Automation · Figma",
      year: "Aug 2025 – Jul 2026",
      startYear: 2025.6,
      endYear: 2026.55,
      tone: "primary",
      barLabel: "200+ initiatives · Jira 20→100%",
      milestoneYear: 2026.25,
      visualType: "siemens-dashboard",
      title: "Portfolio Reporting Automation & Jira Transformation",
      summary:
        "Standardized milestone tracking across 200+ software engineering initiatives (~$1.2M value), automated KPI reporting with Jira Automation rules to eliminate 65 hrs/week, and scaled Jira adoption from 20% to 100%.",
      stats: [
        { value: "~90%", label: "Milestone adherence" },
        { value: "~$180K", label: "Annualized savings" },
        { value: "20→100%", label: "Jira adoption" }
      ],
      context:
        "Across 200+ concurrent software engineering initiatives (~$1.2M portfolio value), fragmented tooling and manual spreadsheet updates consumed 65 hours per week across 13 managers, obscuring cross-team dependencies and risking 2–4 week schedule slips.",
      scope:
        "Built clickable mockups and a dashboard prototype in Figma to validate workflows and win development approval from engineering and operations leads. Configured Jira project structures and custom fields, migrated legacy data via schema mapping and Excel bulk imports, automated KPI roll-ups using Jira Automation rules, and trained 50+ stakeholders.",
      risks: [
        {
          risk: "Cross-team handoff gaps across engineering, vendor, and validation tracks",
          severity: "High",
          mitigation: "Mapped end-to-end dependencies and isolated critical-path blockers early, preventing 2–4 week schedule slips."
        },
        {
          risk: "Data integrity issues during legacy-to-Jira migration across 50+ users",
          severity: "Medium",
          mitigation: "Performed schema mapping and validation via Excel bulk imports prior to cutover, followed by role-based onboarding."
        },
        {
          risk: "Delayed executive visibility into portfolio schedule health",
          severity: "Medium",
          mitigation: "Automated weekly KPI tracking via Jira Automation rules and delivered structured status and risk readouts to the Director, North America."
        }
      ],
      outcomes: [
        "Maintained ~90% milestone adherence across 200+ concurrent software engineering initiatives (~$1.2M value).",
        "Eliminated 65 hours/week of manual reporting across 13 managers (~$180K annualized savings) using Jira Automation rules.",
        "Scaled Jira adoption from 20% to 100% across 50+ stakeholders via schema-mapped Excel bulk imports and role-based training.",
        "Secured development approval, scope, and requirements sign-off for a centralized delivery platform via clickable Figma prototypes."
      ]
    },
    {
      id: "xnode-cloud",
      code: "PRG-02",
      company: "XNode Inc",
      category: "cloud",
      categoryLabel: "AWS Cloud & Releases",
      scopeMeta: "16 engineers · AWS · Azure Pipelines · Grafana",
      year: "Apr 2025 – Aug 2025",
      startYear: 2025.25,
      endYear: 2025.65,
      tone: "secondary",
      barLabel: "1.2s AWS · 95%+ releases",
      milestoneYear: 2025.55,
      visualType: "cloud-latency",
      title: "AWS Cloud Migration & Multi-Platform Release Delivery",
      summary:
        "Surfaced 2–3 minute media-processing bottlenecks in stress testing and drove an AWS cloud migration cutting processing to 1.2s—while hitting 95%+ on-time delivery across 10+ Web, iOS, and Android releases via Azure Pipelines.",
      stats: [
        { value: "1.2s", label: "Post-AWS migration" },
        { value: "95%+", label: "On-time releases" },
        { value: "16", label: "Engineers aligned" }
      ],
      context:
        "During high-load stress testing ahead of multi-platform releases, text, image, and video processing exhibited 2–3 minute response delays—putting launch timelines and user experience at risk across Web, iOS, and Android.",
      scope:
        "Flagged release risks early, coordinated engineering root-cause fixes and AWS migration sequencing, and orchestrated REST API readiness, Postman validation, Azure Pipelines CI/CD checks, and Grafana monitoring across a 16-engineer delivery team.",
      risks: [
        {
          risk: "2–3 minute media-processing latency threatening release sign-off",
          severity: "High",
          mitigation: "Isolated bottlenecks during stress testing, prioritized remediation sprints, and tracked benchmark parity through AWS cutover."
        },
        {
          risk: "Cross-platform drift between Web, iOS, Android, and backend APIs",
          severity: "Medium",
          mitigation: "Sequenced REST API contract readiness, Postman checks, and automated Azure Pipelines QA gates ahead of every release freeze."
        }
      ],
      outcomes: [
        "Reduced media processing latency from 2–3 minutes down to 1.2 seconds across text, image, and video workloads after migrating to AWS.",
        "Achieved 95%+ on-time delivery across 10+ coordinated Web, iOS, and Android releases using Azure Pipelines with a 16-engineer team.",
        "Cut production Mean Time to Resolution (MTTR) by 15% by introducing severity-based triage, Grafana observability, standard bug intake rules, and QA-to-DevOps handoffs."
      ]
    },
    {
      id: "xnode-ai-mvp",
      code: "PRG-03",
      company: "XNode Inc",
      category: "ai",
      categoryLabel: "AI & Product MVP",
      scopeMeta: "400 MVP users · $12K rev · REST APIs & Postman",
      year: "Apr 2025 – Aug 2025",
      startYear: 2025.3,
      endYear: 2025.68,
      tone: "warm",
      barLabel: "LLM PRD parser · Wallet MVP",
      milestoneYear: 2025.6,
      visualType: "llm-parser",
      title: "LLM Requirements Parser & Digital Wallet MVP",
      summary:
        "Delivered an internal LLM-powered PRD/BRD parser saving 2–3 hrs/engineer/sprint, and protected a digital wallet MVP from late KYC scope creep to ship 3rd-party REST API integrations to 400 users and $12K annual revenue.",
      stats: [
        { value: "-2–3h", label: "Prep / eng / sprint" },
        { value: "400", label: "MVP users shipped" },
        { value: "$12K", label: "Annual revenue" }
      ],
      context:
        "Manual translation of PRD/BRD documents into Jira epics and user stories drained engineering sprint prep time, while late KYC scope changes appeared just three weeks before a scheduled digital wallet MVP release.",
      scope:
        "Defined LLM input rules, structured Jira output schemas, and acceptance criteria for the internal parser. Simultaneously ran trade-off prioritization on the wallet MVP, focusing on core verification flows and 3rd-party REST API integration validated via Postman.",
      risks: [
        {
          risk: "KYC scope expansion 3 weeks before the digital wallet launch",
          severity: "High",
          mitigation: "Locked MVP boundary around core verification flows and 3rd-party REST API integration validated in Postman, deferring non-critical enhancements post-launch."
        },
        {
          risk: "Inconsistent or ambiguous LLM-generated Jira tickets",
          severity: "Medium",
          mitigation: "Standardized prompt input rules, Jira field schemas, and explicit acceptance criteria before rollout."
        }
      ],
      outcomes: [
        "Cut manual backlog preparation by 2–3 hours per engineer per sprint through automated PRD/BRD-to-Jira parsing.",
        "Shipped the digital wallet MVP on schedule to 400 users, supporting $12K in annual revenue.",
        "Established repeatable REST API integration checkpoints and clear requirements traceability between Product and Engineering."
      ]
    },
    {
      id: "philips-clinical",
      code: "PRG-04",
      company: "Philips",
      category: "enterprise",
      categoryLabel: "Healthcare Software",
      scopeMeta: "Clinicians, Devs & QA · UAT · HIPAA & GDPR",
      year: "Aug 2021 – Jun 2023",
      startYear: 2021.6,
      endYear: 2023.48,
      tone: "primary",
      barLabel: "Clinical UAT · +10% efficiency",
      milestoneYear: 2023.15,
      visualType: "clinical-flow",
      title: "Clinical Software Workflows & UAT Readiness",
      summary:
        "Translated clinical and business needs into technical user stories across clinicians, developers, and QA—improving patient record efficiency by 10%, reducing medication errors by 5%, and lifting clinician satisfaction ~12%.",
      stats: [
        { value: "+10%", label: "Record efficiency" },
        { value: "-5%", label: "Medication errors" },
        { value: "~12%", label: "Clinician CSAT" }
      ],
      context:
        "Healthcare delivery teams needed tighter translation between clinical workflows and software execution—aligned with HIPAA and GDPR privacy expectations—plus rigorous User Acceptance Testing (UAT) and predictable production deployment gates to protect patient safety.",
      scope:
        "Facilitated sprint planning, backlog refinement, and delivery tracking bridging clinicians, software developers, and QA engineers. Coordinated end-to-end UAT cycles, release readiness checks, and production deployments.",
      risks: [
        {
          risk: "Misalignment between clinical workflows and technical story specifications",
          severity: "High",
          mitigation: "Embedded clinicians directly into backlog refinement and validated acceptance criteria before sprint commitment."
        },
        {
          risk: "Release defects impacting medication and patient-record accuracy",
          severity: "High",
          mitigation: "Enforced structured UAT sign-off checklists and coordinated release readiness drills with QA and operations."
        }
      ],
      outcomes: [
        "Improved patient record processing efficiency by 10% across clinical delivery streams.",
        "Contributed to a 5% reduction in medication errors through disciplined UAT and release verification.",
        "Increased clinician satisfaction by ~12% via responsive sprint delivery and clear feedback loops."
      ]
    }
  ],

  impactLab: [
    {
      id: "jira",
      tab: "Jira Adoption",
      company: "Siemens Energy",
      title: "Enterprise Jira Adoption Across 50+ Stakeholders",
      beforeLabel: "Legacy Fragmented Tracking",
      beforeValue: "20%",
      beforeWidth: 20,
      afterLabel: "Standardized Jira Adoption",
      afterValue: "100%",
      afterWidth: 100,
      deltaBadge: "+80 pts adoption",
      detail:
        "Configured project structures and custom fields, migrated legacy records via schema mapping and Excel bulk imports, and ran role-based training so all 50+ stakeholders moved onto a single source of truth."
    },
    {
      id: "latency",
      tab: "Cloud Latency",
      company: "XNode Inc",
      title: "Text, Image & Video Media Processing Speed (AWS)",
      beforeLabel: "Pre-Migration (2–3 min avg ~150s)",
      beforeValue: "~150s",
      beforeWidth: 100,
      afterLabel: "Post-AWS Migration",
      afterValue: "1.2s",
      afterWidth: 4,
      deltaBadge: "125× faster response",
      detail:
        "Surfaced 2–3 minute response delays during stress testing, flagged release risks, drove engineering fixes, and coordinated the AWS cloud migration to hit 1.2s processing across workloads."
    },
    {
      id: "reporting",
      tab: "Reporting Automation",
      company: "Siemens Energy",
      title: "Weekly Manual Status Reporting Eliminated",
      beforeLabel: "Manual Reporting (13 Managers)",
      beforeValue: "65 hrs/wk",
      beforeWidth: 100,
      afterLabel: "Jira Automation Rules",
      afterValue: "Automated",
      afterWidth: 8,
      deltaBadge: "~$180K annualized savings",
      detail:
        "Replaced manual weekly spreadsheet roll-ups across 13 managers with Jira Automation rules and concise executive status and risk readouts for the Director, North America."
    },
    {
      id: "mttr",
      tab: "Incident MTTR",
      company: "XNode Inc",
      title: "Production Triage & Incident Resolution Speed",
      beforeLabel: "Ad-hoc Bug Intake Baseline",
      beforeValue: "100%",
      beforeWidth: 100,
      afterLabel: "Severity Triage + Grafana",
      afterValue: "85% (-15%)",
      afterWidth: 85,
      deltaBadge: "-15% MTTR",
      detail:
        "Cut Mean Time to Resolution by 15% by introducing severity-based triage, Grafana monitoring visibility, standard bug intake rules, and crisp QA-to-DevOps handoff workflows."
    }
  ],

  timeline: [
    {
      id: "siemens-timeline",
      programId: "siemens-platform",
      label: "Siemens Energy",
      sub: "Technical Project Manager",
      period: "Aug 2025 – Jul 2026",
      startYear: 2025.6,
      endYear: 2026.55,
      tone: "primary",
      barLabel: "200+ initiatives · $180K saved",
      milestoneYear: 2026.25
    },
    {
      id: "xnode-timeline",
      programId: "xnode-cloud",
      label: "XNode Inc",
      sub: "Technical Project Manager",
      period: "Apr 2025 – Aug 2025",
      startYear: 2025.25,
      endYear: 2025.65,
      tone: "warm",
      barLabel: "1.2s AWS · LLM · Wallet",
      milestoneYear: 2025.55
    },
    {
      id: "living-icons-timeline",
      programId: null,
      label: "Living Icons",
      sub: "PM (Apprenticeship)",
      period: "Nov 2023 – Sep 2024",
      startYear: 2023.83,
      endYear: 2024.75,
      tone: "warm",
      barLabel: "AI/AR · AWS · +15% adopt",
      milestoneYear: 2024.65
    },
    {
      id: "ub-timeline",
      programId: null,
      label: "University at Buffalo",
      sub: "M.S. MIS (STEM) · 3.97/4.0",
      period: "Graduated Jun 2024",
      startYear: 2023.6,
      endYear: 2024.48,
      tone: "secondary",
      barLabel: "M.S. MIS · 3.97/4.0",
      milestoneYear: 2024.42
    },
    {
      id: "philips-timeline",
      programId: "philips-clinical",
      label: "Philips",
      sub: "Project Coordinator",
      period: "Aug 2021 – Jun 2023",
      startYear: 2021.6,
      endYear: 2023.48,
      tone: "primary",
      barLabel: "Clinical UAT · +10% eff.",
      milestoneYear: 2023.15
    },
    {
      id: "jkt-timeline",
      programId: null,
      label: "JK TechnoSoft",
      sub: "Frontend Developer",
      period: "Jan 2020 – Sep 2020",
      startYear: 2020.0,
      endYear: 2020.75,
      tone: "secondary",
      barLabel: "C# MVC · JS Fetch",
      milestoneYear: 2020.68
    }
  ],

  experience: [
    {
      period: "Aug 2025 – Jul 2026",
      role: "Technical Project Manager",
      company: "Siemens Energy",
      highlights: [
        { tag: "Delivery Predictability", programId: "siemens-platform", text: "Maintained ~90% milestone adherence across 200+ concurrent software engineering initiatives (~$1.2M value) by establishing standardized milestone tracking, sequencing deliverables, and leading weekly schedule health checks." },
        { tag: "Dependency & Risk", programId: "siemens-platform", text: "Prevented 2–4 week schedule slips across software engineering, vendor, and validation tracks by mapping cross-team handoffs, isolating critical-path blockers early, and driving risk mitigation plans with Engineering." },
        { tag: "Technical Sign-Off", programId: "siemens-platform", text: "Secured development approval, scope, and requirements sign-off for a centralized delivery platform by building clickable mockups and a dashboard prototype in Figma to validate workflows with engineering and operations leads." },
        { tag: "Reporting Automation", programId: "siemens-platform", text: "Eliminated 65 hours/week of manual reporting across 13 managers (~$180K annualized savings) by building Jira Automation rules for KPI tracking and delivering weekly portfolio status and risk readouts to the Director, North America." },
        { tag: "Platform Adoption", programId: "siemens-platform", text: "Scaled Jira adoption from 20% to 100% across 50+ stakeholders, configuring project structures and custom fields, migrating legacy data via schema mapping and Excel bulk imports, and implementing role-based training." }
      ]
    },
    {
      period: "Apr 2025 – Aug 2025",
      role: "Technical Project Manager",
      company: "XNode Inc",
      highlights: [
        { tag: "Multi-Platform Releases", programId: "xnode-cloud", text: "Delivered Web, iOS, and Android releases across a 16-engineer team, sequencing REST API readiness, Azure Pipelines CI/CD checks, automated QA, and deployment dependencies to hit 95%+ on-time delivery across 10+ releases." },
        { tag: "AWS Cloud Migration", programId: "xnode-cloud", text: "Surfaced 2–3 minute response delays and media-processing slowdowns during stress testing; flagged release risks, drove engineering fixes, and coordinated an AWS cloud migration cutting processing to 1.2 seconds across text, image, and video workloads." },
        { tag: "MVP Scope & APIs", programId: "xnode-ai-mvp", text: "Protected a digital wallet launch from KYC scope changes 3 weeks before release by prioritizing core verification flows and 3rd-party REST API integration validated with Postman, shipping the MVP to 400 users and supporting $12K in annual revenue." },
        { tag: "LLM Automation", programId: "xnode-ai-mvp", text: "Led delivery of an internal LLM-powered PRD/BRD parser, defining input rules, Jira output structure, and acceptance criteria to turn product specs into epics and stories—cutting manual backlog prep by 2–3 hours per engineer per sprint." },
        { tag: "Incident Triage", programId: "xnode-cloud", text: "Cut Mean Time to Resolution (MTTR) by 15% by setting up severity-based triage, Grafana monitoring, standard bug intake rules, and clear QA-to-DevOps handoffs." }
      ]
    },
    {
      period: "Nov 2023 – Sep 2024",
      role: "Project Manager (Apprenticeship)",
      company: "Living Icons",
      highlights: [
        { tag: "AI & AR Delivery", text: "Managed AI- and AR-driven digital initiatives end to end, translating business objectives and user research into project scope, requirements, deliverables, and execution plans." },
        { tag: "Trello Planning", text: "Developed and maintained project timelines in Trello, tracking milestones, task ownership, dependencies, and deliverables to monitor progress and keep cross-functional teams aligned." },
        { tag: "AWS Architecture", text: "Drove the evaluation of AWS cloud architecture in collaboration with the Solution Architect, assessing scalability, infrastructure requirements, and technical trade-offs; presented infrastructure budget estimates and recommendations to founders to support decision-making." },
        { tag: "Leadership Reporting", text: "Reported project status, milestone progress, emerging risks, and market insights to founders and leadership, providing visibility into execution and supporting decisions on priorities and project direction." },
        { tag: "Confluence Docs", text: "Maintained project documentation in Confluence, centralizing project information and updates to improve visibility and knowledge sharing across cross-functional teams." },
        { tag: "Digital Transformation", text: "Facilitated cross-functional execution of digital transformation initiatives, contributing to a 10% improvement in internal processes and user experience." },
        { tag: "Figma Wireframing", text: "Developed high-fidelity Figma wireframes for AI-driven mobile features, translating user needs into design requirements and contributing to a 15% increase in adoption." },
        { tag: "AI & AR Research", text: "Conducted user, market, and competitor research on emerging AI and AR technologies, identifying opportunities for personalized customer engagement and delivering quarterly insights to inform strategic planning." }
      ]
    },
    {
      period: "Aug 2021 – Jun 2023",
      role: "Project Coordinator",
      company: "Philips",
      highlights: [
        { tag: "Clinical Delivery", programId: "philips-clinical", text: "Improved patient record processing efficiency by 10% by translating clinical and business needs into technical user stories and running sprint planning, backlog refinement, and delivery tracking across clinicians, developers, and QA teams—aligned with HIPAA and GDPR privacy requirements." },
        { tag: "UAT & Release Readiness", programId: "philips-clinical", text: "Coordinated User Acceptance Testing (UAT), production deployments, and release readiness activities, contributing to a 5% reduction in medication errors and a ~12% increase in clinician satisfaction." }
      ]
    },
    {
      period: "Jan 2020 – Sep 2020",
      role: "Frontend Developer",
      company: "JK TechnoSoft",
      highlights: [
        { tag: "MVC Design Patterns", text: "Authored and developed projects on design patterns for the MVC framework using C#, documented and published on GitHub." },
        { tag: "Weather App (Fetch API)", text: "Architected a weather prediction app using JavaScript’s Fetch API for real-time data retrieval and display." },
        { tag: "Workflow Design", text: "Designed web application workflows using draw.io, illustrating the flow of the design patterns." }
      ]
    }
  ],

  education: {
    school: "University at Buffalo",
    degree: "Master of Science — Management Information Systems (STEM)",
    date: "June 2024",
    gpa: "3.97 / 4.0 CGPA",
    summary:
      "STEM-designated graduate training bridging enterprise software architecture, data analytics, systems design, and IT project governance."
  },

  certifications: [
    {
      code: "PSM",
      name: "Professional Scrum Master",
      focus: "Agile execution, sprint facilitation & impediment removal"
    },
    {
      code: "PSPO",
      name: "Professional Scrum Product Owner",
      focus: "Backlog prioritization, value delivery & stakeholder alignment"
    },
    {
      code: "LSSGB",
      name: "Lean Six Sigma Green Belt",
      focus: "Process optimization, root-cause analysis & waste reduction"
    },
    {
      code: "SAFe",
      name: "SAFe Practitioner",
      focus: "Scaled agile delivery across multi-team enterprise programs"
    }
  ],

  patent: {
    number: "202241018913",
    status: "Patent Pending · Ongoing",
    title: "A System for Detecting GAN Generated Fake Influential Images in Social Media Using Counter GAN",
    summary:
      "An ongoing patent describing a counter-GAN computer-vision architecture engineered to detect manipulated, GAN-generated influential imagery circulating on social media platforms."
  },

  publications: [
    {
      publisher: "IGI Global",
      date: "Oct 10, 2024",
      domain: "Cybersecurity",
      title: "Bridging the Gap: A Comparative Study of CIS and NIST Cybersecurity Frameworks",
      summary:
        "Compares CIS Controls’ prioritized Implementation Groups for immediate adoption with the NIST Cybersecurity Framework’s six-function, risk-based approach spanning assessment, continuous monitoring, incident response, and compliance resilience.",
      url: "https://www.igi-global.com/chapter/bridging-the-gap/358652"
    },
    {
      publisher: "Springer",
      date: "Jul 10, 2023",
      domain: "Healthcare & Full-Stack",
      title: "A Novel Approach for the Enterprise Hospital Management Application with Full Stack Development",
      summary:
        "Proposes an Electronic Medical Records (EMR) framework built with AngularJS, JavaScript, Java, and PL/SQL to replace paper hospital records—reducing medical errors and improving point-of-care accuracy and patient data management.",
      url: "https://link.springer.com/chapter/10.1007/978-981-19-9638-2_31"
    },
    {
      publisher: "IJEAT",
      date: "Apr 12, 2020",
      domain: "Machine Learning",
      title: "Smart Agriculture Monitoring System using ML",
      summary:
        "Published in the International Journal of Engineering and Advanced Technology (Vol. 9, Issue 4), applying machine learning to monitor agricultural conditions and enable data-driven farming decisions.",
      url: "https://www.ijeat.org/download/volume-9-issue-4/"
    }
  ],

  skillGroups: [
    {
      id: "tpm",
      label: "Technical Project & Program Management",
      short: "Delivery & Architecture",
      skills: [
        "Technical Project Planning",
        "End-to-End Delivery",
        "Scope Management",
        "Timeline & Milestone Tracking",
        "Risk & Issue Management",
        "Dependency Management",
        "Change Management",
        "SDLC",
        "Software Architecture",
        "Agile & Scrum",
        "Sprint Planning",
        "Requirements Gathering",
        "Backlog Management",
        "REST API Integration",
        "Release Planning",
        "HIPAA & GDPR Compliance"
      ]
    },
    {
      id: "stakeholder",
      label: "Stakeholder Management",
      short: "Alignment & Reporting",
      skills: [
        "Cross-Functional Stakeholder Alignment",
        "Stakeholder Communication",
        "Meeting Facilitation",
        "Executive Status Reporting"
      ]
    },
    {
      id: "tools",
      label: "Cloud, DevOps, Tools & Analytics",
      short: "Stack & Data",
      skills: [
        "AWS",
        "Azure DevOps",
        "Azure Pipelines",
        "Grafana",
        "Postman",
        "GitHub",
        "Jira",
        "Jira Automation",
        "Confluence",
        "Figma",
        "draw.io",
        "Microsoft Project",
        "Smartsheet",
        "Trello",
        "Excel",
        "Power BI",
        "Tableau",
        "SQL",
        "Python",
        "C#",
        "JavaScript"
      ]
    }
  ],

  marqueeTools: [
    "AWS",
    "Azure Pipelines",
    "Grafana",
    "REST APIs",
    "Postman",
    "GitHub",
    "Jira",
    "Confluence",
    "Figma",
    "draw.io",
    "SQL",
    "Python",
    "C#",
    "JavaScript",
    "Power BI",
    "Tableau",
    "HIPAA",
    "GDPR",
    "Agile & Scrum",
    "SDLC"
  ],

  parserPresets: [
    {
      id: "kyc",
      label: "KYC Verification (Wallet)",
      input: `Feature: Digital Wallet MVP — Core KYC Verification
- Integrate 3rd-party identity verification API with idempotent retry logic
- Defer non-critical enhanced document checks until post-MVP release
- Enforce encrypted audit logging for compliance sign-off
- Target launch readiness across Web, iOS, and Android cohorts (400 users)`,
      epic: "EPIC-104 · Wallet MVP — Core KYC & Launch Readiness",
      stories: [
        { key: "STORY-1", title: "Integrate 3rd-party KYC verification API", pts: 5, priority: "P0", ac: "Handles timeout/5xx retry safely with webhook status reconciliation." },
        { key: "STORY-2", title: "Defer secondary KYC enhancements to Phase 2", pts: 2, priority: "P1", ac: "Feature-flag isolates MVP scope; zero regression on core onboarding." },
        { key: "STORY-3", title: "Emit compliance audit events for every verification", pts: 3, priority: "P0", ac: "100% of pass/fail transitions logged with anonymized user ref & timestamp." }
      ],
      deps: ["3rd-Party KYC Sandbox Credentials", "AppSec Encryption Review", "iOS / Android API Contract Freeze"]
    },
    {
      id: "media",
      label: "Media Cloud Pipeline",
      input: `Feature: Async Media Processing Cloud Migration
- Move text, image, and video workloads off legacy synchronous queue
- Add automated stress-test benchmark gate before production cutover
- Reduce end-to-end processing latency from 2–3 minutes toward 1.2s target
- Configure severity-based triage alerts for DevOps on-call handoff`,
      epic: "EPIC-208 · Cloud Media Pipeline Latency Remediation",
      stories: [
        { key: "STORY-1", title: "Provision async cloud worker pool for media workloads", pts: 5, priority: "P0", ac: "Processes text, image, and video payloads concurrently without blocking API." },
        { key: "STORY-2", title: "Automate stress-test latency gate in CI", pts: 3, priority: "P0", ac: "Build flags release risk if p95 exceeds 1.5s target baseline." },
        { key: "STORY-3", title: "Standardize Sev-1/Sev-2 QA-to-DevOps triage runbook", pts: 2, priority: "P1", ac: "Bug intake tags route directly with reproduction logs & SLA owner." }
      ],
      deps: ["Cloud IAM & Quota Approval", "Staging Load-Test Dataset", "DevOps Alerting Webhook"]
    },
    {
      id: "clinical",
      label: "Clinical Alert Workflow",
      input: `Feature: Patient Record & Medication Verification Flow
- Surface dosage mismatch warnings inside clinician intake workflow
- Capture structured UAT feedback directly from nursing & QA reviewers
- Ensure zero data loss during nightly record synchronization
- Track clinician satisfaction and record processing time post-deploy`,
      epic: "EPIC-312 · Clinical Record Accuracy & UAT Readiness",
      stories: [
        { key: "STORY-1", title: "Implement dosage mismatch alert inside intake screen", pts: 5, priority: "P0", ac: "Clinician sees actionable warning before saving medication order." },
        { key: "STORY-2", title: "Execute structured UAT checklist with clinician cohort", pts: 3, priority: "P0", ac: "All critical clinical scenarios signed off prior to release gate." },
        { key: "STORY-3", title: "Verify nightly patient record sync parity", pts: 3, priority: "P1", ac: "Automated reconciliation confirms zero dropped records post-cutover." }
      ],
      deps: ["Clinical SME Sign-Off", "UAT Staging Environment", "QA Regression Suite Pass"]
    }
  ]
};
