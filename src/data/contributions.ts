import lexisLogo from "../assets/logos/lexis.png";
import type { ContributionItem } from "../types/portfolio";

export const CONTRIBUTIONS: readonly ContributionItem[] = [
  {
    id: "rhea",
    repository: "Rhea",
    logo: null,
    organization: "Collaborative Project · AI Engineer",
    title: "AI Sales Assistant & Real-Time Voice Platform",
    type: "Collaboration",
    status: "Active",
    date: "2026 – Present",
    summary:
      "Collaborating with a team of engineers to build a real-time voice and multi-channel AI sales agent handling customer outreach, lead qualification, negotiation, and appointment booking tailored to business knowledge. Built stateful LangGraph flows, tool-calling steps, and model routing across Gemini API and local Ollama models, integrated WhatsApp chat alongside voice and social rollouts, and set up Langfuse tracing and Sentry monitoring.",
    architectureHighlight:
      "Stateful LangGraph routing across Gemini API and local Ollama models with Langfuse trace inspection and Sentry error telemetry.",
    toolsUsed: [
      "Python",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "Gemini API",
      "Ollama",
      "React",
      "Langfuse",
      "Sentry",
    ],
    links: [],
  },
  {
    id: "lexis",
    repository: "Lexis",
    logo: lexisLogo,
    organization: "Collaborative Project · AI Engineer",
    title: "Multi-Agent Legal Research & Document Automation",
    type: "Open Source",
    status: "Shipped",
    date: "2026",
    summary:
      "Worked with a practising legal professional to build a multi-agent legal research and drafting assistant that cuts manual lookup time. Built CrewAI and LangGraph pipelines combining Pinecone vector search with Tavily live web search for citation-grounded responses, and iterated on retrieval accuracy using Langfuse trace inspection and Sentry.",
    architectureHighlight:
      "Hybrid retrieval combining Pinecone semantic search with Tavily live search and Langfuse evaluation to enforce verifiable source citations.",
    toolsUsed: [
      "Python",
      "FastAPI",
      "LangGraph",
      "CrewAI",
      "Pinecone",
      "Tavily",
      "React",
      "Docker",
      "Langfuse",
      "Sentry",
    ],
    links: [
      {
        label: "Server Repo",
        url: "https://github.com/Benjamin-chidera/Lexis---Server",
        variant: "secondary",
      },
      {
        label: "Client Repo",
        url: "https://github.com/Benjamin-chidera/Lexis---Client",
        variant: "primary",
      },
    ],
  },
];

export const GITHUB_PROFILE_URL = "https://github.com/Benjamin-chidera";
