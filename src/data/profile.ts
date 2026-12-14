/**
 * Everything about the person lives here. Edit this file to update the site.
 * Rule: only facts that can be backed up. No invented metrics, titles or certifications.
 */

export const profile = {
  name: "Abdullah Amer",
  nameAr: "عبدالله عامر",
  headline: "IT Infrastructure & Systems Engineer",
  subhead: "Infrastructure · Cybersecurity · Automation · Technical Consulting",
  location: "Egypt",
  yearsExperience: 11,
  github: "https://github.com/Abdullah1Amer",
  githubUser: "Abdullah1Amer",
  site: "https://abdullah1amer.github.io/",
  // Add these when you are ready to publish them. Empty values hide the matching buttons.
  linkedin: "",
  email: "",
  cv: "",
  summary: [
    "I design, build and run IT environments for organizations that need them to just work: servers and virtualization, identity and endpoint management, networks, backups and the security controls around them.",
    "I currently work as a senior system administrator and also consult independently, taking businesses from scattered PCs to a managed domain, and from manual paperwork to small purpose-built tools. I write the automation and internal software myself when an off-the-shelf product doesn't fit.",
  ],
  mindset: [
    { title: "Evidence over adjectives", body: "Every claim on this site maps to a running system, a repo or a document. If it isn't verified, it's labelled as planned." },
    { title: "Secure by default", body: "Least privilege, one owner for admin rights, backups before changes, and secrets kept out of code." },
    { title: "Automate the second time", body: "If I do something twice by hand, the third time it's a script, a policy or a tool." },
    { title: "Business first", body: "I scope technology to the problem, the budget and the people who will maintain it after me." },
  ],
  problems: [
    "Small and mid-size companies running on unmanaged PCs with no central identity, policy or backup",
    "Single physical servers with no virtualization, recovery plan or room to grow",
    "Repetitive admin work (asset tracking, clearances, portal downloads, quotations) still done by hand",
    "Security that depends on consumer tools and individual habits instead of policy",
  ],
};

export const expertise = [
  { area: "Infrastructure & Virtualization", points: ["Proxmox VE hosts and VM backup scheduling", "Windows Server 2022, Active Directory and DNS", "File services with off-site / cloud backup"] },
  { area: "Systems Administration", points: ["Group Policy and OU design per department", "Windows 11 endpoint provisioning and patch packages", "Remote support and maintenance windows"] },
  { area: "Cybersecurity & SOC", points: ["Windows event log (EVTX) analysis mapped to MITRE ATT&CK", "Detection rules and PowerShell threat hunting", "Endpoint hardening, AV consolidation, DNS filtering"] },
  { area: "Networking", points: ["Office network and internet setup", "Low-current / structured cabling design for new sites", "VoIP solution consulting"] },
  { area: "Automation & Internal Tools", points: ["PowerShell", "Browser extensions (Manifest V3)", "n8n workflows", "React / Node / PostgreSQL internal apps"] },
  { area: "Cloud & DevSecOps", points: ["Firebase Auth, Firestore and Hosting", "Vercel deployments, GitHub Actions", "Docker; web app security testing with Burp Suite (studying)"] },
];

export type Evidence = "production" | "project" | "learning";

