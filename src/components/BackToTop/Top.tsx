import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

const SCROLL_SHOW_THRESHOLD = 160;

export const Top = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > SCROLL_SHOW_THRESHOLD;
      setShowButton((previous) =>
        previous === shouldShow ? previous : shouldShow
      );
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      type="button"
      aria-label="Scroll back to top"
      className={`fixed bottom-8 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0c0c1d] shadow-lg transition-colors hover:bg-cyan-300 ${
        showButton ? "pointer-events-auto" : "pointer-events-none"
      }`}
      onClick={scrollToTop}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: showButton ? 1 : 0, scale: showButton ? 1 : 0.9 }}
      transition={{ duration: 0.2 }}
      tabIndex={showButton ? 0 : -1}
    >
      <FaArrowUp size={16} aria-hidden="true" />
    </motion.button>
  );
};
