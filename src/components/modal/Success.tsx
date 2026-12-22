import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";

interface SuccessProps {
  readonly open: boolean;
  readonly handleOpen: () => void;
}

export const Success = ({ handleOpen, open }: SuccessProps) => {
  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleOpen();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, handleOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-success-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleOpen}
          />
          <motion.div
            className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-[#13132b] p-6 text-slate-200 shadow-2xl"
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                  <CheckCircle2 size={22} aria-hidden="true" />
                </div>
                <h2
                  id="contact-success-title"
                  className="text-lg font-bold text-white"
                >
                  Message sent
                </h2>
              </div>
              <button
                type="button"
                onClick={handleOpen}
                aria-label="Close confirmation dialog"
                className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Thank you for reaching out. I have received your message and will
              get back to you as soon as possible.
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleOpen}
                className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#0c0c1d] transition-colors hover:bg-cyan-300"
              >
                Continue
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
