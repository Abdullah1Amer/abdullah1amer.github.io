/**
 * Everything about the person lives here. Edit this file to update the site.
 * Rule: only facts that can be backed up. No invented metrics, titles or certifications.
 */

export const profile = {
  name: "Abdullah Amer",
  nameAr: "عبدالله عامر",
  headline: "IT Manager · Infrastructure & Security",
  subhead: "IT Operations · Infrastructure · Network & Security · Consulting",
  location: "Cairo, Egypt",
  yearsExperience: 11,
  github: "https://github.com/Abdullah1Amer",
  githubUser: "Abdullah1Amer",
  site: "https://abdullah1amer.github.io/",
  // Add these when you are ready to publish them. Empty values hide the matching buttons.
  linkedin: "https://www.linkedin.com/in/abdo1amer",
  email: "aamerhsn@proton.me",
  cv: "/Abdullah_Amer_CV.pdf",
  summary: [
    "IT manager with 11 years across IT operations, infrastructure, networks and security. I run IT for a multi-company group: budgeting and cost control, incident management, Microsoft 365, cloud and SaaS, VoIP, audit and compliance, and a monthly report to the management board.",
    "Before that I led the IT team across Remco Property Management, Stella Di Mare and Ayoubco Group, after moving up from system administrator through IT audit. Alongside, I consult independently, taking businesses from scattered PCs to a managed domain, and I build the internal tools myself when an off-the-shelf product doesn't fit.",
  ],
  mindset: [
    { title: "Evidence over adjectives", body: "Every claim on this site maps to a running system, a repo or a document. If it isn't verified, it's labelled as planned." },
    { title: "Secure by default", body: "Least privilege, one owner for admin rights, backups before changes, and secrets kept out of code." },
    { title: "Automate the second time", body: "If I do something twice by hand, the third time it's a script, a policy or a tool." },
    { title: "Business first", body: "I scope technology to the problem, the budget and the people who will maintain it after me." },
  ],
  problems: [
    "IT spend with no budget, no cost control and no reporting to management",
    "Small and mid-size companies running on unmanaged PCs with no central identity, policy or backup",
    "Single physical servers with no virtualization, recovery plan or room to grow",
    "Repetitive admin work (asset tracking, clearances, portal downloads, quotations) still done by hand",
    "Security that depends on consumer tools and individual habits instead of policy",
  ],
};

export const expertise = [
  { area: "IT Management & Governance", points: ["IT budgeting, cost control and vendor management", "ITIL 4 incident and service management", "IT audit and compliance, monthly board reporting"] },
  { area: "Infrastructure & Virtualization", points: ["VMware, Hyper-V and Proxmox VE", "Windows Server, Linux, Active Directory and DNS", "Backup and recovery, file services"] },
  { area: "Systems Administration", points: ["Group Policy and OU design per department", "Windows 11 endpoint provisioning and patch packages", "Remote support and maintenance windows"] },
  { area: "Cybersecurity & SOC", points: ["FortiGate and Sophos XG firewalls, XDR / EDR", "EVTX analysis mapped to MITRE ATT&CK, detection rules", "Vulnerability testing (Nmap, Metasploit), hardening"] },
  { area: "Networking", points: ["LAN / VLAN / WAN, VPN, wired and wireless design", "MikroTik, Ubiquiti, fiber optics and microwave links", "VoIP and unified communications"] },
  { area: "Automation & Internal Tools", points: ["PowerShell", "Browser extensions (Manifest V3)", "n8n workflows", "React / Node / PostgreSQL internal apps"] },
  { area: "Cloud & DevSecOps", points: ["Microsoft 365 administration and security, Azure fundamentals", "Firebase, Vercel, GitHub Actions", "Docker and Kubernetes; SaaS support"] },
];

export type Evidence = "production" | "project" | "learning";

