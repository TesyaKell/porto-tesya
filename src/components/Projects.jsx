
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers3,
  Code2,
  Image as ImageIcon,
} from "lucide-react";

const projects = [
  {
    title: "SIMBA Web App",
    category: "Web App",
    description:
      "A web-based inventory and loan management system designed to record inter-department equipment borrowing, featuring scheduling and return reminders to ensure organized tracking and proper item placement.",
    stack: ["React", "Laravel", "Tailwind", "REST API"],
    badges: ["System Analyst", "Fullstack", "UI/UX Designer"],
    images: [
      "/projects/SIMBA1.png",
      "/projects/SIMBA2.png",
      "/projects/SIMBA3.png",
    ],
  },
  {
    title: "Rekomendasi IT",
    category: "Web App",
    description:
      "A web-based desktop application developed to streamline equipment purchase and repair requests",
    stack: ["Laravel", "Bootstrap", "REST API"],
    badges: ["System Analyst", "Frontend Developer", "UI/UX Designer"],
    images: [
      "/projects/rekom1.png",
      "/projects/rekom3.png",
    ],
  },
  {
    title: "ReUseMart E-Commerce",
    category: "Mobile & Web App",
    description:
      "A mobile and web-based e-commerce platform for buying and selling pre-owned items in good condition, featuring delivery services to simplify transactions between sellers and buyers.",
    stack: ["Laravel", "Bootstrap", "Flutter", "REST API"],
    badges: ["System Analyst", "Fullstack", "UI/UX Designer"],
    images: [
      "/projects/reusemart1.png",
      "/projects/reusemart2.png",
      "/projects/reusemart3.png",
      "/projects/reusemart4.png",
      "/projects/reusemart5.png",
      "/projects/reusemart6.png",
      "/projects/reusemart7.png",
    ],
    links: [
      "https://reusemart-atma.vercel.app/"
    ],
  },

  {
    title: "Desain UI/UX MentalKu App",
    category: "UI/UX Design",
    description:
      "A UI/UX design project for a mental health self-care application, created in Figma to help users manage and improve their mental well-being independently.",
    stack: ["Figma"],
    badges: ["UI/UX Designer"],
    images: [
      "/projects/mentalku1.png",
      "/projects/mentalku2.png",
      "/projects/mentalku3.png",
    ],
    links: [
      "https://www.figma.com/proto/9LM3YULLVpEOyVFV2kLQOQ/Mental-Health-App--Community-?node-id=632-1358&starting-point-node-id=1%3A2&t=1ea0MJaxN7gb2J6v-1"
    ],
  },

  {
    title: "Automation Testing – Magento E-Commerce Checkout Flow",
    category: "Automation Testing",
    description:
      "Automation testing project focused on end-to-end (E2E) functional testing of an e-commerce website using Selenium WebDriver and Java to validate critical checkout business workflows.",
    stack: ["Java", "Selenium WebDriver", "ChromeDriver", "WebDriverWait", "XPath & CSS Selectors", "Test Automation"],
    badges: ["Automation Tester"],
    images: [
      "/projects/carbon3.png",
      "/projects/carbon1.png",
    ],
  },
  
  {
    title: "E-Commerce Website Automation Testing Using Selenium",
    category: "Automation Testing",
    description:
      "This project is a Quality Assurance (QA) automation testing project focused on functional testing of an e-commerce web application using Selenium WebDriver and Java to validate login, product listing, and shopping cart functionalities.",
    stack: ["Java", "Selenium WebDriver", "ChromeDriver", "XPath Locator", "Test Automation"],
    badges: ["Automation Tester"],
    images: [
      "/projects/sel1.png",
      "/projects/sel2.png",
      "/projects/sel3.png",
    ],
  },

  {
    title: "Math Psychotest",
    category: "Web App",
    description:
      "A web-based psychotest application that helps users assess their mathematical abilities through interactive tests.",
    stack: ["React", "Bootstrap CSS"],
    badges: ["Frontend"],
    images: [
      "/projects/math1.png",
      "/projects/math2.png",
      "/projects/math3.png",
      "/projects/math4.png",
    ],
    links: [
      "https://perhitungan-logika.vercel.app/"
    ],
  },

  {
    title: "Atma Salon [Salon Booking App]",
    category: "Mobile App",
    description:
      "Mobile & web-based reservation platform that makes it easier for customers to book salon services.",
    stack: ["Flutter", "REST API"],
    badges: ["Fullstack", "UI/UX Designer"],
    images: [
      "/projects/salon1.png",
      "/projects/salon2.png",
      "/projects/salon3.png",
    ],
  },

  {
    title: "Apotek Atma",
    category: "Web App",
    description:
      "A web-based reservation platform that allows customers to purchase medicines online and book pharmacy services more conveniently.",
    stack: ["Laravel", "Bootstrap CSS"],
    badges: ["Fullstack", "UI/UX Designer"],
    images: [
      "/projects/apotek1.png",
      "/projects/apotek5.png",
      "/projects/apotek3.png",
      "/projects/apotek6.png",
    ],
    links: [
      "https://apotek-atma.vercel.app/login"
    ],
  },
];

