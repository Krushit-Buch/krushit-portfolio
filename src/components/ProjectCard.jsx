import { motion } from "framer-motion";

export default function ProjectCard({ project }) {
  const { title, description, tags, link, linkLabel } = project;
  const professional = linkLabel === "Professional Project";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="group relative bg-[#111113] border border-white/6 rounded-xl p-6 flex flex-col gap-4 hover:border-[#00D9FF]/30 transition-all hover:shadow-[0_0_20px_rgba(0,217,255,0.06)]"
    >

      <div className="flex flex-col gap-2">
        <h3 className="text-white font-semibold text-lg leading-tight group-hover:text-[#00D9FF] transition-colors">
          {title}
        </h3>
        <p className="text-white/55 text-sm leading-relaxed">{description}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/4 border border-white/8 text-white/50"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Link — two styles: GitHub link vs. proprietary label */}
      {professional ? (
        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-white/25 mt-1 w-fit select-none">
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          Proprietary · Built at Parthvitech
        </div>
      ) : (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00D9FF]/70 hover:text-[#00D9FF] transition-colors mt-1 w-fit"
        >
          {linkLabel}
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </a>
      )}
    </motion.article>
  );
}
