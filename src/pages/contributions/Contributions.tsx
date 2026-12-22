import { useMemo, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { Cpu, ExternalLink, GitPullRequest, Users } from "lucide-react";
import { motion } from "framer-motion";
import { CONTRIBUTIONS, GITHUB_PROFILE_URL } from "../../data/contributions";
import type { ContributionItem } from "../../types/portfolio";

const DESCRIPTION_THRESHOLD = 160;

const getStatusBadgeClasses = (status: ContributionItem["status"]): string => {
  switch (status) {
    case "Merged":
    case "Shipped":
      return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
    case "Active":
    case "In Review":
      return "bg-cyan-500/15 text-cyan-300 border-cyan-500/30";
  }
};

export const Contributions = () => {
  const [selectedType, setSelectedType] = useState<string>("All");
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    () => new Set()
  );

  const filterOptions = useMemo(() => {
    const types = Array.from(new Set(CONTRIBUTIONS.map((item) => item.type)));
    return types.length > 1 ? ["All", ...types] : [];
  }, []);

  const visibleContributions = useMemo(() => {
    if (selectedType === "All") {
      return CONTRIBUTIONS;
    }
    return CONTRIBUTIONS.filter((item) => item.type === selectedType);
  }, [selectedType]);

  const toggleDescription = (contributionId: string) => {
    setExpandedItems((previous) => {
      const next = new Set(previous);
      if (next.has(contributionId)) {
        next.delete(contributionId);
      } else {
        next.add(contributionId);
      }
      return next;
    });
  };

  return (
    <section id="contributions" className="px-2 pt-6 md:pt-10">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Open Source &amp; Contributions
          </h1>
          <p className="mt-2 max-w-[65ch] text-sm text-slate-400 md:text-base">
            Collaborative AI systems, open-source repositories, and engineering
            contributions built alongside teams and domain specialists.
          </p>
        </div>

        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-500/40 hover:bg-white/10 hover:text-white sm:self-auto"
        >
          <FaGithub size={16} aria-hidden="true" />
          <span>GitHub Profile</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>

      {filterOptions.length > 0 && (
        <div
          role="group"
          aria-label="Filter contributions by type"
          className="mt-6 flex flex-wrap gap-2"
        >
          {filterOptions.map((option) => {
            const isSelected = selectedType === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedType(option)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-300"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleContributions.map((item) => {
          const isExpanded = expandedItems.has(item.id);
          const showToggle = item.summary.length > DESCRIPTION_THRESHOLD;
          const TypeIcon = item.type === "Open Source" ? GitPullRequest : Users;

          return (
            <motion.article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#13132b] p-6 transition-colors duration-200 hover:border-cyan-500/35"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
            >
              {/* Header row */}
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  {item.logo ? (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-black">
                      <img
                        src={item.logo}
                        alt={`${item.repository} logo`}
                        width={44}
                        height={44}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-cyan-400">
                      <TypeIcon size={18} aria-hidden="true" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs text-cyan-400">
                      {item.repository}
                    </p>
                    <p className="text-xs text-slate-400">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClasses(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {item.date}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="mb-4 flex-1">
                <h2 className="mb-2 text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                  {item.title}
                </h2>

                <p
                  className={`text-sm leading-relaxed text-slate-300 ${
                    isExpanded ? "" : "line-clamp-4"
                  }`}
                >
                  {item.summary}
                </p>

                {showToggle && (
                  <button
                    type="button"
                    onClick={() => toggleDescription(item.id)}
                    aria-expanded={isExpanded}
                    className="mt-1.5 text-xs font-medium text-cyan-400 transition-colors hover:text-cyan-300"
                  >
                    {isExpanded ? "Show less" : "Show more"}
                  </button>
                )}

                {item.architectureHighlight && (
                  <div className="mt-4 rounded-xl border border-white/10 bg-[#0c0c1d]/70 p-3.5">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                      <Cpu size={13} aria-hidden="true" />
                      <span>System design</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {item.architectureHighlight}
                    </p>
                  </div>
                )}

                {item.toolsUsed.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-cyan-500/20 bg-cyan-950/40 px-2.5 py-0.5 font-mono text-xs text-cyan-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Links */}
              {item.links.length > 0 && (
                <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-4">
                  {item.links.map((link) => {
                    const isPrimary = link.variant === "primary";
                    return (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-colors ${
                          isPrimary
                            ? "border border-cyan-500/25 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-200"
                            : "bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <FaGithub size={15} aria-hidden="true" />
                        <span>{link.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default Contributions;
