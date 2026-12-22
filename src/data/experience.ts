import curafluxLogo from "../assets/logos/curaflux.svg";
import dundeeLogo from "../assets/logos/dundee.png";
import techstudioLogo from "../assets/logos/techstudio.png";
import type { ExperienceItem } from "../types/portfolio";

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: "curaflux",
    role: "Software AI Engineer",
    companyName: "CuraFlux (Healthcare Technology Platform)",
    logo: curafluxLogo,
    logoBg: "bg-[#0c0c1d]",
    location: "Remote",
    years: "Jan 2024 – Present",
    description:
      "Healthcare staffing platform used by hospitals to automate clinical shift bookings and workforce management.",
    achievements: [
      "Built a stateful shift-booking agent in Python, FastAPI, and LangGraph automating clinical shift lifecycles with bounded invitation waves, hard eligibility checks, and dynamic timing windows.",
      "Designed clinician ranking and dispatch logic scoring proximity, reliability, and hospital familiarity while reserving fair shift access for newcomers.",
      "Shipped multi-channel AI booking flows across WhatsApp, web, mobile apps, an agency booking engine, and an active automated voice-call rollout.",
      "Engineered idempotent background job pipelines using PostgreSQL, Redis, BullMQ, and database-backed outboxes with worker leases, deduplication, webhook verification, and exponential backoff.",
      "Built React, TypeScript, and React Native/Expo interfaces wired to REST APIs and WebSockets/Socket.IO for live shift updates, admin dashboards, and RBAC.",
      "Debugged production concurrency bugs and agent failures with Sentry, structured logs, PyTest, Vitest, and Supertest across Docker and GitHub Actions.",
    ],
    engineeringDecision: {
      title: "Architecture highlight — idempotent dispatch under hospital load",
      detail:
        "Decoupled LangGraph invitation waves from side effects using a PostgreSQL outbox + BullMQ worker leases and webhook signature verification, preventing duplicate shift confirmations or double-billing during retries and concurrent clinician responses.",
    },
    highlights: [
      {
        label: "CuraFlux",
        url: "https://curaflux.netlify.app/",
      },
    ],
  },
  {
    id: "university-of-dundee",
    role: "Volunteer JavaScript Lab Practice Assistant",
    companyName: "University of Dundee",
    logo: dundeeLogo,
    location: "Dundee, United Kingdom",
    years: "2025 – 2026",
    description:
      "Supported undergraduate students during JavaScript lab sessions with coursework, debugging, and core software engineering practices.",
    achievements: [
      "Provided one-on-one and group mentoring on JavaScript fundamentals, DOM behavior, and systematic debugging.",
      "Guided students on clean coding habits, version control with Git, and structured problem-solving.",
    ],
    highlights: [],
  },
  {
    id: "tech-studio-academy",
    role: "Full-Stack Engineer",
    companyName: "Tech Studio Academy",
    logo: techstudioLogo,
    location: "Lagos, Nigeria",
    years: "2023 – 2024",
    description:
      "Built production web applications including Skicom, an e-commerce platform covering product discovery, customer accounts, and order management.",
    achievements: [
      "Built backend REST APIs, MySQL schemas, and React/TypeScript storefronts for product browsing and checkout flows.",
      "Handled async data fetching, form validation, and error states, debugging API and database issues with Postman, SQL, Jest, and Vitest.",
      "Reviewed pull requests across feature branches and mentored junior developers on debugging and architectural reasoning.",
    ],
    highlights: [
      {
        label: "Tech Studio Academy",
        url: "https://techstudioacademy.com",
      },
      {
        label: "Skycom",
        url: "https://skycom.vercel.app/",
      },
      {
        label: "10x Revenue",
        url: "https://10-x.vercel.app/",
      },
    ],
  },
  {
    id: "wiibi",
    role: "Frontend Engineer",
    companyName: "WIIBI",
    logo: null,
    location: "Lagos, Nigeria",
    years: "Sep – Dec 2023",
    description:
      "Built property search web applications designed to make listing discovery faster and easier to navigate.",
    achievements: [
      "Built server-rendered React, Next.js, TypeScript, and Redux interfaces connected to backend REST APIs.",
      "Resolved async state and API synchronization bugs alongside backend engineers to keep search results accurate and stable.",
    ],
    highlights: [
      {
        label: "Ghost Air Homes",
        url: "https://www.ghostair.homes/",
      },
    ],
  },
];