/** Interactive technology matrix. `evidence` says where the skill was used, not a self-rating. */
export const techMatrix: { group: string; items: { name: string; evidence: Evidence; where: string }[] }[] = [
  {
    group: "Infrastructure",
    items: [
      { name: "VMware / Hyper-V", evidence: "production", where: "Server virtualization as system administrator" },
      { name: "Linux servers", evidence: "production", where: "Administered alongside Windows Server" },
      { name: "Microsoft 365", evidence: "production", where: "Administers M365 and cloud solutions for a multi-company group" },
      { name: "Proxmox VE", evidence: "production", where: "Built and runs a client's hypervisor with two server VMs and scheduled vzdump backups" },
      { name: "Windows Server 2022", evidence: "production", where: "Domain controller and file server VMs" },
      { name: "Active Directory", evidence: "production", where: "Domain with one OU per department and per-user accounts" },
      { name: "Group Policy", evidence: "production", where: "Endpoint policy, restrictions and Defender management" },
      { name: "DNS", evidence: "production", where: "DC-hosted DNS, including category blocking" },
      { name: "Backup & recovery", evidence: "production", where: "VM backups plus cloud copy of file shares" },
    ],
  },
  {
    group: "Management",
    items: [
      { name: "ITIL 4", evidence: "production", where: "Incident and service management across roles; ITIL 4 Foundation" },
      { name: "IT budgeting & cost control", evidence: "production", where: "Owns licence, service and equipment spend for the group" },
      { name: "Board reporting", evidence: "production", where: "Monthly IT activities report to the management board" },
      { name: "Vendor management", evidence: "production", where: "IT vendors and service providers" },
      { name: "Agile / Scrum", evidence: "project", where: "Agile & Scrum Master diploma; PMP preparation at AUC" },
    ],
  },
  {
    group: "Security",
    items: [
      { name: "MITRE ATT&CK", evidence: "project", where: "EVTX investigation mapped to techniques" },
      { name: "Event log analysis", evidence: "project", where: "Windows EVTX hunting with IOC tracking" },
      { name: "Detection engineering", evidence: "project", where: "Multi-SIEM detection rules from findings" },
      { name: "FortiGate / Sophos XG", evidence: "production", where: "Firewall management in enterprise roles" },
      { name: "XDR / EDR", evidence: "production", where: "Kaspersky and Bitdefender endpoint protection" },
      { name: "IT audit & compliance", evidence: "production", where: "IT auditor across Ayoubco branches; group audit and compliance today" },
      { name: "Nmap / Metasploit", evidence: "project", where: "Vulnerability testing; wireless pentest training" },
      { name: "Microsoft Defender", evidence: "production", where: "Chosen to replace consumer AV via GPO" },
      { name: "Webhook security", evidence: "project", where: "HMAC signature checks and idempotency in Aqaratkom" },
      { name: "Burp Suite", evidence: "learning", where: "Four-week web security and DevSecOps study plan" },
    ],
  },
  {
    group: "Networking",
    items: [
      { name: "LAN / VLAN / WAN / VPN", evidence: "production", where: "Network projects for group companies and clients" },
      { name: "Wired & wireless design", evidence: "production", where: "Full network build-out for a construction company" },
      { name: "MikroTik / Ubiquiti", evidence: "production", where: "Including MikroTik backup scripting" },
      { name: "Fiber & microwave links", evidence: "production", where: "NTRA infrastructure networking diploma; field work" },
      { name: "Wireshark", evidence: "production", where: "Network troubleshooting" },
      { name: "Low-current design", evidence: "production", where: "ELV and network layout for a new 15–30 seat HQ" },
      { name: "VoIP", evidence: "production", where: "Runs VoIP for the group; consulting for a multi-country office" },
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
    period: "Mar 2025 – Present",
    title: "IT Operations Supervisor & Infrastructure",
    org: "LandMark Group (Mohasbkom, RBA, RagmCloud)",
    points: [
      "Owns IT budgeting and cost control: licences, services and equipment",
      "Writes the monthly IT activities report for the management board",
      "Handles IT audit and compliance for the group and follows up corrective actions",
      "Runs day-to-day operations and incident management; plans and delivers network and infrastructure projects",
      "Administers Microsoft 365 and cloud solutions, and supports the group's SaaS business applications",
    ],
  },
  {
    period: "Present (part-time)",
    title: "IT Consultant",
    org: "Al Shams Services & Supplies",
    points: [
      "Weekly on-site consulting: infrastructure, policy, vendors and roadmap",
      "Built the virtualization host, domain and backup strategy; launched the engineers portal",
      "Designing the electrical and low-current infrastructure for the new headquarters",
    ],
  },
  {
    period: "Jan 2023 – Mar 2025",
    title: "System Administrator → Senior IT Operations & Audit Specialist → IT Team Leader",
    org: "Remco Property Management · Stella Di Mare · Ayoubco Group",
    points: [
      "IT Team Leader: led and mentored the IT team; owned infrastructure, network security, cloud, upgrades, security compliance and vendors",
      "IT auditor for Ayoubco Group: audited branches against security policies and standards, then drove corrective actions",
      "System Administrator: Windows and Linux servers, Active Directory, VMware / Hyper-V and backups",
    ],
  },
  {
    period: "Project-based / remote",
    title: "Freelance IT & Infrastructure Consultant",
    org: "AL-Adham Construction · Stronger Security Services · Dima Khoudier Atelier · Strictive Engineering",
    points: [
      "Designed and installed wired and wireless network infrastructure for a construction company",
      "Servers, storage, network devices, cameras, email and web hosting for a security services firm",
      "Cloud backup, endpoint protection and CAD-user support for design and engineering clients",
    ],
  },
  {
    period: "Early career",
    title: "IT Help Desk & Hardware",
    org: "Al Amin Group · Gama Soft",
    points: ["PC, laptop, mobile, email and antivirus support", "Hardware diagnostics and motherboard repair"],
  },
];

export const education = [
  { title: "M.Sc. Computer Science, Machine Learning & AI Engineering", org: "Cairo University", status: "2023 – in progress" },
  { title: "B.Sc.", org: "Faculty of Science", status: "Completed" },
  { title: "Professional Diploma, PMP preparation", org: "The American University in Cairo (AUC)", status: "2024 – in progress" },
  { title: "Diploma, Agile & Scrum Master", org: "FWD Institute, Smart Village", status: "2024" },
  { title: "Diploma, Infrastructure Networking & Fiber Optic Engineering", org: "NTRA Institute, Smart Village", status: "2022" },
];

/** Add certifications only after they are earned: { name, issuer, year, url } */
export const certifications: { name: string; issuer: string; year?: string; url?: string }[] = [
  { name: "Cisco Certified Network Associate (CCNA)", issuer: "Cisco (via CLS)", year: "2019" },
  { name: "CompTIA Network+ (N10-008)", issuer: "CompTIA (via AMIT)", year: "2021" },
  { name: "MCSE (Microsoft Certified Solutions Expert)", issuer: "Microsoft" },
  { name: "MCSA (Microsoft Certified Solutions Associate)", issuer: "Microsoft" },
  { name: "MCITP (Microsoft Certified IT Professional)", issuer: "Microsoft" },
  { name: "ITIL 4 Foundation", issuer: "" },
  { name: "Microsoft 365 Administration & Security", issuer: "" },
  { name: "Sophos XG", issuer: "" },
  { name: "VoIP & Unified Communications", issuer: "" },
  { name: "Cloud Fundamentals (Azure & Cloud Infrastructure)", issuer: "" },
  { name: "Agile Project Management", issuer: "" },
];

/** Vendor-track courses completed with the course exam passed (not vendor certification exams). */
export const training = ["Cisco CCNP ENCOR", "Microsoft Azure", "AWS (Amazon Web Services)", "Google Workspace administration"];

export const languages = ["Arabic (native)", "English (advanced)", "Indonesian / Malay (basic, learning)", "Dutch (basic, learning)"];

export const learning = [
  "Web application security and DevSecOps with Burp Suite (structured 4-week plan)",
  "PMP preparation (AUC professional diploma)",
  "Machine learning engineering (M.Sc. coursework)",
  "Fine-tuning an open model to run locally for IT support and document Q&A",
  "Workflow automation with n8n for knowledge capture",
];
