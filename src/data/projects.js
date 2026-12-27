export const HERO_FRAMES = [
  {
    src: "/assets/hero-1.jpg",
    alt: "Abhijeet Mhatre smiling and waving",
    label: "Say Hi",
  },
  {
    src: "/assets/hero-2.jpg",
    alt: "Abhijeet Mhatre with coffee and code sparkles",
    label: "Coffee & Code",
  },
  {
    src: "/assets/hero-3.jpg",
    alt: "Abhijeet Mhatre flashing a peace sign",
    label: "Ship It",
  },
  {
    src: "/assets/hero-4.jpg",
    alt: "Abhijeet Mhatre holding a sleek glowing laptop",
    label: "AI Builds",
  },
];

export const STATS = [
  {
    value: "3+",
    label: "Deployed Projects",
    detail:
      "Full-stack MERN, Next.js & React apps shipped with clean APIs and responsive UI.",
  },
  {
    value: "AI + n8n",
    label: "Agentic Workflows",
    detail:
      "Gemini Vision, OpenAI & Groq APIs, Redis chat memory, and SerpApi web retrieval.",
  },
  {
    value: "End-to-End",
    label: "Cloud Deployment",
    detail:
      "From MongoDB schemas and HTTP-only JWT auth to Vercel, Render, and Atlas.",
  },
];

export const TECH_GROUPS = [
  {
    category: "Frontend",
    accent: "cyan",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "Redux Toolkit"],
  },
  {
    category: "Backend",
    accent: "pink",
    items: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "JWT Auth",
      "Socket.IO",
    ],
  },
  {
    category: "AI & Automation",
    accent: "light",
    items: [
      "Google Gemini API",
      "OpenAI API",
      "n8n",
      "Make",
      "Automation Anywhere",
      "Redis",
    ],
  },
  {
    category: "Cloud & Tools",
    accent: "cyan",
    items: ["Vercel", "Render", "MongoDB Atlas", "Git", "Postman"],
  },
];

