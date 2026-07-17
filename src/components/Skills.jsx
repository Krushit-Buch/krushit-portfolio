import { motion } from "framer-motion";
import skills from "../data/skills";

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#111113]/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-[#00D9FF] text-xs tracking-widest uppercase">
              02 / Skills
            </span>
            <span className="flex-1 h-px bg-white/8" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10">
            Technical toolkit
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((group) => (
            <motion.div
              key={group.category}
              variants={itemVariants}
              className="bg-[#111113] border border-white/6 rounded-xl p-5 hover:border-[#00D9FF]/20 transition-colors"
            >
              <h3 className="font-mono text-[#00D9FF] text-xs tracking-widest uppercase mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-2.5 py-1 rounded bg-white/5 text-white/70 border border-white/8 hover:border-[#00D9FF]/30 hover:text-white transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
