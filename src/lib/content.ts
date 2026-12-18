// All marketing content lives here so replacing placeholders is a one-file job.
// ILLUSTRATIVE = not verified client data. Flip per case study once real, approved data is inserted.

export const guarantees = [
  "Scope fixed before build starts",
  "Tests ship with the code",
  "Safety gates before data leaves the pipeline",
  "You own the IP",
  "Documented handoff, no hostage knowledge",
  "Written weekly status",
  "Architecture decisions recorded",
];

export type Persona = {
  id: string;
  label: string;
  pains: string[];
  proofFocus: string;
  proofPoints: string[];
  cta: { label: string; href: string };
};

export const personas: Persona[] = [
  {
    id: "founders",
    label: "Founders & CEOs",
    pains: [
      "Open-ended agency work with no fixed outcome or end date",
      "Unclear who owns the code, models and data afterwards",
      "A prototype that impressed in a demo but can't be relied on",
    ],
    proofFocus: "Outcomes, IP ownership and predictable scope",
    proofPoints: [
      "Written scope and acceptance criteria before any build",
      "IP assignment and a full repository handoff",
      "A fixed-scope track with defined deliverables",
    ],
    cta: { label: "Scope an outcome", href: "/contact?persona=founders&track=build" },
  },
  {
    id: "ctos",
    label: "CTOs & DevOps",
    pains: [
      "Pipelines that only one engineer understands",
      "No gates between experimental output and production data",
      "Missing tests and no reproducible environment",
    ],
    proofFocus: "Architecture, safety gates, CI/tests and handoff",
    proofPoints: [
      "Module-level teardown of our own pipeline, tests included",
      "Safety checks as a distinct stage, not an afterthought",
      "Architecture docs and runbooks as part of delivery",
    ],
    cta: { label: "Book an architecture audit", href: "/contact?persona=ctos&track=audit" },
  },
  {
    id: "hr",
    label: "HR & Ops",
    pains: [
      "Contractor catalogs where nobody vouches for delivery",
      "Vendors that disappear after the kickoff call",
      "Hard to explain to the business what is actually being built",
    ],
    proofFocus: "Vetting and delivery reliability",
    proofPoints: [
      "One accountable delivery lead per engagement",
      "Plain-language status the wider business can read",
      "Clear boundaries on what we will and won't take on",
    ],
    cta: { label: "Talk to a delivery lead", href: "/contact?persona=hr&track=pod" },
  },
  {
    id: "pms",
    label: "Project Managers",
    pains: [
      "Status updates that arrive late or say nothing",
      "Scope creep with no change-control path",
      "Hand-offs with no definition of done",
    ],
    proofFocus: "Cadence, service levels and reporting",
    proofPoints: [
      "Weekly written status against the agreed scope",
      "Change requests logged and priced before work starts",
      "Definition of done agreed in step one",
    ],
    cta: { label: "Agree a cadence", href: "/contact?persona=pms&track=pod" },
  },
];

export const industries = [
  "SaaS & software",
  "Financial services",
  "Logistics & supply chain",
  "Healthcare operations",
  "Education & EdTech",
  "Professional services",
  "Retail & marketplaces",
  "Public sector & NGOs",
];

export type Capability = {
  id: string;
  title: string;
  bottleneck: string;
  system: string;
  artifact: string;
};

export const capabilities: Capability[] = [
  {
    id: "ai-ml",
    title: "AI / ML",
    bottleneck: "A model or LLM prototype nobody can measure, trust or maintain.",
    system:
      "An evaluated pipeline: data contracts, a repeatable evaluation harness, guardrails and a deployment path.",
    artifact: "Evaluation report, versioned pipeline repo and model/prompt runbook.",
  },
  {
    id: "data",
    title: "Data Science & Analytics",
    bottleneck: "Decisions run on spreadsheets that are rebuilt by hand every cycle.",
    system:
      "Automated ingestion, tested transformations and a reporting layer the business can read without an analyst.",
    artifact: "Documented data model, scheduled reports and metric definitions.",
  },
  {
    id: "web",
    title: "Web Development",
    bottleneck: "A site or portal that is slow to change and impossible to hand to a new team.",
    system:
      "A typed, tested, accessible web application with a component library and a content workflow.",
    artifact: "Production codebase, component docs and deployment pipeline.",
  },
  {
    id: "devops",
    title: "DevOps",
    bottleneck: "Releases depend on one person, and nobody is sure what is running where.",
    system:
      "Infrastructure as code, CI with real gates, observability and rollback you have actually rehearsed.",
    artifact: "CI/CD configuration, infrastructure repo and an on-call runbook.",
  },
];

