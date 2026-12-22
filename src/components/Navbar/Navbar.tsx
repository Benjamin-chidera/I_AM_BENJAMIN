import { useEffect, useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { NAV_ITEMS, PROFILE, SOCIALS } from "../../data/profile";
import { getSocialIcon } from "../../lib/socialIcons";

const MENU_VARIANT = {
  initial: { scaleY: 0 },
  animate: {
    scaleY: 1,
    transition: { duration: 0.35, ease: [0.12, 0, 0.39, 0] },
  },
  exit: {
    scaleY: 0,
    transition: { duration: 0.25, ease: [0.12, 0, 0.39, 1] },
  },
};

const CONTAINER_VARIANT = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { delayChildren: 0.1, staggerChildren: 0.04 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.12 },
  },
};

const LINK_VARIANT = {
  initial: { y: 24, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    y: 12,
    opacity: 0,
    transition: { duration: 0.12 },
  },
};

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Always close the mobile navigation drawer when the route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full rounded-b-2xl py-4 transition-colors duration-200 ${
          open
            ? "border-b border-transparent bg-transparent shadow-none"
            : "border-b border-white/5 bg-[#0c0c1d]/95 shadow-xl backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex w-11/12 max-w-6xl items-center justify-between md:w-10/12">
          <Link
            to="/"
            onClick={handleClose}
            aria-label={`${PROFILE.shortName} — Home`}
            className={`block h-11 w-11 shrink-0 rounded-lg transition-transform hover:scale-105 md:h-12 md:w-12 ${
              open ? "pointer-events-none opacity-0 lg:pointer-events-auto lg:opacity-100" : "opacity-100"
            }`}
          >
            <img
              src={PROFILE.logoImage}
              alt={PROFILE.shortName}
              width={48}
              height={48}
              className="h-full w-full object-contain"
            />
          </Link>

          {/* Desktop inline navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "text-cyan-400 underline decoration-cyan-400/70 decoration-2 underline-offset-8"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item.shortLabel}
                </Link>
              );
            })}
          </nav>

          {/* Mobile / Tablet drawer toggle */}
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation-drawer"
            className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors lg:hidden ${
              open ? "hover:bg-black/10" : "hover:bg-white/10"
            }`}
            onClick={() => setOpen((previous) => !previous)}
          >
            {open ? (
              <IoCloseSharp color="#0c0c1d" size={34} aria-hidden="true" />
            ) : (
              <IoMdMenu size={32} color="#ffffff" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-40 h-screen w-full origin-top overflow-hidden bg-[#f2f2f2] lg:hidden"
            variants={MENU_VARIANT}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <motion.div
              className="flex h-full flex-col items-center justify-center gap-6 px-6 pb-20 font-semibold"
              variants={CONTAINER_VARIANT}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <motion.div key={item.path} variants={LINK_VARIANT}>
                    <Link
                      to={item.path}
                      aria-current={isActive ? "page" : undefined}
                      onClick={handleClose}
                      className={`block py-1 text-center text-2xl transition-colors ${
                        isActive
                          ? "text-violet-700 underline decoration-2 underline-offset-8"
                          : "text-[#0c0c1d] hover:text-violet-700"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                className="absolute bottom-10 flex items-center gap-8"
                variants={LINK_VARIANT}
              >
                {SOCIALS.map((social) => {
                  const IconComponent = getSocialIcon(social.platform);

                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full text-[#0c0c1d] transition-transform hover:scale-110 hover:bg-black/10"
                    >
                      <IconComponent size={22} aria-hidden="true" />
                    </a>
                  );
                })}
              </motion.div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};