/** Interactive technology matrix. `evidence` says where the skill was used, not a self-rating. */
export const techMatrix: { group: string; items: { name: string; evidence: Evidence; where: string }[] }[] = [
  {
    group: "Infrastructure",
    items: [
      { name: "Proxmox VE", evidence: "production", where: "Built and runs a client's hypervisor with two server VMs and scheduled vzdump backups" },
      { name: "Windows Server 2022", evidence: "production", where: "Domain controller and file server VMs" },
      { name: "Active Directory", evidence: "production", where: "Domain with one OU per department and per-user accounts" },
      { name: "Group Policy", evidence: "production", where: "Endpoint policy, restrictions and Defender management" },
      { name: "DNS", evidence: "production", where: "DC-hosted DNS, including category blocking" },
      { name: "Backup & recovery", evidence: "production", where: "VM backups plus cloud copy of file shares" },
    ],
  },
  {
    group: "Security",
    items: [
      { name: "MITRE ATT&CK", evidence: "project", where: "EVTX investigation mapped to techniques" },
      { name: "Event log analysis", evidence: "project", where: "Windows EVTX hunting with IOC tracking" },
      { name: "Detection engineering", evidence: "project", where: "Multi-SIEM detection rules from findings" },
      { name: "Microsoft Defender", evidence: "production", where: "Chosen to replace consumer AV via GPO" },
      { name: "Webhook security", evidence: "project", where: "HMAC signature checks and idempotency in Aqaratkom" },
      { name: "Burp Suite", evidence: "learning", where: "Four-week web security and DevSecOps study plan" },
    ],
  },
  {
    group: "Networking",
    items: [
      { name: "Office LAN / Internet", evidence: "production", where: "Network and connectivity setup for client sites" },
      { name: "Low-current design", evidence: "production", where: "ELV and network layout for a new 15–30 seat HQ" },
      { name: "VoIP", evidence: "project", where: "Consulting for a multi-country small office" },
    ],
  },
  {
    group: "Automation & Dev",
    items: [
      { name: "PowerShell", evidence: "production", where: "Endpoint packages and threat-hunting scripts" },
      { name: "TypeScript / React", evidence: "project", where: "Aqaratkom, ITAM front end, this site" },
      { name: "Node.js / Express", evidence: "project", where: "ITAM and Aqaratkom APIs" },
      { name: "PostgreSQL", evidence: "project", where: "ITAM schema with triggers, views and generated columns" },
      { name: "Chrome Extensions (MV3)", evidence: "production", where: "Bulk e-invoice export tool" },
      { name: "n8n", evidence: "learning", where: "Knowledge-capture bot and personal assistant, in early build" },
    ],
  },
  {
    group: "Cloud & DevOps",
    items: [
      { name: "Firebase", evidence: "production", where: "Engineers portal on a custom domain (Auth, Firestore, Hosting)" },
      { name: "Vercel", evidence: "project", where: "Aqaratkom deployment" },
      { name: "GitHub Actions", evidence: "project", where: "This site's build, sync, checks and deploy" },
      { name: "Docker", evidence: "project", where: "Containerized services" },
      { name: "Kubernetes", evidence: "project", where: "Container orchestration" },
    ],
  },
];

/** Professional timeline. Dates are only shown where they are confirmed. */
export const experience = [
  {
    period: "Present",
    title: "Senior System Administrator",
    org: "Enterprise IT environment (employer not named here)",
    points: [
      "Runs day-to-day systems administration and IT operations",
      "Writes the monthly IT activities report for the management board",
      "Designed and is building an internal IT asset management system (see the ITAM case study)",
    ],
  },
  {
    period: "Present",
    title: "IT Consultant (part-time, on-site weekly)",
    org: "Al Shams Services & Supplies",
    points: [
      "Owns the company's IT infrastructure, policies, vendors and roadmap",
      "Built the virtualization host, domain and backup strategy; launched the engineers portal",
      "Designing the electrical and low-current infrastructure for the new headquarters",
    ],
  },
  {
    period: "Ongoing",
    title: "Independent IT & Infrastructure Consultant",
    org: "Amer Consultancy",
    points: [
      "Infrastructure proposals, maintenance contracts and IT transformation plans for SMEs",
      "Recovery and migration planning after a ransomware incident (Proxmox, TCO / ROI)",
      "Small internal tools where they save hours of manual work",
    ],
  },
];

export const education = [
  { title: "M.Sc. Computer Science, Machine Learning & AI Engineering", org: "Cairo University", status: "In progress" },
  { title: "B.Sc.", org: "Faculty of Science", status: "Completed" },
];

/** Add certifications only after they are earned: { name, issuer, year, url } */
export const certifications: { name: string; issuer: string; year?: string; url?: string }[] = [];

export const learning = [
  "Web application security and DevSecOps with Burp Suite (structured 4-week plan)",
  "Machine learning engineering (M.Sc. coursework)",
  "Fine-tuning an open model to run locally for IT support and document Q&A",
  "Workflow automation with n8n for knowledge capture",
];
