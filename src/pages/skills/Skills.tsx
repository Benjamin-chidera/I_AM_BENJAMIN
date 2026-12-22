import { motion } from "framer-motion";
import { SKILL_CATEGORIES, SKILL_PILLARS } from "../../data/skills";
import type { SkillIconItem } from "../../types/portfolio";

interface SkillGridProps {
  readonly skills: readonly SkillIconItem[];
}

const SkillGrid = ({ skills }: SkillGridProps) => (
  <ul className="mx-auto grid max-w-5xl grid-cols-3 place-items-center gap-5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
    {skills.map((skill) => (
      <li
        key={skill.id}
        className="group flex w-full flex-col items-center gap-2.5 rounded-2xl border border-white/5 bg-[#13132b]/70 p-4 transition-colors duration-200 hover:border-cyan-500/30"
      >
        <img
          src={skill.image}
          alt={skill.name}
          width={64}
          height={64}
          decoding="async"
          className="h-14 w-14 object-contain transition-transform duration-200 group-hover:scale-105 md:h-16 md:w-16"
        />
        <span className="text-center text-xs font-medium text-slate-300 transition-colors group-hover:text-white md:text-sm">
          {skill.name}
        </span>
      </li>
    ))}
  </ul>
);

export const Skills = () => {
  return (
    <section id="skills" className="my-10 px-2">
      {/* Section Header */}
      <motion.div
        className="mb-10 flex items-center justify-center gap-3"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div
          className="h-0.5 w-10 bg-slate-400/50 md:w-20"
          aria-hidden="true"
        />
        <h1 className="text-2xl font-bold tracking-tight text-white md:text-4xl">
          Skills
        </h1>
        <div
          className="h-0.5 w-10 bg-slate-400/50 md:w-20"
          aria-hidden="true"
        />
      </motion.div>

      {/* Core Production Engineering Capabilities */}
      <div className="mx-auto mb-14 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
        {SKILL_PILLARS.map((pillar) => (
          <article
            key={pillar.id}
            className="rounded-2xl border border-white/10 bg-[#13132b] p-5"
          >
            <h2 className="text-base font-bold text-white md:text-lg">
              {pillar.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400 md:text-sm">
              {pillar.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {pillar.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-cyan-500/20 bg-cyan-950/35 px-2.5 py-1 font-mono text-xs text-cyan-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Categorized Stack Icons */}
      <div className="space-y-12">
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.id}>
            <h2 className="mb-6 text-center text-lg font-semibold text-cyan-400 md:text-xl">
              {category.title}
            </h2>
            <SkillGrid skills={category.skills} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