export type Stage = {
  id: string;
  file: string;
  title: string;
  role: string;
  inputs: string;
  outputs: string;
};

// Module names come from the openmind-client-hunter repo. Role descriptions are written at a
// deliberately general level — verify each against the repository before launch (see README).
export const pipelineStages: Stage[] = [
  {
    id: "sources",
    file: "sources/",
    title: "Sources",
    role: "Source adapters, one per input. Each adapter hands raw records to the pipeline in a common shape so new sources don't touch downstream code.",
    inputs: "Configured source definitions",
    outputs: "Raw records",
  },
  {
    id: "extraction",
    file: "extraction.py",
    title: "Extraction",
    role: "Turns raw records into structured fields the rest of the pipeline can reason about.",
    inputs: "Raw records",
    outputs: "Structured candidate records",
  },
  {
    id: "scoring",
    file: "scoring.py",
    title: "Scoring",
    role: "Ranks candidates against the criteria in agency_profile.toml, so ranking logic is configuration plus tested code, not hidden judgement.",
    inputs: "Structured records + agency_profile.toml",
    outputs: "Scored candidates",
  },
  {
    id: "safety",
    file: "safety.py",
    title: "Safety gate",
    role: "A distinct stage that checks records before anything is stored or reported. Candidates that fail are held back rather than silently passed on.",
    inputs: "Scored candidates",
    outputs: "Approved records + rejections",
  },
  {
    id: "db",
    file: "db.py",
    title: "Persistence",
    role: "Stores approved records so runs are inspectable and repeatable.",
    inputs: "Approved records",
    outputs: "Stored opportunities",
  },
  {
    id: "report",
    file: "report.py",
    title: "Reporting",
    role: "Produces the human-readable output, including the opportunities.json export.",
    inputs: "Stored opportunities",
    outputs: "Report + opportunities.json",
  },
  {
    id: "tests",
    file: "tests/",
    title: "Automated tests",
    role: "Automated tests that cover the modules above so changes can be verified before they are trusted. Orchestrated end to end by pipeline.py.",
    inputs: "Module code",
    outputs: "Pass / fail per change",
  },
];

export const cliSnippet = `# ILLUSTRATIVE — confirm commands/flags against the repo
$ python pipeline.py --config agency_profile.toml
`;

export const sampleOutput = `{
  "_note": "ILLUSTRATIVE SAMPLE SHAPE — replace with sanitized real output",
  "opportunities": [
    {
      "id": "opp-0001",
      "source": "example-source",
      "title": "Example opportunity title",
      "score": 0.00,
      "safety": { "passed": true }
    }
  ]
}`;

export type Track = {
  id: "audit" | "build" | "pod";
  name: string;
  bestFor: string;
  youGet: string[];
  shape: string;
};

