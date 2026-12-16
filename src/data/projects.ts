export interface Project {
  slug: string;
  name: string;
  category: string;
  status: string;
  role: string;
  description: string;
  problem: string;
  solution: string;
  challenge: string;
  outcome: string;
  stack: string[];
  features: string[];
  architecture: string[];
  github?: string;
  demo?: string;
  demoLabel?: string;
}

export const projects: Project[] = [
  {
    slug: "semaphore",
    name: "Semaphore",
    category: "Coastal forecasting",
    status: "Public dashboard",
    role: "Undergraduate researcher",
    description:
      "I helped the Conrad Blucher Institute forecast water temperatures in the Laguna Madre and visualize the range of possible outcomes.",
    problem:
      "A cold front can leave sea turtles unable to swim. Researchers need to see when water temperatures might drop and how much the forecasts disagree.",
    solution:
      "I worked on storing multiple predictions for each forecast time in Semaphore. In Flare, the companion dashboard, I helped turn those predictions into hourly percentile bands.",
    challenge:
      "A single observation and a set of model predictions can share a timestamp. I updated the database writes to preserve the grouping and added tests for both kinds of input.",
    outcome:
      "The institute publishes water temperature forecasts for South Bird Island. Visitors can compare predictions with station readings and explore the spread across models.",
    stack: ["Python", "pandas", "SQLAlchemy", "PostgreSQL", "Vue"],
    features: [
      "Five-day forecasts",
      "Ensemble storage",
      "Hourly percentile bands",
    ],
    architecture: ["Weather feeds", "Semaphore", "PostgreSQL", "Flare charts"],
    github: "https://github.com/conrad-blucher-institute/semaphore",
    demo: "https://sherlock-prod.tamucc.edu/flare/south-bird-island",
    demoLabel: "View forecast",
  },
  {
    slug: "playlist-agent",
    name: "Playlist Agent",
    category: "Applied AI",
    status: "Private alpha",
    role: "Full-stack developer",
    description:
      "I built a playlist generator that interviews listeners about their taste and checks song suggestions against Spotify before publishing.",
    problem:
      "A model can suggest a plausible song with the wrong title or artist. If the app publishes it immediately, the listener has to catch each mistake.",
    solution:
      "I separated the interview, generation, Spotify search and evaluation steps. The API returns the proposed tracks and their scores even when the playlist fails a check.",
    challenge:
      "The first search result can be a different recording. I check title similarity alongside catalog coverage, duplicates and requested length, and use Braintrust to compare model runs.",
    outcome:
      "The private alpha can hold back a playlist that fails any of the four checks. The web interface requires an invitation code.",
    stack: ["Python", "FastAPI", "Next.js", "Spotify API", "Braintrust"],
    features: [
      "Adaptive interview",
      "Gemini and OpenRouter",
      "Four publication checks",
    ],
    architecture: [
      "Interview",
      "LLM suggestions",
      "Spotify search",
      "Evaluation",
      "Publish",
    ],
    github: "https://github.com/jeremiahsosa77/playlist-agent",
    demo: "https://playlist-agent-web.vercel.app",
    demoLabel: "Invite-only alpha",
  },
  {
    slug: "movewise",
    name: "MoveWise",
    category: "Housing search",
    status: "Prototype",
    role: "Full-stack developer",
    description:
      "I built a rental search prototype that explains how budget, commute and personal priorities change the ranking of San Antonio homes.",
    problem:
      "Renters often have to compare a cheaper apartment with a longer commute against a more expensive place closer to work. A price filter hides that trade-off.",
    solution:
      "I wrote a scoring function that weights seven factors using the renter’s profile. Each result explains the score and flags any rent above the stated limit.",
    challenge:
      "A high score for amenities can hide an expensive rent. I added a separate budget adjustment and made the calculation repeatable so renters can compare the same homes under different priorities.",
    outcome:
      "The prototype ranks ten sample listings. Signed-in users can save their profile and shortlist through the database-backed routes.",
    stack: ["Next.js", "TypeScript", "Auth.js", "Prisma", "PostgreSQL"],
    features: [
      "Renter profiles",
      "Weighted ranking",
      "Score explanations",
      "Saved homes",
    ],
    architecture: [
      "Renter profile",
      "Sample listings",
      "LifeFit scoring",
      "Ranked homes",
    ],
    github: "https://github.com/jeremiahsosa77/movewise",
  },
  {
    slug: "life-os",
    name: "Life OS",
    category: "Productivity",
    status: "Sign-in required",
    role: "Full-stack developer",
    description:
      "I built a personal planner that connects daily priorities, workouts and journal entries to longer-term goals.",
    problem:
      "A daily checklist shows what got done. I wanted to see whether the work I put in each day actually moved a goal forward.",
    solution:
      "I grouped routines, three daily priorities and evening reflections by local date. Weekly reviews and charts pull those records into a longer view of progress.",
    challenge:
      "A longer run and a faster mile move the numbers in opposite directions. I calculate progress from a baseline and account for both increasing and decreasing targets.",
    outcome:
      "The app lets users compare their plans with their journal history, log training and track milestones in one account.",
    stack: ["Next.js", "TypeScript", "Supabase", "Recharts", "Vitest"],
    features: [
      "Daily priorities",
      "Workout logs",
      "Goal charts",
      "Weekly reviews",
    ],
    architecture: [
      "Daily entries",
      "Server actions",
      "Supabase",
      "Progress charts",
    ],
    github: "https://github.com/jeremiahsosa77/life-os",
    demo: "https://life-os-ruby-mu.vercel.app",
    demoLabel: "Open sign-in",
  },
  {
    slug: "pitchlab",
    name: "Pitch Lab Athletics",
    category: "Sports technology",
    status: "Prototype",
    role: "Full-stack developer",
    description:
      "I built a pitching coach’s scheduling platform with separate workspaces for athletes, families and the coach.",
    problem:
      "A parent may pay for several lessons at once. The coach and family need a shared record of which athlete booked a slot and how many sessions remain.",
    solution:
      "I connected a Next.js interface to a Hono API and modeled lesson credits, bookings and coaching records in Postgres. The database checks account permissions when a user reserves a slot.",
    challenge:
      "Payment notifications can arrive more than once. I made credit grants depend on verified Stripe events and added checks so a repeated event cannot grant another lesson.",
    outcome:
      "The public prototype shows the coaching programs. Local tests cover booking and payment logic. Live transactions still need verification.",
    stack: ["Next.js", "Hono", "Supabase", "Stripe", "Zod"],
    features: [
      "Family accounts",
      "Lesson credits",
      "Coach schedule",
      "Progress reports",
    ],
    architecture: [
      "Athlete Hub",
      "Hono API",
      "Postgres transactions",
      "Coach workspace",
    ],
    github: "https://github.com/jeremiahsosa77/PitchLabz",
    demo: "https://pitchlab-coaching.sappy-pig-8554.chatgpt.site/",
    demoLabel: "View prototype",
  },
  {
    slug: "operator",
    name: "Operator Interface",
    category: "Creative development",
    status: "Local development",
    role: "Designer and developer",
    description:
      "I designed this portfolio as an interactive operator console. Each piece of equipment opens a different part of my engineering background.",
    problem:
      "I wanted a game-style interface that a recruiter could also skim quickly on a phone or navigate with a keyboard.",
    solution:
      "I paired direct page links with an equipment inspector. Both use the same project and profile data, so a visitor can switch paths without losing access to the details.",
    challenge:
      "An animated scene can be slow to load or unavailable. I separated camera and selection state from the renderer so original stills and an optional Spline scene can share the same controls.",
    outcome:
      "The local build includes the interactive inspector, direct case-study routes and a contact form that checks whether delivery is configured.",
    stack: ["Next.js", "TypeScript", "Motion", "Playwright"],
    features: [
      "Equipment inspection",
      "Keyboard navigation",
      "Lite mode",
      "Contact form",
    ],
    architecture: [
      "Typed content",
      "Next.js routes",
      "Inspection state",
      "Scene renderer",
    ],
    demo: "/",
    demoLabel: "Main menu",
  },
];
