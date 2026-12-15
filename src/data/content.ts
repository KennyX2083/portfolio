export type Project = {
  id: string;
  name: string;
  kind: "Featured project" | "Side project";
  when: string;
  gem: string;
  sky: SkyName;
  tech: string[];
  summary: string;
  points: string[];
  links: { label: string; href: string | null }[];
};

export type SkyName = "dawn" | "day" | "dusk" | "night";

export const ME = {
  name: "Jerry Zheng",
  tagline: "Software · Data · Security · Columbia CS",
  email: "jerryzheng8888@gmail.com",
  github: "https://github.com/KennyX2083",
  linkedin: "https://www.linkedin.com/in/zhengj2083",
  // Drop a PDF at public/resume.pdf and set this to "/resume.pdf" to show the download button.
  resumePdf: null as string | null,
};

export const ABOUT =
  "I grew up working in Chinese-owned restaurants, including my family's. Dinner rush taught me to adapt fast, own my station, and communicate clearly under pressure. Now I put that energy into turning fun ideas into real, well-built software. Off the clock: volleyball, board games, nature walks, and League, Valorant, TFT and Genshin.";

export const EXPERIENCE = [
  { role: "Library Assistant", org: "Columbia Libraries", when: "Sep 2025 – present", note: "About 30 students helped per shift" },
  { role: "Outreach Chair", org: "Chinese Students Club", when: "May 2025 – present", note: "Monthly events for 50+ students" },
  { role: "IT Assistant", org: "Wheelersburg High School", when: "Aug 2023 – May 2024", note: "Tickets, hardware and Chromebook repair" },
];

export const COURSES = [
  "Advanced Programming",
  "Fundamentals of Computer Systems",
  "Security I",
  "Intro to Databases",
  "Data Structures in Java",
  "Linear Algebra",
  "Discrete Mathematics",
  "Econometrics",
];

export const SKILLS: [string, string][] = [
  ["Languages", "TypeScript, JavaScript, Python, Java, C, SQL, Bash"],
  ["Frameworks", "React, Next.js, Flask, Node.js"],
  ["Data", "PostgreSQL, SQLite, Supabase"],
  ["Tools", "Git, Linux, Vercel, Google Cloud Run"],
];

export const PROJECTS: Project[] = [
  {
    id: "excuse-queue",
    name: "Excuse Queue",
    kind: "Featured project",
    when: "Sep 2026 – present",
    gem: "#b593e8",
    sky: "dusk",
    tech: ["Next.js", "TypeScript", "Supabase", "Gemini API", "Vercel"],
    summary:
      "A gaming humor platform that writes excuses for in-game mistakes, with a public app, an admin dashboard, and a studio for building and testing prompt chains.",
    points: [
      "Multi-step Gemini prompts for context-aware gaming humor",
      "Google OAuth and Supabase for profiles, saved generations and voting",
      "Authenticated API routes with validation and error handling, deployed on Vercel",
    ],
    links: [
      { label: "App repo", href: "https://github.com/KennyX2083/Humor-Project" },
      { label: "Admin dashboard repo", href: "https://github.com/KennyX2083/Humor-Project-Admin" },
      { label: "Prompt chain tool repo", href: "https://github.com/KennyX2083/Humor-Prompt-Chain-Tool" },
    ],
  },
  {
    id: "laneforge",
    name: "LaneForge",
    kind: "Featured project",
    when: "Fall 2026 · team",
    gem: "#ef8a64",
    sky: "dawn",
    tech: ["Python", "Flask", "PostgreSQL", "Riot API", "Cloud Run"],
    summary:
      "A League of Legends build recommender driven by lane matchups, built as a team database project at Columbia.",
    points: [
      "Collected and imported about 16,000 patch 16.23 matches into PostgreSQL",
      "Import wrapper mapping mismatched role labels onto the shared schema",
      "Helped bring up the Cloud Run deployment; tested the Matches and Dossier pages",
    ],
    links: [{ label: "Repository is private", href: null }],
  },
  {
    id: "ram-deal-tracker",
    name: "RAM Deal Tracker",
    kind: "Side project",
    when: "Jul 2026 – present",
    gem: "#6fd2b8",
    sky: "day",
    tech: ["Python", "SQLite", "Discord"],
    summary:
      "Watches DDR5 laptop memory prices across several retailers and sends an alert when a real deal shows up.",
    points: [
      "Retailer APIs plus web scraping to collect and filter listings",
      "SQLite price history with 30-day moving averages",
      "Discord alerts on configurable thresholds; tested product matching",
    ],
    links: [{ label: "Repository", href: "https://github.com/KennyX2083/ram-price-tracker" }],
  },
  {
    id: "soundtrack",
    name: "SoundTrack",
    kind: "Side project",
    when: "DevFest 2025 · team",
    gem: "#5fb4e8",
    sky: "night",
    tech: ["Spotify Web API", "Desktop app"],
    summary:
      "A Spotify-integrated desktop app built with a team at DevFest 2025, with playlist management and personalized listening.",
    points: ["Hackathon build with teammates"],
    links: [{ label: "Repository", href: "https://github.com/KennyX2083/SoundTrack" }],
  },
];

