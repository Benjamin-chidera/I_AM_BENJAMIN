// AI / ML & Agentic Systems
import pythonIcon from "../assets/ai/python.svg";
import langchainIcon from "../assets/ai/langchain.avif";
import langgraphIcon from "../assets/ai/langgraph.avif";
import crewaiIcon from "../assets/ai/crewai.webp";
import autogenIcon from "../assets/ai/autogen.png";
import openaiIcon from "../assets/ai/openai.svg";
import geminiIcon from "../assets/ai/gemini.svg";
import mistralIcon from "../assets/ai/mistral.svg";
import huggingfaceIcon from "../assets/ai/huggingface.svg";
import ollamaIcon from "../assets/ai/ollama.png";
import pineconeIcon from "../assets/ai/pinecone.png";
import tavilyIcon from "../assets/ai/tavily.png";

// Reliability, Cloud & DevOps
import langfuseIcon from "../assets/devops/langfuse.png";
import sentryIcon from "../assets/devops/sentry.svg";
import grafanaIcon from "../assets/devops/grafana.svg";
import posthogIcon from "../assets/devops/posthog.svg";
import dockerIcon from "../assets/devops/docker.svg";
import kubernetesIcon from "../assets/devops/kubernetes.svg";
import awsIcon from "../assets/devops/aws.svg";
import gcpIcon from "../assets/devops/gcp.svg";
import terraformIcon from "../assets/devops/terraform.svg";
import githubActionsIcon from "../assets/devops/github-actions.svg";

// Backend & Data
import fastapiIcon from "../assets/backend/fastapi.png";
import nodejsIcon from "../assets/backend/nj.png";
import expressIcon from "../assets/backend/ex.jpeg";
import postgresqlIcon from "../assets/backend/postgresql.svg";
import redisIcon from "../assets/backend/redis.svg";
import bullmqIcon from "../assets/backend/bullmq.png";
import kafkaIcon from "../assets/backend/kafka.svg";
import mongodbIcon from "../assets/backend/mo.webp";
import mysqlIcon from "../assets/backend/mysql.png";
import sqliteIcon from "../assets/backend/sqlite.gif";

// Frontend & Mobile
import typescriptIcon from "../assets/frontend/type.png";
import jsIcon from "../assets/frontend/js.png";
import reactIcon from "../assets/frontend/re.png";
import nextjsIcon from "../assets/frontend/nextjs.png";
import reactNativeIcon from "../assets/frontend/native.png";
import tailwindIcon from "../assets/frontend/tw.png";
import shadcnIcon from "../assets/frontend/shadcn.png";
import framerMotionIcon from "../assets/frontend/framer-motion.png";
import reduxIcon from "../assets/frontend/redux.svg";
import zustandIcon from "../assets/frontend/zustand.jpg";

// Testing & Tooling
import pytestIcon from "../assets/tools/pytest.svg";
import vitestIcon from "../assets/tools/vitest.svg";
import jestIcon from "../assets/tools/jest.svg";
import supertestIcon from "../assets/tools/supertest.svg";
import playwrightIcon from "../assets/tools/playwright.svg";
import swaggerIcon from "../assets/tools/swagger.svg";
import specDrivenIcon from "../assets/tools/spec-driven-development.svg";
import postmanIcon from "../assets/tools/postman.svg";
import gitIcon from "../assets/tools/git.svg";
import githubIcon from "../assets/tools/github.png";
import viteIcon from "../assets/tools/vite.svg";

import type { SkillCategory, SkillPillar } from "../types/portfolio";

