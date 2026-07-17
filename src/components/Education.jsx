import { motion } from "framer-motion";

const education = [
  {
    id: 1,
    degree: "MTech, Software Engineering",
    specialization: "Software Product Management",
    institution: "BITS Pilani, WILP",
    period: "2025 – Present",
    note: "Work Integrated Learning Programme",
  },
  {
    id: 2,
    degree: "BTech, Computer Science & Engineering",
    specialization: null,
    institution: "Navrachna University, Vadodara",
    period: "2019 – 2023",
    note: "CGPA 8.05 / 10",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-[#00D9FF] text-xs tracking-widest uppercase">
              05 / Education
            </span>
            <span className="flex-1 h-px bg-white/8" />
          </div>
        </motion.div>

        <div className="flex flex-col gap-5">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 py-6 border-b border-white/6 last:border-0"
            >
              <div className="flex gap-4 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00D9FF] mt-2 shrink-0" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-white font-semibold text-base leading-tight">
                    {edu.degree}
                  </h3>
                  {edu.specialization && (
                    <p className="font-mono text-[#00D9FF]/70 text-xs">
                      {edu.specialization}
                    </p>
                  )}
                  <p className="text-white/50 text-sm">{edu.institution}</p>
                  {edu.note && (
                    <p className="text-white/30 text-xs font-mono">{edu.note}</p>
                  )}
                </div>
              </div>
              <span className="font-mono text-white/40 text-xs shrink-0 ml-5 sm:ml-0 sm:pt-0.5">
                {edu.period}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
