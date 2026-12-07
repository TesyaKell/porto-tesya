import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-950 py-24 px-6"
    >
      <div className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-primary/18 blur-3xl" />
      <div className="pointer-events-none absolute -left-28 bottom-0 -z-10 h-72 w-72 rounded-full bg-yellow-400/18 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-10 -z-10 h-72 w-72 rounded-full bg-indigo-700/40 blur-3xl" />

      <div className="mx-auto max-w-6xl space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="space-y-3 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-500 bg-yellow-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-yellow-500">
            About Me
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-blue-300 md:text-4xl">
            A little bit about
            <span className="text-yellow-300"> who I am</span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-300 md:text-base">
            A Quality Assurance enthusiast passionate about ensuring software quality, reliability, and seamless user experiences. Experienced in manual testing, validating application functionality, identifying defects, and collaborating with development teams to deliver reliable, user-friendly software.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-yellow-300 via-amber-400 to-indigo-700 p-[1px] shadow-2xl shadow-yellow-500/30"
        >
          <div className="relative grid gap-10 bg-slate-950/95 p-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.5fr)] md:p-10">
            <div className="flex flex-col items-center justify-center gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, type: "spring" }}
                whileHover={{ y: -6 }}
                className="relative inline-block"
              >
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-yellow-300/60 via-amber-400/40 to-indigo-500/60 blur-2xl" />
                <div className="relative rounded-3xl bg-slate-900/80 p-3 ring-1 ring-white/10">
                  <img
                    src="/mukaku.jpeg"
                    alt="Profile"
                    className="w-56 h-56 md:w-64 md:h-64 rounded-2xl object-cover shadow-xl shadow-black/40"
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-slate-900/90 px-4 py-2 text-xs text-slate-100 shadow-lg shadow-black/40 backdrop-blur"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400/90 text-slate-900 font-semibold text-sm">
                    3.64
                  </span>
                  <span className="leading-tight">
                    Informatics
                    <br />
                    Graduate
                  </span>
                </motion.div>
              </motion.div>

              <div className="grid w-full grid-cols-2 gap-4 text-xs text-slate-200/90 md:text-sm">
                <div className="rounded-2xl border border-white/5 bg-slate-900/40 px-4 py-3">
                  <p className="text-[0.7rem] uppercase tracking-[0.18em] text-slate-50">
                    Focus Area
                  </p>
                  <p className="font-semibold text-white">Quality Assurance</p>
                  <p className="font-semibold text-white">Front-end Development</p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-slate-900/40 px-4 py-3">
                  <p className="text-[0.7rem] uppercase tracking-[0.18em] text-slate-400">
                    Currently Learning
                  </p>
                  <p className="font-semibold">Modern UI & Animations</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-6 text-slate-50">
              <div className="space-y-3">
                
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
                  Ensuring quality, one test at a time.
                </h3>
                <p className="text-sm leading-relaxed text-slate-200/90 md:text-base">
                  I am passionate about ensuring software quality, reliability, and
                  seamless user experiences. I focus on validating application
                  functionality through structured manual testing, including
                  functional testing, regression testing, and UI testing. I enjoy
                  analyzing requirements, designing test cases, identifying defects,
                  and documenting test results to ensure applications meet business
                  requirements and user expectations.
                </p>

                {/* <p className="text-sm leading-relaxed text-slate-200/80 md:text-base">
                  Beyond Quality Assurance, I have a background in software development
                  using Laravel, React, Bootstrap, and Tailwind CSS, which helps me
                  understand application architecture, business processes, and
                  development workflows. I am continuously exploring software testing
                  practices, automation testing, and quality improvement to help
                  deliver reliable, efficient, and user-friendly digital solutions.
                </p> */}

              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 rounded-2xl border border-white/5 bg-slate-900/50 p-4">
                  <p className="text-[0.7rem] uppercase tracking-[0.19em] text-yellow-300">
                    What I love working with
                  </p>
                  <ul className="space-y-1 text-sm text-slate-200/90">
                    <li>• Manual Software Testing & TC Design</li>
                    <li>• Functional, Regression & UI Testing</li>
                    <li>• Bug Identification & Defect Reporting</li>
                    <li>• Requirements Validation & Workflow Analysis</li>
                  </ul>
                </div>

                <div className="space-y-2 rounded-2xl border border-white/5 bg-slate-900/50 p-4">
                  <p className="text-[0.7rem] uppercase tracking-[0.19em] text-yellow-300">
                    Currently focusing on
                  </p>
                  <ul className="space-y-1 text-sm text-slate-200/90">
                    <li>• Software Quality & Test Optimization</li>
                    <li>• Defect Tracking & Regression Validation</li>
                    <li>• Continuous Quality Improvement</li>
                  </ul>
                </div>
              </div>

              {/* <div className="flex flex-wrap items-center gap-3 md:gap-4">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs md:text-sm font-medium text-slate-50 backdrop-blur">
                  Laravel
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs md:text-sm font-medium text-slate-50 backdrop-blur">
                  React & JSX
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs md:text-sm font-medium text-slate-50 backdrop-blur">
                  Tailwind CSS
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs md:text-sm font-medium text-slate-50 backdrop-blur">
                  Bootstrap CSS
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs md:text-sm font-medium text-slate-50 backdrop-blur">
                  Figma
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs md:text-sm font-medium text-slate-50 backdrop-blur">
                  Framer Motion
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs md:text-sm font-medium text-slate-50 backdrop-blur">
                  UI/UX Thinking
                </span>
              </div> */}

              {/* <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-full bg-yellow-300 px-6 py-2.5 text-xs md:text-sm font-semibold text-slate-900 shadow-lg shadow-yellow-500/40 transition hover:-translate-y-0.5 hover:bg-yellow-200"
                >
                  View my projects
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-blue-500/50 px-6 py-2.5 text-xs md:text-sm font-semibold text-slate-50 shadow-sm transition hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Let&apos;s collaborate
                </a>
              </div> */}
            </div>

            <div className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-yellow-400/25 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-indigo-900/40 blur-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
