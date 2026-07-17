import { motion } from "framer-motion";
import experience from "../data/experience";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-[#00D9FF] text-xs tracking-widest uppercase">
              03 / Experience
            </span>
            <span className="flex-1 h-px bg-white/8" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
            Work history
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-0 top-2 bottom-0 w-px bg-white/8 hidden md:block" />

          <div className="flex flex-col gap-10">
            {experience.map((job, i) => (
              <motion.div
                key={job.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08 }}
                className="relative md:pl-10"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-[#00D9FF] -translate-x-0.5 hidden md:block shadow-[0_0_6px_#00D9FF]" />

                {job.expanded ? (
                  /* Full expanded card */
                  <div className="bg-[#111113] border border-white/6 rounded-xl p-6 hover:border-[#00D9FF]/15 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
                      <div>
                        <h3 className="text-white font-semibold text-lg leading-tight">
                          {job.title}
                        </h3>
                        <p className="text-[#00D9FF] text-sm font-mono mt-0.5">
                          {job.company}
                        </p>
                      </div>
                      <span className="font-mono text-white/40 text-xs shrink-0 pt-0.5">
                        {job.period}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {job.bullets.map((b, bi) => (
                        <li key={bi} className="flex gap-3 text-sm text-white/60 leading-relaxed">
                          <span className="text-[#00D9FF]/60 mt-1 shrink-0">›</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  /* Compact single-line for internships */
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-4 border-b border-white/6">
                    <div className="flex items-center gap-3 flex-1">
                      <span className="font-mono text-[#00D9FF]/50 text-xs">›</span>
                      <span className="text-white/70 text-sm font-medium">{job.title}</span>
                      <span className="text-white/30 text-xs hidden sm:block">·</span>
                      <span className="text-white/40 text-xs">{job.company}</span>
                    </div>
                    <span className="font-mono text-white/30 text-xs">{job.period}</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
