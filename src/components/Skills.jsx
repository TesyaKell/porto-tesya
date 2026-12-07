
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Software Testing",
    subtitle: "Ensuring application quality and reliability",
    icon: "🧪",
    accent: "from-yellow-400/20 to-orange-500/5",
    items: [
      { name: "Manual Software Testing", level: "Advanced" },
      { name: "Functional Testing", level: "Advanced" },
      { name: "Regression Testing", level: "Advanced" },
      { name: "UI Testing", level: "Advanced" },
      { name: "Test Case Design & Execution", level: "Intermediate" },
    ],
  },
  {
    title: "QA Tools & Documentation",
    subtitle: "Defect tracking, validation, and reporting",
    icon: "🔍",
    accent: "from-blue-400/20 to-cyan-500/5",
    items: [
      { name: "Redmine (Defect Tracking)", level: "Intermediate" },
      { name: "Bug Identification & Reporting", level: "Advanced" },
      { name: "Test Evidence Documentation", level: "Advanced" },
      { name: "Defect Retesting", level: "Advanced" },
      { name: "Requirements Validation", level: "Intermediate" },
    ],
  },
  {
    title: "Software Development",
    subtitle: "Understanding application structure and workflows",
    icon: "💻",
    accent: "from-purple-400/20 to-indigo-500/5",
    items: [
      { name: "HTML & CSS", level: "Advanced" },
      { name: "JavaScript (ES6+)", level: "Advanced" },
      { name: "React", level: "Intermediate" },
      { name: "Laravel", level: "Advanced" },
      { name: "Tailwind CSS & Bootstrap", level: "Advanced" },
      { name: "Git & Version Control", level: "Intermediate" },
    ],
  },
  {
    title: "Analysis & Collaboration",
    subtitle: "Bridging business needs and technical solutions",
    icon: "📊",
    accent: "from-emerald-400/20 to-teal-500/5",
    items: [
      { name: "Requirement Analysis", level: "Intermediate" },
      { name: "Business Process Analysis", level: "Intermediate" },
      { name: "Workflow & Flowchart", level: "Intermediate" },
      { name: "System Documentation", level: "Intermediate" },
      { name: "Cross-functional Collaboration", level: "Intermediate" },
    ],
  },
];

const levelConfig = {
  Beginner: {
    width: "w-1/3",
    barColor: "bg-amber-400",
    badge: "bg-amber-400/10 text-amber-300 border-amber-400/20",
  },
  Intermediate: {
    width: "w-2/3",
    barColor: "bg-blue-400",
    badge: "bg-blue-400/10 text-blue-300 border-blue-400/20",
  },
  Advanced: {
    width: "w-full",
    barColor: "bg-emerald-400",
    badge: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-slate-950 px-6 py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-80 w-80 rounded-full bg-yellow-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-yellow-400" />
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-yellow-400">
              My Expertise
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
                Skills & <span className="text-yellow-400">Expertise.</span>
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
                Focused on software quality assurance through systematic
                testing, defect identification, and application validation,
                supported by software development and business analysis skills.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-emerald-300">
                Continuously Learning
              </span>
            </div>
          </div>
        </motion.div>

        {/* QA Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 overflow-hidden rounded-3xl border border-yellow-400/20 bg-gradient-to-r from-yellow-400/10 via-slate-900 to-slate-900 p-5 md:p-7"
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-yellow-400/20 bg-yellow-400/10 text-2xl">
                🎯
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
                  Primary Focus
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  Quality Assurance & Software Testing
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
                  Validating functionality, identifying defects, and ensuring
                  reliable software experiences through structured testing.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Manual QA", "Functional Testing", "Regression Testing"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1.5 text-[11px] font-medium text-yellow-300"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400/30 hover:shadow-yellow-400/5"
            >
              {/* Card gradient */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${category.accent} opacity-50 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-2xl shadow-inner">
                  {category.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-bold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {category.subtitle}
                  </p>
                </div>

                <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-semibold tabular-nums text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="relative my-5 h-px bg-white/10" />

              <ul className="relative flex-1 space-y-4">
                {category.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="group/item"
                  >
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-slate-200 transition-colors group-hover/item:text-white md:text-sm">
                        {skill.name}
                      </span>

                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-semibold ${levelConfig[skill.level].badge}`}
                      >
                        {skill.level}
                      </span>
                    </div>

                    <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{
                          width:
                            skill.level === "Advanced"
                              ? "100%"
                              : skill.level === "Intermediate"
                              ? "66.67%"
                              : "33.33%",
                        }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: 0.2 + index * 0.08,
                        }}
                        className={`h-full rounded-full ${levelConfig[skill.level].barColor}`}
                      />
                    </div>
                  </li>
                ))}
              </ul>

              <div className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-[10px] uppercase tracking-[0.16em] text-slate-500">
                  {category.items.length} Skills
                </span>
                <span className="text-xs text-slate-500 transition-colors group-hover:text-yellow-400">
                  {index === 0 ? "Primary Expertise" : "Supporting Skills"} →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 text-center"
        >
          <p className="text-xs leading-relaxed text-slate-500">
            Combining quality-focused thinking with technical knowledge
            to build and deliver reliable software solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
