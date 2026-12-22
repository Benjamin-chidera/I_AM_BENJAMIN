import { useEffect, useRef } from "react";
import { SKILL_CATEGORIES } from "../data/skills";

interface BubbleMotion {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

// Curate a balanced spread of flagship 2026 AI, Cloud, Backend, and Frontend logos for floating bubbles
const FEATURED_BUBBLE_IDS = new Set([
  "python",
  "langgraph",
  "openai",
  "gemini",
  "crewai",
  "langfuse",
  "sentry",
  "docker",
  "kubernetes",
  "aws",
  "fastapi",
  "postgresql",
  "redis",
  "bullmq",
  "ts",
  "react",
]);

const BUBBLE_SKILLS = SKILL_CATEGORIES.flatMap((category) => category.skills).filter(
  (skill) => FEATURED_BUBBLE_IDS.has(skill.id)
);

const BUBBLE_SIZES = [48, 56, 44, 60, 52, 46, 58, 50];

export const FloatingSkillBubbles = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = 0;

    // Distribute bubbles across a well-spaced grid with deterministic offsets so they never clump
    const columns = 4;
    const rows = Math.ceil(BUBBLE_SKILLS.length / columns);

    const motions: BubbleMotion[] = BUBBLE_SKILLS.map((_, index) => {
      const col = index % columns;
      const row = Math.floor(index / columns);
      const size = BUBBLE_SIZES[index % BUBBLE_SIZES.length];

      const cellWidth = width / columns;
      const cellHeight = height / rows;
      const offsetX = ((index * 37) % 60) / 100;
      const offsetY = ((index * 53) % 60) / 100;

      const angle = ((index * 67 + 25) % 360) * (Math.PI / 180);
      const speed = 0.28 + (index % 4) * 0.08;

      return {
        x: Math.max(
          16,
          Math.min(width - size - 16, col * cellWidth + cellWidth * (0.2 + offsetX))
        ),
        y: Math.max(
          80,
          Math.min(
            height - size - 16,
            row * cellHeight + cellHeight * (0.2 + offsetY)
          )
        ),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size,
      };
    });

    const applyPositions = () => {
      for (let i = 0; i < motions.length; i += 1) {
        const element = itemRefs.current[i];
        if (!element) continue;
        const bubble = motions[i];
        element.style.transform = `translate3d(${bubble.x.toFixed(1)}px, ${bubble.y.toFixed(1)}px, 0)`;
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      for (const bubble of motions) {
        bubble.x = Math.max(0, Math.min(width - bubble.size, bubble.x));
        bubble.y = Math.max(0, Math.min(height - bubble.size, bubble.y));
      }
      applyPositions();
    };

    const tick = () => {
      if (!document.hidden) {
        for (const bubble of motions) {
          bubble.x += bubble.vx;
          bubble.y += bubble.vy;

          if (bubble.x <= 8 || bubble.x >= width - bubble.size - 8) {
            bubble.vx *= -1;
            bubble.x = Math.max(8, Math.min(width - bubble.size - 8, bubble.x));
          }

          if (bubble.y <= 72 || bubble.y >= height - bubble.size - 8) {
            bubble.vy *= -1;
            bubble.y = Math.max(
              72,
              Math.min(height - bubble.size - 8, bubble.y)
            );
          }
        }
        applyPositions();
      }
      animationFrameId = window.requestAnimationFrame(tick);
    };

    applyPositions();
    if (!prefersReducedMotion) {
      animationFrameId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle atmospheric depth */}
      <div
        className="absolute left-1/4 top-1/4 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 h-[420px] w-[420px] translate-x-1/3 translate-y-1/3 rounded-full opacity-15 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
        }}
      />

      {/* Floating glass skill bubbles */}
      {BUBBLE_SKILLS.map((skill, index) => {
        const size = BUBBLE_SIZES[index % BUBBLE_SIZES.length];
        return (
          <div
            key={skill.id}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            className="absolute left-0 top-0 flex items-center justify-center rounded-full border border-white/10 opacity-35 will-change-transform"
            style={{
              width: size,
              height: size,
              background:
                "radial-gradient(circle at 30% 28%, rgba(255, 255, 255, 0.14), rgba(19, 19, 43, 0.55) 65%, rgba(12, 12, 29, 0.75))",
              boxShadow:
                "inset 0 1px 1px rgba(255, 255, 255, 0.14), 0 8px 24px rgba(0, 0, 0, 0.35)",
            }}
          >
            <img
              src={skill.image}
              alt=""
              width={Math.round(size * 0.52)}
              height={Math.round(size * 0.52)}
              loading="lazy"
              decoding="async"
              className="object-contain opacity-90"
              style={{
                width: Math.round(size * 0.52),
                height: Math.round(size * 0.52),
              }}
            />
          </div>
        );
      })}
    </div>
  );
};