export const tracks: Track[] = [
  {
    id: "audit",
    name: "Audit & Architecture Sprint",
    bestFor: "You have a system, prototype or idea and need an honest technical read before committing budget.",
    youGet: [
      "Written findings and risk register",
      "Target architecture with trade-offs",
      "A scoped, sequenced build plan",
    ],
    shape: "Short, time-boxed. [Duration — confirm]",
  },
  {
    id: "build",
    name: "Fixed-Scope Build",
    bestFor: "The outcome is clear and you want a defined deliverable, not an open-ended retainer.",
    youGet: [
      "Agreed scope and acceptance criteria",
      "Tested code in your repository",
      "Runbook and handoff session",
    ],
    shape: "Fixed deliverables, milestone-based. [Terms — confirm]",
  },
  {
    id: "pod",
    name: "Dedicated Delivery Pod",
    bestFor: "You have an ongoing roadmap and need a small accountable team embedded alongside yours.",
    youGet: [
      "A named delivery lead and engineers",
      "Weekly written status and planning cadence",
      "Capacity you can adjust with notice",
    ],
    shape: "Ongoing, monthly review. [Terms — confirm]",
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  buyer: string;
  area: string;
  illustrative: boolean;
  challenge: string;
  solution: string;
  outcomes: { label: string; value: string }[];
  approach: string[];
  artifacts: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "reporting-automation",
    title: "From weekly spreadsheet rebuilds to a tested reporting pipeline",
    buyer: "Operations leadership",
    area: "Data Science & Analytics",
    illustrative: true,
    challenge:
      "Leadership reporting was rebuilt by hand each week from several exports, so numbers drifted and nobody could explain a changed figure.",
    solution:
      "Automated ingestion with tested transformations, written metric definitions and a scheduled report the business can read directly.",
    outcomes: [
      { label: "Report prep time", value: "Days → hours" },
      { label: "Metric definitions documented", value: "100% of reported KPIs" },
      { label: "Manual copy-paste steps", value: "Eliminated" },
    ],
    approach: [
      "Inventory every source and reporting consumer",
      "Define each metric in writing and agree it with its owner",
      "Build transformations with automated tests",
      "Schedule delivery and hand off with a runbook",
    ],
    artifacts: ["Data model doc", "Transformation repo with tests", "Metric dictionary"],
  },
  {
    slug: "release-pipeline",
    title: "Making releases routine instead of a senior-engineer event",
    buyer: "CTO / Head of Engineering",
    area: "DevOps",
    illustrative: true,
    challenge:
      "Every release needed one specific engineer, manual steps and a nervous afternoon. Rollbacks had never been rehearsed.",
    solution:
      "CI with real gates, infrastructure as code, observability on the critical path and a rehearsed rollback documented in a runbook.",
    outcomes: [
      { label: "Release owner", value: "Any trained engineer" },
      { label: "Manual deploy steps", value: "Reduced to approval only" },
      { label: "Rollback", value: "Rehearsed and documented" },
    ],
    approach: [
      "Map the current release path and its failure points",
      "Codify infrastructure and build steps",
      "Add test and safety gates to CI",
      "Rehearse rollback with the team",
    ],
    artifacts: ["CI/CD config", "Infrastructure repo", "On-call runbook"],
  },
  {
    slug: "llm-evaluation-harness",
    title: "Turning an LLM prototype into something that can be measured",
    buyer: "Founder / CEO",
    area: "AI / ML",
    illustrative: true,
    challenge:
      "A promising LLM demo had no way to tell whether a prompt or model change made things better or worse.",
    solution:
      "A repeatable evaluation harness with a labelled sample set, regression checks and guardrails around the production path.",
    outcomes: [
      { label: "Changes evaluated before release", value: "Every prompt/model change" },
      { label: "Known failure categories", value: "Catalogued and tracked" },
      { label: "Hand-off", value: "Evaluation repo + runbook" },
    ],
    approach: [
      "Define what “good” means with the product owner",
      "Build a labelled evaluation set",
      "Automate regression runs",
      "Add guardrails and monitoring",
    ],
    artifacts: ["Evaluation report", "Pipeline repo", "Model/prompt runbook"],
  },
  {
    slug: "portal-rebuild",
    title: "A customer portal the next team can actually change",
    buyer: "Project Manager / Product",
    area: "Web Development",
    illustrative: true,
    challenge:
      "A legacy portal was slow to change, inaccessible on mobile and had no tests, so every release carried risk.",
    solution:
      "A typed, tested, accessible rebuild with a documented component library and a content workflow non-engineers can use.",
    outcomes: [
      { label: "Accessibility", value: "Audited against WCAG 2.2 AA" },
      { label: "Automated test coverage", value: "Critical paths covered" },
      { label: "Change lead time", value: "Measured and reported weekly" },
    ],
    approach: [
      "Agree the definition of done and priority journeys",
      "Build the component library first",
      "Migrate journeys behind feature flags",
      "Hand off with documentation",
    ],
    artifacts: ["Production codebase", "Component docs", "Deployment pipeline"],
  },
];

export const method = [
  {
    step: "01",
    title: "Diagnose & Scope",
    body: "We interrogate the problem before proposing a solution. You receive a written scope, acceptance criteria and a plain-language risk list.",
  },
  {
    step: "02",
    title: "Architect & Verify",
    body: "We design the system, record the decisions, and prove the risky parts with tests and safety gates before the full build.",
  },
  {
    step: "03",
    title: "Ship & Hand Off",
    body: "We deliver into your environment with documentation, a runbook and a handoff session, so you are not dependent on us to run it.",
  },
];

export const notAFit = [
  "Cheap one-off brochure sites",
  "Unvetted CV dumps or staffing catalogs",
  "Black-hat scraping or anything that bypasses consent or access controls",
];

export const timelines = ["ASAP (within 2 weeks)", "This quarter", "Next quarter", "Just exploring"];