const categories = ["All", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [activeImageIndex, setActiveImageIndex] = useState(
    Object.fromEntries(projects.map((p) => [p.title, 0]))
  );

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const changeImage = (title, direction) => {
    const project = projects.find((p) => p.title === title);

    setActiveImageIndex((prev) => ({
      ...prev,
      [title]:
        ((prev[title] ?? 0) + direction + project.images.length) %
        project.images.length,
    }));
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080d19] py-24 text-white"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-yellow-400/10 blur-[130px]" />
      <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
            <Layers3 size={14} />
            My Portfolio
          </div>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Featured{" "}
            <span className="text-yellow-400">Projects.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
            A collection of projects showcasing my experience in
            developing web and mobile applications, designing
            intuitive interfaces, and implementing software solutions.
          </p>

          <div className="mx-auto mt-8 flex items-center justify-center gap-8">
            <div>
              <p className="text-2xl font-bold text-yellow-400">
                {projects.length}+
              </p>
              <p className="mt-1 text-xs text-slate-500">Projects</p>
            </div>
            <div className="h-9 w-px bg-slate-700" />
            <div>
              <p className="text-2xl font-bold text-yellow-400">
                {new Set(projects.flatMap(p => p.stack)).size}+
              </p>
              <p className="mt-1 text-xs text-slate-500">Technologies</p>
            </div>
            <div className="h-9 w-px bg-slate-700" />
            <div>
              <p className="text-2xl font-bold text-yellow-400">
                {categories.length - 1}
              </p>
              <p className="mt-1 text-xs text-slate-500">Categories</p>
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2.5 text-xs font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "border-yellow-400 bg-yellow-400 text-slate-950 shadow-lg shadow-yellow-400/20"
                  : "border-slate-700/80 bg-slate-900/70 text-slate-400 hover:border-yellow-400/50 hover:text-yellow-400"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid gap-7 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const currentIndex =
                activeImageIndex[project.title] ?? 0;

              return (
                <motion.article
                  layout
                  key={project.title}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.04,
                  }}
                  className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111a2b]/80 shadow-xl shadow-black/20 transition-all duration-500 hover:-translate-y-1 hover:border-yellow-400/30 hover:shadow-yellow-400/5"
                >
                  {/* Image Showcase */}
                  <div className="relative overflow-hidden bg-slate-900 p-3">
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-800">

                      <AnimatePresence mode="wait">
                        <motion.img
                          key={project.images[currentIndex]}
                          src={project.images[currentIndex]}
                          alt={`${project.title} preview`}
                          className="h-full w-full object-cover"
                          initial={{ opacity: 0, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.35 }}
                        />
                      </AnimatePresence>

                      {/* Image overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                      {/* Category label */}
                      <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                        {project.category}
                      </div>

                      {/* Image counter */}
                      <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                        <ImageIcon size={12} />
                        {currentIndex + 1} / {project.images.length}
                      </div>

                      {/* Navigation */}
                      {project.images.length > 1 && (
                        <>
                          <button
                            aria-label="Previous image"
                            onClick={() =>
                              changeImage(project.title, -1)
                            }
                            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:border-yellow-400 hover:bg-yellow-400 hover:text-black"
                          >
                            <ChevronLeft size={19} />
                          </button>

                          <button
                            aria-label="Next image"
                            onClick={() =>
                              changeImage(project.title, 1)
                            }
                            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:border-yellow-400 hover:bg-yellow-400 hover:text-black"
                          >
                            <ChevronRight size={19} />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Image indicators */}
                    <div className="mt-3 flex justify-center gap-1.5">
                      {project.images.map((_, i) => (
                        <button
                          key={i}
                          aria-label={`Show image ${i + 1}`}
                          onClick={() =>
                            setActiveImageIndex((prev) => ({
                              ...prev,
                              [project.title]: i,
                            }))
                          }
                          className={`h-1 rounded-full transition-all duration-300 ${
                            currentIndex === i
                              ? "w-7 bg-yellow-400"
                              : "w-2 bg-slate-600 hover:bg-slate-400"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Project Information */}
                  <div className="p-6 pt-4">

                    {/* Role badges */}
                    <div className="mb-3 flex flex-wrap gap-2">
                      {project.badges?.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-md border border-yellow-400/15 bg-yellow-400/[0.06] px-2.5 py-1 text-[10px] font-medium text-yellow-400"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-xl font-bold leading-snug text-white transition-colors group-hover:text-yellow-400">
                      {project.title}
                    </h3>

                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-400">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="mt-5">
                      <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                        <Code2 size={13} />
                        Technologies
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-slate-700/70 bg-slate-800/70 px-3 py-1.5 text-[11px] text-slate-300 transition hover:border-yellow-400/30 hover:text-yellow-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-6 flex items-center justify-between border-t border-slate-700/60 pt-5">
                      <span className="text-xs text-slate-500">
                        Project {String(projects.indexOf(project) + 1).padStart(2, "0")}
                      </span>

                      {project.links?.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {project.links.map((url, i) => (
                            <a
                              key={i}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-yellow-300 hover:shadow-lg hover:shadow-yellow-400/20"
                            >
                              Visit Project
                              <ArrowUpRight size={15} />
                            </a>
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs italic text-slate-500">
                          Coming soon
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom decoration */}
        <div className="mt-16 flex items-center justify-center gap-3 text-xs text-slate-600">
          <div className="h-px w-12 bg-slate-700" />
          Designed & Developed with Passion
          <div className="h-px w-12 bg-slate-700" />
        </div>

      </div>
    </section>
  );
}
