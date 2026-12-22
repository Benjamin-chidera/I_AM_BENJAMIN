import type { AboutData } from "../types/portfolio";

export const ABOUT_DATA: AboutData = {
  heading: "About Benjamin",
  intro:
    "Hi, I'm Benjamin Benjamin Chidera, a Software and AI Engineer with over 4 years of experience building production AI products, web applications, and mobile apps. From Dundee and currently based in Glasgow, United Kingdom, I began in frontend engineering in 2022 and expanded into full-stack systems and production agentic AI — combining dependable backend infrastructure with intuitive user experiences.",
  whatIBuild:
    "My primary focus is shipping AI products that hold up under real production workloads: stateful multi-agent workflows, tool-calling pipelines, hybrid RAG with verifiable citations, and real-time voice agents. Alongside the agent layer, I build the production infrastructure these systems rely on — idempotent job queues, database-backed outboxes, worker leases, webhook signature verification, Langfuse trace evaluation, and Sentry observability.",
  background:
    "I hold a Master's degree in Computer Science (MSc) from the University of Dundee and a Bachelor's degree in Business Administration (BSc) from Caritas University. Pairing deep computer science fundamentals with business grounding helps me turn messy operational requirements into reliable, market-viable AI products. Across engineering roles at CuraFlux, Tech Studio Academy, and WIIBI, I've built autonomous healthcare shift-booking agents, multi-channel web and mobile applications, e-commerce platforms, and property search experiences.",
  education: [
    {
      degree: "Master's Degree — MSc Computer Science",
      institution: "University of Dundee, United Kingdom",
      period: "2025 – 2026",
    },
    {
      degree: "Bachelor's Degree — BSc Business Administration",
      institution: "Caritas University, Nigeria",
      period: "2018 – 2022",
    },
  ],
  competencies: [
    {
      category: "Agentic AI",
      items:
        "LangGraph, CrewAI, AutoGen, LangChain, MCP (Model Context Protocol), Stateful Multi-Agent Systems, Tool Calling, Pydantic Structured Outputs, Human-in-the-Loop Flows, Prompt Engineering",
    },
    {
      category: "LLMs, RAG & Voice",
      items:
        "OpenAI API, Gemini API, Mistral AI, Hugging Face Transformers, Ollama, Pinecone, Vector Databases, Hybrid RAG, Tavily, Speech-to-Text, Real-Time Voice Agents",
    },
    {
      category: "Reliability & Monitoring",
      items:
        "Langfuse, Sentry, Grafana, PostHog, Trace Evaluation, Citation Grounding, Idempotency, Worker Leases, Deduplication, Database-Backed Outboxes, Exponential Backoff, Structured Logging",
    },
    {
      category: "Backend & Data",
      items:
        "Python, FastAPI, Node.js, Express.js, PostgreSQL, MySQL, MariaDB, Redis, BullMQ, Apache Kafka, Prisma ORM, REST APIs, WebSockets / Socket.IO",
    },
    {
      category: "Frontend & Mobile",
      items:
        "React, TypeScript, JavaScript, Next.js, Vite, Tailwind CSS, ShadCN UI, Framer Motion, Redux Toolkit, Zustand, React Native / Expo",
    },
    {
      category: "Testing & DevOps",
      items:
        "PyTest, Vitest, Jest, Supertest, Playwright, Postman, Docker, Kubernetes, AWS, GCP, Terraform, GitHub Actions, CI/CD, OpenAPI / Swagger, Spec-Driven Development",
    },
  ],
  collaborations:
    "Rather than building isolated side demos, I focus on continuous upskilling, open-source contributions, and collaborative AI product builds. Alongside my work at CuraFlux, I collaborate with engineers and domain experts on multi-agent AI products — including Rhea, a real-time voice and multi-channel AI sales assistant, and Lexis, a citation-grounded multi-agent legal research platform built with a practising legal professional.",
  communityAndLife:
    "Outside of shipping AI products and code, I take part in hackathons — including JPMorgan Chase's Code for Good (2025) — and enjoy mentoring developers, most recently serving as a Volunteer JavaScript Lab Practice Assistant at the University of Dundee (2025). Away from the keyboard, you'll likely find me on the football pitch, exploring new places, or spending time with family and friends.",
  closingNote:
    "Always open to engineering collaborations, open-source contributions, and building production AI products — let's connect at",
};
