import { motion } from "framer-motion";

const GITHUB = "https://github.com/Krushit-Buch";
const LINKEDIN = "https://linkedin.com/in/krushitvbuch";

const RESUME_LINK = "/Resume/KrushitBuch Resume.pdf";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function Hero() {
  const scrollToContact = (e) => {
    e.preventDefault();
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,217,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Accent glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-[#00D9FF]/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Left — Text */}
        <div className="flex flex-col gap-6">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="font-mono text-[#00D9FF] text-sm tracking-widest uppercase"
          >
            Hi, I'm
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="text-5xl sm:text-6xl font-bold text-white leading-tight"
          >
            Krushit V Buch
          </motion.h1>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="flex items-center gap-3"
          >
            <span className="font-mono text-[#00D9FF] text-xl font-semibold">
              Flutter Developer
            </span>
            <span className="w-8 h-0.5 bg-[#00D9FF]/40" />
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="text-white/60 text-lg leading-relaxed max-w-md"
          >
            2.5+ years shipping production Flutter apps across insurance, POS,
            and SME ERP domains.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="flex flex-wrap gap-4 pt-2"
          >
            <a
              id="resume-download"
              href={RESUME_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00D9FF] text-[#0A0A0B] font-semibold text-sm rounded hover:bg-[#00D9FF]/90 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                />
              </svg>
              Download Resume
            </a>
            <a
              id="hero-contact"
              href="#contact"
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 text-white/80 font-semibold text-sm rounded hover:border-[#00D9FF]/50 hover:text-[#00D9FF] transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              Get in Touch
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="flex items-center gap-5 pt-2"
          >
            <a
              id="hero-github"
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-white/40 hover:text-[#00D9FF] transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.031 1.531 1.031.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0022 12.021C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            <a
              id="hero-linkedin"
              href={`https://${LINKEDIN}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-white/40 hover:text-[#00D9FF] transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* Right — Decorative code block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="hidden md:flex justify-end"
        >
          <div className="relative font-mono text-sm leading-relaxed bg-[#111113] border border-white/8 rounded-xl p-6 max-w-sm w-full shadow-xl">
            <div className="flex gap-1.5 mb-4">
              <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="text-white/30 space-y-1.5">
              <p>
                <span className="text-[#00D9FF]">class</span>{" "}
                <span className="text-white/70">KrushitBuch</span> {"{"}
              </p>
              <p className="pl-4">
                <span className="text-[#00D9FF]">final</span>{" "}
                <span className="text-white/50">role</span> ={" "}
                <span className="text-green-400">'Flutter Developer'</span>;
              </p>
              <p className="pl-4">
                <span className="text-[#00D9FF]">final</span>{" "}
                <span className="text-white/50">exp</span> ={" "}
                <span className="text-green-400">'2.5+ years'</span>;
              </p>
              <p className="pl-4">
                <span className="text-[#00D9FF]">final</span>{" "}
                <span className="text-white/50">stack</span> = [
              </p>
              <p className="pl-8">
                <span className="text-green-400">'Flutter'</span>,
              </p>
              <p className="pl-8">
                <span className="text-green-400">'Dart'</span>,
              </p>
              <p className="pl-8">
                <span className="text-green-400">'Firebase'</span>,
              </p>
              <p className="pl-8">
                <span className="text-green-400">'Supabase'</span>,
              </p>
              <p className="pl-4">];</p>
              <p className="pl-4">
                <span className="text-[#00D9FF]">bool</span>{" "}
                <span className="text-white/50">openToWork</span> ={" "}
                <span className="text-[#00D9FF]">true</span>;
              </p>
              <p>{"}"}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
