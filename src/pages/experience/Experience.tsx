import {
  Briefcase,
  Building2,
  Calendar,
  Cpu,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { Card } from "../../components/UI";
import { EXPERIENCES } from "../../data/experience";

const Experience = () => {
  return (
    <section className="px-2 pt-8">
      <div className="mb-8 border-b border-white/10 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
          Experience
        </h1>
        <p className="mt-1.5 text-sm text-slate-400 md:text-base">
          Over 4 years of experience building production AI products, agentic
          systems, and full-stack web &amp; mobile applications.
        </p>
      </div>

      <div className="relative space-y-6 before:absolute before:inset-0 before:ml-4 before:h-full before:w-0.5 before:-translate-x-px before:bg-gradient-to-b before:from-cyan-500/80 before:via-violet-500/60 before:to-transparent md:before:ml-6">
        {EXPERIENCES.map((exp) => (
          <article key={exp.id} className="group relative flex items-start">
            <div className="absolute left-0 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-cyan-500/50 bg-[#0c0c1d] md:h-12 md:w-12">
              <Briefcase
                className="h-4 w-4 text-cyan-400 md:h-5 md:w-5"
                aria-hidden="true"
              />
            </div>

            <div className="ml-12 w-full md:ml-20">
              <Card className="p-5 hover:border-cyan-500/35">
                <div className="mb-3 flex flex-col justify-between gap-2 md:flex-row md:items-start md:gap-4">
                  <div>
                    <h2 className="mb-1.5 text-base font-bold text-white md:text-lg">
                      {exp.role}
                    </h2>
                    <p className="flex items-center gap-2.5 text-sm font-medium text-cyan-400">
                      {exp.logo ? (
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/15 p-0.5 ${
                            exp.logoBg ?? "bg-white/95"
                          }`}
                        >
                          <img
                            src={exp.logo}
                            alt={`${exp.companyName} logo`}
                            width={24}
                            height={24}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain"
                          />
                        </span>
                      ) : (
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-300">
                          <Building2 size={14} aria-hidden="true" />
                        </span>
                      )}
                      <span>{exp.companyName}</span>
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2 md:flex-col md:items-end">
                    <span className="flex shrink-0 items-center whitespace-nowrap rounded-lg bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300">
                      <Calendar
                        size={12}
                        className="mr-2 shrink-0 text-cyan-400"
                        aria-hidden="true"
                      />
                      {exp.years}
                    </span>
                    {exp.location && (
                      <span className="flex items-center text-xs text-slate-400">
                        <MapPin
                          size={12}
                          className="mr-1 shrink-0"
                          aria-hidden="true"
                        />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mb-4 max-w-[72ch] text-sm leading-relaxed text-slate-300">
                  {exp.description}
                </p>

                {exp.achievements.length > 0 && (
                  <ul className="mb-4 max-w-[72ch] list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
                    {exp.achievements.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}

                {exp.engineeringDecision && (
                  <div className="mb-4 rounded-xl border border-cyan-500/20 bg-cyan-950/25 p-4">
                    <p className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                      <Cpu size={14} aria-hidden="true" />
                      <span>{exp.engineeringDecision.title}</span>
                    </p>
                    <p className="mt-1.5 max-w-[70ch] text-xs leading-relaxed text-slate-300 md:text-sm">
                      {exp.engineeringDecision.detail}
                    </p>
                  </div>
                )}

                {exp.highlights.length > 0 && (
                  <div className="border-t border-white/10 pt-3">
                    <span className="text-xs font-semibold text-slate-400">
                      Links
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {exp.highlights.map((item) => (
                        <a
                          key={item.label}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200 transition-colors hover:border-violet-400/50 hover:bg-violet-500/20 hover:text-white"
                        >
                          <span>{item.label}</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