export const SKILL_PILLARS: readonly SkillPillar[] = [
  {
    id: "agentic-ai",
    title: "Agentic AI & Orchestration",
    summary:
      "Stateful multi-agent systems with strict guardrails and tool calling.",
    items: [
      "LangGraph",
      "CrewAI",
      "AutoGen",
      "LangChain",
      "MCP (Model Context Protocol)",
      "Pydantic Structured Outputs",
      "Human-in-the-Loop",
      "Prompt Engineering",
    ],
  },
  {
    id: "llms-rag-voice",
    title: "LLMs, Hybrid RAG & Voice",
    summary:
      "Grounded retrieval pipelines and low-latency real-time voice agents.",
    items: [
      "OpenAI API",
      "Gemini API",
      "Mistral AI",
      "Ollama",
      "Hugging Face Transformers",
      "Pinecone",
      "Hybrid RAG",
      "Tavily",
      "Speech-to-Text",
      "Real-Time Voice Agents",
    ],
  },
  {
    id: "reliability",
    title: "Production Reliability & Observability",
    summary:
      "Infrastructure patterns that keep AI agents dependable under load.",
    items: [
      "Langfuse",
      "Sentry",
      "Grafana",
      "PostHog",
      "Apache Kafka",
      "Trace Evaluation",
      "Citation Grounding",
      "Idempotency",
      "Worker Leases",
      "Database-Backed Outboxes",
      "BullMQ",
      "Webhook Verification",
      "Exponential Backoff",
    ],
  },
  {
    id: "testing-devops",
    title: "Testing, Cloud & DevOps",
    summary:
      "Automated verification, containerization, and reproducible deployments.",
    items: [
      "PyTest",
      "Vitest",
      "Jest",
      "Supertest",
      "Playwright",
      "Docker",
      "Kubernetes",
      "AWS",
      "GCP",
      "Terraform",
      "GitHub Actions",
      "CI/CD",
      "OpenAPI / Swagger",
      "Spec-Driven Development",
    ],
  },
];

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: "ai-ml",
    title: "AI / ML & Agentic Systems",
    skills: [
      { id: "python", name: "Python", image: pythonIcon },
      { id: "langgraph", name: "LangGraph", image: langgraphIcon },
      { id: "langchain", name: "LangChain", image: langchainIcon },
      { id: "crewai", name: "CrewAI", image: crewaiIcon },
      { id: "autogen", name: "AutoGen", image: autogenIcon },
      { id: "openai", name: "OpenAI API", image: openaiIcon },
      { id: "gemini", name: "Gemini API", image: geminiIcon },
      { id: "mistral", name: "Mistral AI", image: mistralIcon },
      { id: "huggingface", name: "Hugging Face", image: huggingfaceIcon },
      { id: "ollama", name: "Ollama", image: ollamaIcon },
      { id: "pinecone", name: "Pinecone", image: pineconeIcon },
      { id: "tavily", name: "Tavily", image: tavilyIcon },
    ],
  },
  {
    id: "devops-observability",
    title: "Observability, Cloud & DevOps",
    skills: [
      { id: "langfuse", name: "Langfuse", image: langfuseIcon },
      { id: "sentry", name: "Sentry", image: sentryIcon },
      { id: "grafana", name: "Grafana", image: grafanaIcon },
      { id: "posthog", name: "PostHog", image: posthogIcon },
      { id: "docker", name: "Docker", image: dockerIcon },
      { id: "kubernetes", name: "Kubernetes", image: kubernetesIcon },
      { id: "aws", name: "AWS", image: awsIcon },
      { id: "gcp", name: "GCP", image: gcpIcon },
      { id: "terraform", name: "Terraform", image: terraformIcon },
      {
        id: "github-actions",
        name: "GitHub Actions",
        image: githubActionsIcon,
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & Data",
    skills: [
      { id: "fastapi", name: "FastAPI", image: fastapiIcon },
      { id: "nodejs", name: "Node.js", image: nodejsIcon },
      { id: "express", name: "Express.js", image: expressIcon },
      { id: "postgresql", name: "PostgreSQL", image: postgresqlIcon },
      { id: "redis", name: "Redis", image: redisIcon },
      { id: "bullmq", name: "BullMQ", image: bullmqIcon },
      { id: "kafka", name: "Apache Kafka", image: kafkaIcon },
      { id: "mongodb", name: "MongoDB", image: mongodbIcon },
      { id: "mysql", name: "MySQL", image: mysqlIcon },
      { id: "sqlite", name: "SQLite", image: sqliteIcon },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    skills: [
      { id: "ts", name: "TypeScript", image: typescriptIcon },
      { id: "js", name: "JavaScript", image: jsIcon },
      { id: "react", name: "React.js", image: reactIcon },
      { id: "nextjs", name: "Next.js", image: nextjsIcon },
      { id: "react-native", name: "React Native", image: reactNativeIcon },
      { id: "tailwind", name: "Tailwind CSS", image: tailwindIcon },
      { id: "shadcn", name: "ShadCN UI", image: shadcnIcon },
      { id: "framer", name: "Framer Motion", image: framerMotionIcon },
      { id: "redux", name: "Redux Toolkit", image: reduxIcon },
      { id: "zustand", name: "Zustand", image: zustandIcon },
    ],
  },
  {
    id: "testing-tooling",
    title: "Testing & Tooling",
    skills: [
      { id: "pytest", name: "PyTest", image: pytestIcon },
      { id: "vitest", name: "Vitest", image: vitestIcon },
      { id: "jest", name: "Jest", image: jestIcon },
      { id: "supertest", name: "Supertest", image: supertestIcon },
      { id: "playwright", name: "Playwright", image: playwrightIcon },
      { id: "swagger", name: "Swagger / OpenAPI", image: swaggerIcon },
      {
        id: "spec-driven-dev",
        name: "Spec-Driven Dev",
        image: specDrivenIcon,
      },
      { id: "postman", name: "Postman", image: postmanIcon },
      { id: "git", name: "Git", image: gitIcon },
      { id: "github", name: "GitHub", image: githubIcon },
      { id: "vite", name: "Vite", image: viteIcon },
    ],
  },
];
