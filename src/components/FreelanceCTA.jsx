import { motion } from "framer-motion";

export default function FreelanceCTA() {
  const scrollToContact = (e) => {
    e.preventDefault();
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45 }}
      className="border-y border-white/8 py-5"
    >
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-white/50 text-sm text-center">
          Also available for freelance Flutter / web builds —{" "}
          <a
            id="freelance-cta-link"
            href="#contact"
            onClick={scrollToContact}
            className="text-[#00D9FF] hover:underline font-mono"
          >
            Contact me →
          </a>
        </p>
      </div>
    </motion.section>
  );
}
