import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PROFILE, SOCIALS } from "../../data/profile";
import { getSocialIcon } from "../../lib/socialIcons";

export const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="hero relative z-10 flex min-h-[calc(100vh-8rem)] w-full flex-col justify-center px-2 py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:py-16"
      id="home"
    >
      <div className="relative w-full lg:w-[58%]">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative mb-6 inline-block">
            <p className="relative z-10 text-base text-slate-200 md:text-lg">
              <span className="font-bold text-[#0c0c1d]">Hi, My</span>
              <span className="ml-3">Name is</span>
            </p>
            <div
              aria-hidden="true"
              className="absolute -left-2.5 -top-4 -z-10 h-16 w-16 rounded-full bg-white"
            />
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-[#b392f0] sm:text-4xl md:text-5xl">
            {PROFILE.fullName}
          </h1>

          <p className="mt-4 max-w-[540px] text-lg font-medium leading-relaxed text-slate-200 md:text-xl md:leading-9">
            I am a{" "}
            <span className="font-semibold text-white">{PROFILE.headline}</span>{" "}
            based in {PROFILE.location}.
          </p>

          <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-slate-400 md:text-base">
            {PROFILE.positioning}
          </p>

          <div className="my-8 flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#0c0c1d] md:text-base"
            >
              <span>Download Resume</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>

            <Link
              to="/experience"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-6 py-3.5 text-sm font-semibold text-cyan-300 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/20 hover:text-cyan-200 md:text-base"
            >
              <span>Explore Experience</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="mt-8 flex w-full flex-col items-start lg:mt-0 lg:w-[38%] lg:items-end"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="w-[240px] sm:w-[270px] lg:w-[310px]">
          <img
            className="h-[280px] w-full rounded-tl-2xl rounded-tr-2xl border border-white/10 object-cover shadow-2xl sm:h-[315px] lg:h-[360px]"
            src={PROFILE.profileImage}
            alt={`Portrait of ${PROFILE.shortName}`}
            width={310}
            height={360}
            decoding="async"
          />

          <div className="mt-6 flex items-center gap-5">
            {SOCIALS.map((social) => {
              const IconComponent = getSocialIcon(social.platform);

              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-cyan-400"
                >
                  <IconComponent size={20} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