export const PROJECTS = [
  {
    id: "renderscope",
    index: "01",
    title: "RenderScope",
    subtitle: "Web Performance Visualizer + GenAI Insights",
    year: "2026",
    category: "Frontend + GenAI",
    image: "https://camo.githubusercontent.com/985ac3eaa0617e2f63582589fc55a49bf037d3c6b7d836fe6661c8ad5ff64ce5/68747470733a2f2f7265732e636c6f7564696e6172792e636f6d2f647378766d686666622f696d6167652f75706c6f61642f76313739383039313135382f53637265656e73686f745f323032362d31322d32345f61745f392e32302e33345f414d5f717a697775732e706e67",
    accent: "#FCB7C7",
    summary:
      "React web performance analyzer featuring a Google PageSpeed API waterfall visualizer and Generative AI optimization insights.",
    tags: [
      "React",
      "Vite",
      "PageSpeed API",
      "Generative AI",
      "Tailwind CSS",
      "Data Visualization",
    ],
    liveUrl: "https://renderscope-snowy.vercel.app/",
    githubUrl: "https://github.com/AbhijeetMhatre-10/renderscope",
    problem:
      "Raw Lighthouse and PageSpeed JSON reports are dense and hard to scan, making it slow for developers to pinpoint which network requests actually block rendering.",
    architecture:
      "React + Vite frontend that fetches live metrics from the Google PageSpeed Insights API, parses asset timing into an interactive waterfall timeline, and passes bottleneck data to a Generative AI layer for actionable performance recommendations.",
    features: [
      "Interactive waterfall visualizer mapping request timing and load bottlenecks",
      "Live Google PageSpeed Insights API integration with metric breakdowns",
      "AI-generated performance insights translating raw audits into clear fixes",
      "Clean, responsive dashboard UI built for quick debugging",
    ],
    impact:
      "Turns complex PageSpeed audit logs into visual timelines and readable optimization steps.",
  },
  {
    id: "fintrack",
    index: "02",
    title: "FinTrack",
    subtitle: "AI-Powered MERN Expense Tracker",
    year: "2026",
    category: "Full-Stack + AI",
    image: "https://camo.githubusercontent.com/90a59c12ad764ad76b44da036bcdf464c37631b085360809283853d96fd226de/68747470733a2f2f7265732e636c6f7564696e6172792e636f6d2f647378766d686666622f696d6167652f75706c6f61642f76313739383033343838312f53637265656e73686f745f323032362d31322d32335f61745f372e31352e34335f504d5f69657770656f2e706e67",
    accent: "#CA6180",
    summary:
      "Full-stack MERN expense tracker with Redux state management, OpenAI financial insights, HTTP-only JWT refresh auth, and PDF report exports.",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "OpenAI API",
    ],
    liveUrl: "https://fin-track-one-navy.vercel.app/",
    githubUrl: "https://github.com/AbhijeetMhatre-10/FinTrack",
    problem:
      "Managing daily expenses across spreadsheets or basic trackers makes it hard to spot spending patterns and export clean summaries without manual sorting.",
    architecture:
      "React + Redux Toolkit frontend backed by an Express and MongoDB REST API. Authentication uses HTTP-only cookie JWTs with refresh tokens for secure sessions, paired with an OpenAI layer for spending insights and server/client PDF report generation.",
    features: [
      "Secure HTTP-only cookie JWT authentication with refresh token rotation",
      "AI-powered expense categorization and spending insights via OpenAI API",
      "Redux Toolkit state management for instant transaction filtering and updates",
      "One-click downloadable PDF financial reports and summaries",
    ],
    impact:
      "Combines secure full-stack session handling with automated AI insights and ready-to-share PDF exports.",
  },
  {
    id: "productivity-dashboard",
    index: "03",
    title: "Productivity Dashboard",
    subtitle: "All-in-One Focus, Planner & Live Weather Hub",
    year: "2026",
    category: "Frontend + Web APIs",
    image: "https://camo.githubusercontent.com/5f654a4b713964ba99132e15117b2b74cddd7500545cc7b076115b3b7ed3ea39/68747470733a2f2f7265732e636c6f7564696e6172792e636f6d2f647378766d686666622f696d6167652f75706c6f61642f76313738343233343734302f53637265656e73686f745f323032362d30372d31375f61745f322e31332e34375f414d5f636264786e682e706e67",
    accent: "#9ED3DC",
    summary:
      "Clean, responsive web dashboard combining task management, daily goals, a Pomodoro timer, live weather, clock, and motivational quotes in one place.",
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Local Storage",
      "Open-Meteo API",
      "Geolocation API",
    ],
    liveUrl: "https://your-live-demo-url.vercel.app",
    githubUrl:
      "https://github.com/AbhijeetMhatre-10/cohort3/tree/main/mini-projects/mini%20project%2015",
    problem:
      "Switching between separate apps for to-dos, focus timers, weather, and daily planning breaks concentration and clutters the browser.",
    architecture:
      "Framework-free HTML5, CSS3, and ES6+ JavaScript SPA using browser Local Storage for persistent tasks, goals, and settings. Integrates Geolocation + OpenStreetMap Nominatim for reverse geocoding, Open-Meteo for real-time weather metrics, Quotable for daily quotes, and native Timer APIs for the Pomodoro countdown and live clock.",
    features: [
      "Task manager, daily goals tracker, and planner persisted via Local Storage API",
      "Pomodoro focus timer and live clock powered by Browser Timer APIs",
      "Real-time weather (temperature, humidity, wind, precipitation) via Open-Meteo & Geolocation",
      "Location reverse geocoding via OpenStreetMap Nominatim and daily quotes via Quotable API",
    ],
    impact:
      "Consolidates everyday focus tools and live environment widgets into a single fast, zero-dependency workspace.",
  },
  {
    id: "reminder-email-automation",
    index: "04",
    title: "Data-Driven Reminder & Email Automation",
    subtitle: "RPA Workflow with Automation Anywhere",
    year: "2026",
    category: "RPA + Automation",
    image: "https://res.cloudinary.com/dsxvmhffb/image/upload/v1798372831/c87ada4b-1b68-4be1-878a-50a5eb605907_qiodzz.png",
    accent: "#9ED3DC",
    summary:
      "Automation Anywhere RPA workflow that reads scheduled reminders from Google Sheets, evaluates timestamps, sends automated emails, and updates statuses.",
    tags: [
      "Automation Anywhere",
      "Google Sheets",
      "RPA",
      "DateTime Logic",
      "Email Automation",
      "Conditional Loops",
    ],
    liveUrl: "https://github.com/AbhijeetMhatre-10/Data-Driven-Reminder-and-Email-Automation",
    githubUrl: "https://github.com/AbhijeetMhatre-10/Data-Driven-Reminder-and-Email-Automation",
    problem:
      "Managing multiple scheduled reminders manually is repetitive and error-prone, often leading to missed follow-ups or duplicate notifications.",
    architecture:
      "Follows a Read → Evaluate → Decide → Execute → Update RPA loop in Automation Anywhere. Reads structured rows from Google Sheets, filters for Pending status and due timestamps (reminder_time <= current_time), triggers email notifications, and writes Sent status back to prevent duplicates.",
    features: [
      "Automated Google Sheets record reading with loop-based row processing",
      "Timestamp comparison and Pending/Sent state guards to prevent duplicate emails",
      "Automated email notifications triggered conditionally for due reminders",
      "In-place status updates (Pending → Sent) for repeatable, safe execution",
    ],
    impact:
      "Eliminates manual reminder tracking and duplicate sends with a repeatable, idempotent automation loop.",
  },
];

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "@AbhijeetMhatre-10",
    href: "https://github.com/AbhijeetMhatre-10",
  },
  {
    label: "LinkedIn",
    handle: "in/abhijeetmhatre2006",
    href: "https://www.linkedin.com/in/abhijeetmhatre2006/",
  },
  {
    label: "Email",
    handle: "mhatreabhi78@gmail.com",
    href: "mailto:mhatreabhi78@gmail.com",
  },
];
