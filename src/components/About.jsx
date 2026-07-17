import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-[#00D9FF] text-xs tracking-widest uppercase">
              01 / About
            </span>
            <span className="flex-1 h-px bg-white/8" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          {/* Left — heading */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-snug">
              Building{" "}
              <span className="text-[#00D9FF]">production-grade</span> Flutter
              apps across domains.
            </h2>
          </motion.div>

          {/* Right — paragraphs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.2 }}
            className="md:col-span-3 flex flex-col gap-5 text-white/60 text-base leading-relaxed"
          >
            <p>
              I'm a Flutter Developer with over 2.5 years of hands-on experience
              building cross-platform mobile applications across insurance,
              finance, point-of-sale, and SME ERP domains. At Parthvitech
              Innovatives, I owned the full project lifecycle — from gathering
              client requirements and architecting solutions through to
              deployment and post-launch support.
            </p>
            <p>
              Over time, I took on team leadership responsibilities: leading
              sprint planning, mentoring junior developers, conducting code
              reviews, and serving as the primary client liaison across
              concurrent projects. I bring both a hands-on engineering mindset
              and the communication skills to work directly with stakeholders.
            </p>
            <p>
              I'm currently job-searching for Flutter Developer roles and
              pursuing an MTech in Software Engineering (Software Product
              Management) at BITS Pilani in parallel — keeping my edge sharp on
              both the technical and product sides of software delivery.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
