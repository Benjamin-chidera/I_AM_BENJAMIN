import { type FormEvent, useRef, useState } from "react";
import { motion } from "framer-motion";
import { IoMail } from "react-icons/io5";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Success } from "../../components/modal/Success";
import { Loader } from "../../components/modal/Loader";
import { PROFILE, SOCIALS } from "../../data/profile";

interface ContactApiResponse {
  readonly ok?: boolean;
  readonly error?: string;
}

export const Contact = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const form = useRef<HTMLFormElement | null>(null);

  const githubUrl = SOCIALS.find((item) => item.platform === "github")?.url;
  const linkedinUrl = SOCIALS.find((item) => item.platform === "linkedin")?.url;

  const handleOpen = () => setOpen((previous) => !previous);

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    if (!form.current) {
      return;
    }

    const formData = new FormData(form.current);
    const name = String(formData.get("user_name") ?? "").trim();
    const email = String(formData.get("user_email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const website = String(formData.get("website") ?? "").trim();

    if (name.length < 2) {
      setErrorMessage("Please enter your name (at least 2 characters).");
      return;
    }
    if (message.length < 10) {
      setErrorMessage("Please enter a message of at least 10 characters.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      const data = (await response
        .json()
        .catch(() => ({}))) as ContactApiResponse;

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ||
            `Could not send your message right now. Please try again or email ${PROFILE.email} directly.`
        );
        return;
      }

      setOpen(true);
      form.current.reset();
    } catch {
      setErrorMessage(
        `Could not reach the mail service right now. Please try again or email ${PROFILE.email} directly.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-5xl px-2 pt-10">
      <motion.div
        className="flex items-center justify-center gap-3"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div
          className="h-0.5 w-10 bg-slate-400/50 md:w-20"
          aria-hidden="true"
        />
        <h1 className="text-2xl font-bold tracking-tight text-white md:text-4xl">
          Contact
        </h1>
        <div
          className="h-0.5 w-10 bg-slate-400/50 md:w-20"
          aria-hidden="true"
        />
      </motion.div>

      <div className="mt-10 w-full justify-between gap-10 md:flex">
        <div className="mb-8 md:mb-0 md:w-[35%]">
          <h2 className="text-3xl font-bold tracking-tight text-white md:max-w-md md:text-5xl md:leading-tight">
            Let&rsquo;s work together
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Open to Software &amp; AI Engineering roles, open-source
            collaborations, and production agentic AI builds.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <h3 className="flex items-center gap-2 text-base font-semibold text-white">
                <IoMail className="text-cyan-400" aria-hidden="true" />
                <span>Email</span>
              </h3>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 inline-block text-sm text-cyan-400 transition-colors hover:text-cyan-300 hover:underline md:text-base"
              >
                {PROFILE.email}
              </a>
            </div>

            {linkedinUrl && (
              <div>
                <h3 className="flex items-center gap-2 text-base font-semibold text-white">
                  <FaLinkedin className="text-cyan-400" aria-hidden="true" />
                  <span>LinkedIn</span>
                </h3>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-cyan-400 transition-colors hover:text-cyan-300 hover:underline md:text-base"
                >
                  linkedin.com/in/benjamin-chidera
                </a>
              </div>
            )}

            {githubUrl && (
              <div>
                <h3 className="flex items-center gap-2 text-base font-semibold text-white">
                  <FaGithub className="text-cyan-400" aria-hidden="true" />
                  <span>GitHub</span>
                </h3>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-cyan-400 transition-colors hover:text-cyan-300 hover:underline md:text-base"
                >
                  github.com/Benjamin-chidera
                </a>
              </div>
            )}
          </div>
        </div>

        <motion.div
          className="md:w-[65%]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
        >
          <form
            className="flex w-full flex-col gap-5"
            ref={form}
            onSubmit={sendEmail}
          >
            {/* Hidden honeypot field to filter automated spam bots */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Name
              </label>
              <input
                type="text"
                name="user_name"
                id="contact-name"
                autoComplete="name"
                minLength={2}
                maxLength={100}
                placeholder="Your name"
                className="w-full rounded-xl border border-white/15 bg-[#13132b] px-4 py-3 text-white placeholder-slate-400 transition-colors focus:border-cyan-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Email
              </label>
              <input
                type="email"
                name="user_email"
                id="contact-email"
                autoComplete="email"
                maxLength={254}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/15 bg-[#13132b] px-4 py-3 text-white placeholder-slate-400 transition-colors focus:border-cyan-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                name="message"
                id="contact-message"
                rows={8}
                minLength={10}
                maxLength={3000}
                className="w-full resize-none rounded-xl border border-white/15 bg-[#13132b] px-4 py-3 text-white placeholder-slate-400 transition-colors focus:border-cyan-400 focus:outline-none"
                placeholder="Tell me about what you're working on or how we can collaborate..."
                required
              />
            </div>

            {errorMessage && (
              <p
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              >
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center rounded-xl bg-amber-400 py-4 text-lg font-semibold text-[#0c0c1d] transition-colors hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? <Loader /> : "Send Message"}
            </button>
          </form>
        </motion.div>

        <Success open={open} handleOpen={handleOpen} />
      </div>
    </section>
  );
};

export default Contact;
