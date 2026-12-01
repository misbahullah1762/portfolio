export const PROFILE = {
  name: "Misbah ullah",
  tagline: "Cybersecurity Learner | CEH v13 | BSCS Student | Exploring Agentic AI",
  location: "Pakistan | Open to remote opportunities",
  githubUrl: "https://github.com/misbahullah1762/Cyber-Security-Portfolio",
  linkedinUrl: "", // Replace with your verified LinkedIn profile URL
  email: "", // Replace with your professional email address
  portfolioObjective:
    "To present practical cybersecurity learning, ethical security assessment skills, documented labs, and developing AI knowledge through a clear, honest, and recruiter-friendly portfolio.",
  aboutSummary:
    "I am a BS Computer Science student and cybersecurity learner who has completed CEH v13 training/certification and is building practical experience through ethical security labs, network assessment, packet analysis, and security documentation. I am also beginning to explore Agentic AI and its potential applications in cybersecurity.",
  careerObjective:
    "Seeking an entry-level opportunity, internship, junior security role, or project-based work where I can apply foundational cybersecurity knowledge, continue learning, and contribute responsibly to security operations and assessments.",
};

export const SKILLS = [
  {
    area: "Network Security & Reconnaissance",
    level: "Practiced in Labs",
    tools: ["Nmap fundamentals", "Network discovery", "Service & version identification (authorized labs)"],
    description:
      "Practicing host discovery, port scanning, and service enumeration in controlled, authorized lab environments.",
  },
  {
    area: "Packet Analysis",
    level: "Practiced in Labs",
    tools: ["Wireshark basics", "Traffic inspection", "Packet capture analysis"],
    description:
      "Inspecting network captures, applying display filters, and identifying common protocols and traffic patterns.",
  },
  {
    area: "Linux & Lab Environments",
    level: "Practiced in Labs",
    tools: ["Linux fundamentals", "Kali Linux", "Virtual machines", "Lab networking"],
    description:
      "Configuring isolated virtual machine topologies and using Linux CLI tools safely for security study.",
  },
  {
    area: "Security Fundamentals",
    level: "Learning & Practiced",
    tools: ["Vulnerability concepts", "Web security fundamentals", "Ethical testing methodology"],
    description:
      "Understanding common security weaknesses, defense-in-depth principles, and responsible ethical scope.",
  },
  {
    area: "Documentation & Reporting",
    level: "Practiced",
    tools: ["Lab reports", "Findings & mitigations", "Evidence organization", "GitHub Markdown"],
    description:
      "Writing clear, reproducible lab reports with sanitized evidence, observations, and defensive recommendations.",
  },
  {
    area: "AI Exploration",
    level: "Learning",
    tools: ["Agentic AI workflows", "Cybersecurity AI use cases"],
    description:
      "Beginner-level exploration of Agentic AI concepts and how structured AI workflows can support security operations.",
  },
];

