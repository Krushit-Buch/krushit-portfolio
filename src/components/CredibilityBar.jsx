import { motion } from "framer-motion";

const markers = [
  { label: "2.5+ Years", sub: "Flutter Development" },
  { label: "Full Lifecycle", sub: "Requirements → Production" },
  { label: "MTech", sub: "BITS Pilani, WILP" },
  { label: "Architecture", sub: "Clean · Riverpod · Supabase · Firebase" },
];

export default function CredibilityBar() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="border-y border-white/8 bg-[#111113]/60 py-6"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-white/8">
          {markers.map((m, i) => (
            <div
              key={i}
              className="flex flex-col gap-0.5 md:px-8 first:pl-0 last:pr-0"
            >
              <span className="font-mono text-[#00D9FF] text-base font-bold">
                {m.label}
              </span>
              <span className="text-white/50 text-xs leading-snug">{m.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
