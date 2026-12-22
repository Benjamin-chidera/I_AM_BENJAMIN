import { Cpu, GraduationCap, Layers, Users } from "lucide-react";
import { ABOUT_DATA } from "../../data/about";
import { PROFILE } from "../../data/profile";

const About = () => {
  return (
    <section className="mx-auto max-w-5xl px-2 pt-8 lg:flex lg:justify-center lg:gap-12">
      {/* Profile Image */}
      <aside className="mb-8 self-start lg:sticky lg:top-28 lg:mb-0 lg:h-[320px] lg:w-[260px] lg:shrink-0">
        <img
          className="h-56 w-48 rounded-tl-xl rounded-tr-xl border border-white/10 object-cover shadow-xl lg:h-full lg:w-full"
          src={PROFILE.profileImage}
          alt={PROFILE.shortName}
          width={260}
          height={320}
          decoding="async"
        />
      </aside>

      {/* About Content */}
      <article className="max-w-[68ch] flex-1 space-y-8 text-base leading-relaxed text-slate-300 md:text-lg md:leading-8">
        <header className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-white underline decoration-cyan-400/60 decoration-2 underline-offset-8 md:text-4xl">
            {ABOUT_DATA.heading}
          </h1>
          <p>{ABOUT_DATA.intro}</p>
        </header>

        {/* Engineering Focus */}
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-cyan-400 md:text-xl">
            <Cpu size={20} aria-hidden="true" />
            <span>AI Products &amp; Production Systems</span>
          </h2>
          <p>{ABOUT_DATA.whatIBuild}</p>
        </section>

        {/* Education */}
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#13132b] p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-cyan-400">
            <GraduationCap size={20} aria-hidden="true" />
            <span>Education &amp; Background</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">
            {ABOUT_DATA.background}
          </p>
          <ul className="space-y-3 border-t border-white/10 pt-4 text-sm md:text-base">
            {ABOUT_DATA.education.map((entry) => (
              <li
                key={entry.degree}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
              >
                <div>
                  <strong className="font-semibold text-white">
                    {entry.degree}
                  </strong>
                  <span className="text-slate-400">
                    {" "}
                    — {entry.institution}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-xs text-slate-400">
                  {entry.period}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Core Competencies */}
        <section className="rounded-2xl border border-white/10 bg-[#13132b] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-cyan-400">
            <Layers size={20} aria-hidden="true" />
            <span>Core Competencies</span>
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-slate-300 md:text-base">
            {ABOUT_DATA.competencies.map((item) => (
              <li key={item.category}>
                <strong className="font-semibold text-white">
                  {item.category}:{" "}
                </strong>
                <span>{item.items}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Collaborations & Community */}
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-cyan-400 md:text-xl">
            <Users size={20} aria-hidden="true" />
            <span>Collaborations &amp; Community</span>
          </h2>
          <p>{ABOUT_DATA.collaborations}</p>
          <p>{ABOUT_DATA.communityAndLife}</p>
        </section>

        <p className="border-t border-white/10 pt-6 text-slate-200">
          {ABOUT_DATA.closingNote}{" "}
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-semibold text-cyan-400 underline decoration-cyan-400/40 underline-offset-4 transition-colors hover:text-cyan-300"
          >
            {PROFILE.email}
          </a>
          .
        </p>
      </article>
    </section>
  );
};

export default About;