export const PROJECTS = [
  {
    id: "nmap-network-assessment",
    number: "01",
    title: "Nmap Network Assessment",
    badge: "Authorized Lab",
    status: "Documented Lab",
    objective:
      "Practice network discovery and basic service assessment within a controlled, authorized lab environment.",
    scope: "Isolated virtual lab subnet (authorized self-owned VMs only; no external or real targets).",
    tools: ["Nmap", "Kali Linux", "Virtual Lab Network"],
    methodology:
      "Host discovery, TCP port scanning, service/version detection (-sV), and documenting sanitized scan results.",
    evidence: [
      "Lab scope and target setup",
      "Commands and methodology summary",
      "Sanitized scan output",
      "Observations & limitations",
      "Defensive recommendations",
    ],
    screenshotPlaceholder: "Screenshot Placeholder: Sanitized Nmap terminal output in lab environment",
    repoPath: "Nmap-Network-Assessment/",
    githubUrl: "https://github.com/misbahullah1762/Cyber-Security-Portfolio",
  },
  {
    id: "wireshark-packet-analysis",
    number: "02",
    title: "Wireshark Packet Analysis",
    badge: "Traffic Inspection",
    status: "Documented Lab",
    objective:
      "Examine captured network traffic in Wireshark and identify basic protocols, handshakes, and communication patterns.",
    scope: "Controlled lab packet captures (.pcap) generated inside local virtual lab machines.",
    tools: ["Wireshark", "Display Filters", "TCP/IP & DNS Inspection"],
    methodology:
      "Applying protocol filters (http, dns, tcp), following streams, and summarizing packet-level observations.",
    evidence: [
      "Capture context and environment",
      "Display filters used",
      "Selected packet observations",
      "Annotated screenshots",
      "Short conclusion & lessons learned",
    ],
    screenshotPlaceholder: "Screenshot Placeholder: Wireshark protocol filter & packet inspection view",
    repoPath: "Wireshark-Packet-Analysis/",
    githubUrl: "https://github.com/misbahullah1762/Cyber-Security-Portfolio",
  },
  {
    id: "cybersecurity-virtual-lab",
    number: "03",
    title: "Cybersecurity Virtual Lab",
    badge: "VM Lab Environment",
    status: "Documented Lab",
    objective:
      "Build a safe, isolated learning environment using virtual machines to practice foundational networking and security concepts.",
    scope: "Host-only / NAT virtualized network connecting attacker/analysis VM and target practice VMs.",
    tools: ["VirtualBox / VMware", "Kali Linux", "Isolated Lab Networking"],
    methodology:
      "Designing network segmentation, configuring VM roles, verifying connectivity, and documenting topology.",
    evidence: [
      "Network topology diagram",
      "VM roles and OS overview",
      "Network configuration summary",
      "Lab objectives & safety controls",
      "Lessons learned",
    ],
    screenshotPlaceholder: "Screenshot Placeholder: Virtual lab network topology diagram (lab-diagram.png)",
    repoPath: "Virtual-Cyber-Lab/",
    githubUrl: "https://github.com/misbahullah1762/Cyber-Security-Portfolio",
  },
  {
    id: "security-learning-notes",
    number: "04",
    title: "Security Learning & Research Notes",
    badge: "Knowledge Base",
    status: "Ongoing",
    objective:
      "Create concise, beginner-friendly notes on cybersecurity concepts, common vulnerabilities, and defensive mitigations.",
    scope: "Self-study notes based on CEH v13 concepts, OWASP fundamentals, and lab exercises.",
    tools: ["Markdown", "GitHub Documentation", "OWASP References"],
    methodology:
      "Summarizing concepts in plain language with practical defensive takeaways and official reference links.",
    evidence: [
      "Structured topic notes",
      "Vulnerability & defense summaries",
      "Official documentation references",
      "Practical lab examples",
    ],
    screenshotPlaceholder: "Screenshot Placeholder: Organized Markdown notes structure in GitHub repo",
    repoPath: "Security-Notes/",
    githubUrl: "https://github.com/misbahullah1762/Cyber-Security-Portfolio",
  },
];

export const REPO_STRUCTURE = [
  { name: "README.md", type: "file", note: "Portfolio overview & ethics statement" },
  {
    name: "Nmap-Network-Assessment/",
    type: "folder",
    children: ["README.md", "screenshots/", "report.md"],
  },
  {
    name: "Wireshark-Packet-Analysis/",
    type: "folder",
    children: ["README.md", "screenshots/", "report.md"],
  },
  {
    name: "Virtual-Cyber-Lab/",
    type: "folder",
    children: ["lab-diagram.png", "notes.md"],
  },
  {
    name: "Security-Notes/",
    type: "folder",
    children: ["README.md"],
  },
];

export const REPORT_TEMPLATE_SECTIONS = [
  "Project title and date",
  "Objective and authorized scope",
  "Lab environment and tools",
  "Methodology / commands used",
  "Screenshots and evidence",
  "Findings and analysis",
  "Recommendations or lessons learned",
  "Conclusion and references",
];

export const TARGET_ROLES = [
  {
    title: "Cybersecurity Intern",
    note: "Hands-on learning, documentation, and supporting security assessments.",
  },
  {
    title: "Junior Security Analyst",
    note: "Entry-level monitoring, triage, and foundational security operations.",
  },
  {
    title: "SOC Analyst Level 1",
    note: "Alert review and traffic analysis (with continued SOC-focused preparation).",
  },
  {
    title: "Junior Vulnerability Assessment / Security Testing Trainee",
    note: "Authorized scanning, verification, and structured remediation reporting.",
  },
  {
    title: "IT Security Support / Security Operations Trainee",
    note: "System hygiene, endpoint/network basics, and security documentation.",
  },
];
