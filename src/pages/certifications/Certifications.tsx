import { useMemo, useState } from "react";
import { Award, Calendar, ChevronDown, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "../../data/certifications";
import type { CertificationItem } from "../../types/portfolio";

const Certifications = () => {
  const [expandedCourses, setExpandedCourses] = useState<Set<string>>(
    () => new Set()
  );

  const groupedCerts = useMemo(() => {
    const groups: Record<string, CertificationItem[]> = {};
    for (const cert of CERTIFICATIONS) {
      const year = cert.yearIssued || "Other";
      if (!groups[year]) {
        groups[year] = [];
      }
      groups[year].push(cert);
    }
    return Object.entries(groups).sort((a, b) => b[0].localeCompare(a[0]));
  }, []);

  const toggleCourses = (certId: string) => {
    setExpandedCourses((previous) => {
      const next = new Set(previous);
      if (next.has(certId)) {
        next.delete(certId);
      } else {
        next.add(certId);
      }
      return next;
    });
  };

  return (
    <section className="mt-10 w-full space-y-8 px-2">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight text-white md:text-3xl">
            <Award className="text-amber-400" aria-hidden="true" />
            <span>Certifications &amp; Licenses</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-400 md:text-base">
            Curated professional credentials in agentic AI, RAG, and full-stack
            engineering.
          </p>
        </div>
      </div>

      <div className="relative">
        {groupedCerts.map(([year, yearCerts]) => (
          <div key={year} className="relative mb-12">
            {/* Year Marker */}
            <div className="sticky top-20 z-10 mb-6 flex items-center gap-4 bg-[#0c0c1d]/95 py-2 backdrop-blur-sm">
              <div className="flex items-center rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-1.5 font-mono text-sm font-semibold text-amber-300">
                <Calendar size={14} className="mr-2" aria-hidden="true" />
                {year}
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
            </div>

            {/* Cards Grid */}
            <div className="ml-4 grid grid-cols-1 gap-5 border-l-2 border-white/10 pl-3 md:ml-0 md:grid-cols-2 md:pl-5 lg:grid-cols-3">
              {yearCerts.map((cert) => {
                const hasCourses =
                  cert.courses !== undefined && cert.courses.length > 0;
                const isExpanded = expandedCourses.has(cert.id);

                return (
                  <article
                    key={cert.id}
                    className={`group relative flex flex-col rounded-2xl border border-white/10 bg-[#13132b] p-5 transition-colors duration-200 hover:border-amber-500/40 ${
                      hasCourses ? "md:col-span-2 lg:col-span-3" : ""
                    }`}
                  >
                    <div className="mb-4 flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors duration-200 group-hover:text-amber-400">
                        <Award size={20} aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h2 className="font-semibold leading-snug text-white transition-colors group-hover:text-amber-200">
                          {cert.name}
                        </h2>
                        <p className="mt-1 text-xs font-medium text-slate-400">
                          {cert.organization}
                        </p>
                      </div>
                    </div>

                    {hasCourses && isExpanded && cert.courses && (
                      <ul className="mb-4 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-2">
                        {cert.courses.map((course) => (
                          <li
                            key={course.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-[#0c0c1d]/70 px-3.5 py-2.5 text-xs"
                          >
                            <span className="text-slate-200">{course.name}</span>
                            <a
                              href={course.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View credential for ${course.name}`}
                              className="inline-flex shrink-0 items-center gap-1 font-medium text-cyan-400 hover:text-cyan-300"
                            >
                              <span>Verify</span>
                              <ExternalLink size={12} aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 transition-colors hover:text-cyan-300"
                        >
                          <span>View Credential</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-xs italic text-slate-500">
                          Credential on file
                        </span>
                      )}

                      {hasCourses && cert.courses && (
                        <button
                          type="button"
                          onClick={() => toggleCourses(cert.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 transition-colors hover:text-amber-200"
                        >
                          <span>
                            {isExpanded
                              ? "Hide specialization courses"
                              : `View ${cert.courses.length} completed modules`}
                          </span>
                          <ChevronDown
                            size={14}
                            aria-hidden="true"
                            className={`transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