// Placeholder lines until the live Excuse Queue API is wired in.
export const EXCUSES: Record<string, [3 | 4 | 5, string][]> = {
  "League of Legends": [
    [3, "My Flash was on cooldown in spirit."],
    [4, "The minion wave body-blocked me on purpose. I have the replay."],
    [5, 'My jungler pinged "on my way" and then discovered a raptor camp more interesting than my life.'],
  ],
  Valorant: [
    [3, "Their frame rate was higher than my grades."],
    [4, "I peeked with full confidence and zero information. That is a strategy."],
    [5, "My crosshair was exactly where they would have been, in a more reasonable timeline."],
  ],
  "Genshin Impact": [
    [3, "I was mid-twirl."],
    [4, "The stamina bar ran out mid-climb. That is a cliff problem, not a me problem."],
    [5, "My elemental reaction was correct, just in a different element."],
  ],
  "Dead by Daylight": [
    [3, "The pallet was decorative."],
    [4, "I missed the skill check because the chase music slapped."],
    [5, "I was hiding in plain sight, which works better in theory than in a cornfield."],
  ],
};

type ResumeItem = { title: string; when: string; sub?: string; bullets: string[] };

export const RESUME: { education: ResumeItem[]; projects: ResumeItem[]; experience: ResumeItem[]; leadership: ResumeItem[]; skills: [string, string][] } = {
  education: [
    {
      title: "Columbia University, School of Engineering and Applied Science",
      when: "Expected May 2028",
      sub: "B.S. Computer Science, minor in Economics · GPA 3.41",
      bullets: ["Coursework: Data Structures in Java, Advanced Programming, Computer Systems, Databases, Security I"],
    },
  ],
  projects: [
    {
      title: "Humor Project (Excuse Queue)",
      when: "Sep 2026 – present",
      sub: "Next.js, TypeScript, Supabase, Vercel, Gemini API",
      bullets: [
        "Built a full-stack web app that uses the Gemini API and custom prompts to generate context-aware gaming humor.",
        "Built authenticated API endpoints with input validation and error handling and deployed the app on Vercel.",
        "Integrated Google OAuth and Supabase for user profiles, generated content, and voting.",
      ],
    },
    {
      title: "LaneForge (team database project)",
      when: "Fall 2026",
      sub: "Flask, PostgreSQL, Google Cloud Run",
      bullets: [
        "Adapted Flask queries to a shared PostgreSQL schema with different patch and role conventions.",
        "Helped bring up a team deployment on Cloud Run. Tested the Matches and Dossier pages against the shared course database.",
      ],
    },
    {
      title: "RAM Deal Tracker",
      when: "Jul 2026 – present",
      sub: "Python, SQLite",
      bullets: [
        "Integrated retailer APIs and web scraping to collect and filter DDR5 listings across e-commerce platforms.",
        "Built modular retailer clients and automated tests for product matching and deal filtering.",
        "Stored price history in SQLite, calculated 30-day moving averages, and sent Discord alerts using configurable thresholds.",
      ],
    },
  ],
  experience: [
    {
      title: "Columbia Libraries · Library Assistant",
      when: "Sep 2025 – present",
      sub: "New York, NY",
      bullets: ["Supported approximately 30 students per shift by answering questions, directing patrons to resources, and managing circulation."],
    },
    {
      title: "Wheelersburg High School · IT Assistant",
      when: "Aug 2023 – May 2024",
      sub: "Wheelersburg, OH",
      bullets: ["Resolved support tickets, troubleshot hardware and printers, repaired Chromebooks, and coordinated device collection and distribution."],
    },
  ],
  leadership: [
    {
      title: "Chinese Students Club · Outreach Chair",
      when: "May 2025 – present",
      bullets: ["Led monthly events engaging 50+ students and coordinated logistics with the executive board for university-wide events with combined budgets of $40,000."],
    },
  ],
  skills: [
    ["Languages", "TypeScript, JavaScript, Python, Java, C, SQL, HTML, CSS"],
    ["Technologies", "React, Next.js, Flask, Node.js, PostgreSQL, SQLite, Supabase"],
    ["Tools", "Git, GitHub, Linux, Vercel, Google Cloud Run"],
    ["Certification", "Google IT Support Professional Certificate"],
    ["Spoken", "English, Mandarin"],
  ],
};
