import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { PROFILE } from "../../data/profile";

export const Footer = () => {
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  if (location.pathname === "/") {
    return null;
  }

  return (
    <motion.footer
      className="mt-20 border-t border-white/5 py-6 text-center text-sm text-slate-400"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      &copy; {currentYear} {PROFILE.shortName}
    </motion.footer>
  );
};
