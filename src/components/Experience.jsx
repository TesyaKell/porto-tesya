
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  CalendarDays,
  Building2,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  ClipboardList,
  Award,
} from "lucide-react";

// ==========================================
// WORK EXPERIENCE DATA
// ==========================================

const experiences = [
  {
    title: "IT Digital & Operation (Govtech)",
    company: "Maganghub at Bank Negara Indonesia (BNI)",
    image: "/bni.png",
    period: "September 2026 – Now",
    location: "Jakarta, Indonesia",
    highlight:
      "Ensuring software quality through systematic testing, requirement validation, and continuous improvement.",
    badge: "Recent Role",
    points: [
      "Collaborate with business and technical teams to analyze requirements and define test scenarios.",
      "Perform functional testing, identify bugs, and conduct troubleshooting to ensure system reliability.",
      "Validate application functionality, document testing results, and support continuous improvements to deliver high-quality software.",
    ],
  },
  {
    title: "IT System Support Plantation",
    company: "Internship at Great Giant Foods (GGF)",
    image: "/ggf.png",
    period: "September 2025 – March 2026",
    location: "Lampung, Indonesia",
    highlight:
      "Bridging communication between business needs and technical implementation.",
    badge: "Past Role",
    points: [
      "Collaborate with business and technical teams to analyze requirements and design effective system solutions.",
      "Implement and maintain full-stack features, including frontend interfaces, backend services, API integrations, and database operations.",
      "Conduct testing, troubleshooting, and user experience enhancements to ensure stable and user-friendly internal applications.",
    ],
  },
  {
    title:
      "Lecturer Assistant for Object Oriented Programming Batch 2024/2025",
    company: "Lecturer Assistant",
    image: "/uajy.png",
    period: "February 2025 – July 2025",
    location: "Yogyakarta, Indonesia",
    highlight:
      "Mentoring students in object-oriented programming while strengthening their technical understanding through structured learning support.",
    badge: "Past Role",
    points: [
      "Instructed and mentored 300+ students in OOP principles.",
      "Created comprehensive learning modules to enhance student understanding.",
    ],
  },
  {
    title: "English and General Tutor",
    company: "Tutor",
    image: "/uajy.png",
    period: "February 2024 – June 2024",
    location: "Yogyakarta, Indonesia",
    highlight:
      "Supporting children's learning through adaptive teaching methods while strengthening communication and engagement skills.",
    badge: "Past Role",
    points: [
      "Taught and guided 10+ kindergarten to elementary school students, adapting learning approaches based on individual needs and learning styles.",
      "Assisted students in understanding school materials and completing assignments across English and general subjects, improving comprehension and confidence.",
      "Developed strong communication and engagement skills by creating interactive learning methods to maintain children's focus and interest.",
    ],
  },
  {
    title: "English Tutor",
    company: "Tutor",
    image: "/uajy.png",
    period: "November 2023 – January 2024",
    location: "Yogyakarta, Indonesia",
    highlight:
      "Teaching English through structured and adaptive learning approaches while strengthening communication and mentoring skills.",
    badge: "Past Role",
    points: [
      "Taught English to 30+ students from elementary to high school levels, adapting teaching methods to different ages and learning abilities.",
      "Delivered structured lessons in grammar, pronunciation, and vocabulary to strengthen students’ language comprehension and communication skills.",
      "Developed strong mentoring and engagement skills by understanding students’ learning challenges and creating interactive learning environments.",
    ],
  },
];

// ==========================================
// ORGANIZATIONAL EXPERIENCE DATA
// ==========================================

const organizationalExperiences = [
  {
    title: "Secretary",
    organization: "Senat Mahasiswa FTI UAJY",
    period: "October 2023 – October 2024",
    location: "Yogyakarta, Indonesia",
    focus:
      "Supporting organizational workflows through coordination, structured documentation, and effective communication among members.",
    tag: "Organizational",
    color: "violet",
    points: [
      "Manage and organize 50+ members in the organization.",
      "Create letters for each organizational activity and a statement of student organization activity.",
      "Leading several events within the organization.",
    ],
  },
  {
    title: "Coordinator of Secretariat and Ticketing",
    organization: "Sparkfest 12",
    period: "January 2024 – June 2024",
    location: "Yogyakarta, Indonesia",
    focus:
      "Event administration, stakeholder coordination, and reporting.",
    tag: "Committee",
    color: "amber",
    points: [
      "Collaborated with external vendors to manage online concert ticket sales partnerships.",
      "Prepared and presented ticket sales performance reports to stakeholders for decision-making.",
      "Coordinated with the finance team to monitor ticket revenue and operational expenses.",
    ],
  },
  {
    title:
      'Secretariat Member Webinar "Financial Planning dan Potensi Pasar Modal Indonesia"',
    organization: "Senat Mahasiswa FTI UAJY",
    period: "January 2024 – March 2024",
    location: "Yogyakarta, Indonesia",
    focus:
      "Hands-on experience managing timelines, communication, and execution for events.",
    tag: "Committee",
    color: "amber",
    points: [
      "Responded to participant inquiries about the event via WhatsApp.",
      "Designed and distributed certificates to participants who met the requirements.",
      "Supported event administration and participant communication.",
    ],
  },
  {
    title: "Steering Committee – Social Service",
    organization: "Senat Mahasiswa FTI UAJY",
    period: "August 2023 – November 2023",
    location: "Yogyakarta, Indonesia",
    focus:
      "Leadership, coordination, and community engagement.",
    tag: "Committee",
    color: "amber",
    points: [
      "Identified community and orphanage needs to plan targeted social assistance programs.",
      "Oversaw the end-to-end execution of activities, from preparation to evaluation.",
      "Coordinated with the organizing committee to ensure smooth implementation and timely completion of the program.",
    ],
  },
  {
    title: "Member of Social Divisions of Society",
    organization: "Senat Mahasiswa FTI UAJY",
    period: "October 2022 – October 2023",
    location: "Yogyakarta, Indonesia",
    focus:
      "Leadership, event coordination, and stakeholder communication.",
    tag: "Organizational",
    color: "violet",
    points: [
      "Led and coordinated social service programs as Secretary, managing 50+ committee members to ensure smooth planning and execution.",
      "Coordinated event operations for the Green Action program, supervising 30+ committees and volunteers.",
      "Facilitated student discussions as a Moderator at the Forum Lesehan, communicating student aspirations to faculty stakeholders.",
    ],
  },
  {
    title: "Event Coordinator – Green Action #11",
    organization: "Senat Mahasiswa FTI UAJY",
    period: "January 2023 – April 2023",
    location: "Yogyakarta, Indonesia",
    focus:
      "Event operations coordination and cross-team collaboration.",
    tag: "Committee",
    color: "amber",
    points: [
      "Coordinated end-to-end event operations, including scheduling, logistics, and equipment preparation.",
      "Collaborated with cross-functional teams to manage event requirements and maintain effective communication.",
      "Managed event budgets and resolved operational issues during preparation and execution.",
    ],
  },
  {
    title: "Secretary – Social Service Event",
    organization: "Senat Mahasiswa FTI UAJY",
    period: "November 2022 – December 2022",
    location: "Yogyakarta, Indonesia",
    focus:
      "Administrative coordination, proposal development, and budget planning.",
    tag: "Committee",
    color: "amber",
    points: [
      "Developed financial proposals for budget planning and fundraising.",
      "Composed event proposals detailing the activity plan and objectives.",
      "Supported administrative documentation and event preparation.",
    ],
  },
];

// ==========================================
// ANIMATION SETTINGS
// ==========================================

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// ==========================================
// EXPERIENCE COMPONENT
// ==========================================

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#080d19] px-6 py-24 text-white"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-yellow-400/[0.08] blur-[130px]" />

      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-blue-500/[0.08] blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-500/[0.10] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* ================================= */}
        {/* SECTION HEADER */}
        {/* ================================= */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
            <BriefcaseBusiness size={14} />
            My Journey
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                Experience &
                <span className="text-yellow-400"> Activities.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
                My professional journey, academic contributions, and
                organizational experiences that have shaped my
                technical expertise, leadership, and interpersonal skills.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-5 py-4">
                <p className="text-2xl font-bold text-yellow-400">
                  {experiences.length}+
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Work Experiences
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-5 py-4">
                <p className="text-2xl font-bold text-yellow-400">
                  {organizationalExperiences.length}+
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Organizational Roles
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================================= */}
        {/* PROFESSIONAL EXPERIENCE */}
        {/* ================================= */}

        <div className="mb-20">

          <div className="mb-9 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-400/20 bg-yellow-400/10 text-yellow-400">
              <BriefcaseBusiness size={20} />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                Professional Experience
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Professional, academic, and teaching experiences
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">

            {/* Timeline Line */}
            <div className="absolute bottom-8 left-[19px] top-8 hidden w-px bg-gradient-to-b from-yellow-400 via-blue-400/60 to-transparent sm:block" />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              className="space-y-7"
            >
              {experiences.map((exp, index) => (
                <motion.article
                  key={exp.title}
                  variants={fadeUp}
                  transition={{ duration: 0.55 }}
                  className="relative sm:pl-14"
                >
                  {/* Timeline Marker */}
                  <div className="absolute left-[10px] top-8 z-10 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-yellow-400 bg-[#080d19] sm:flex">
                    <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
                  </div>

                  <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111a2b]/80 p-5 shadow-xl shadow-black/10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-yellow-400/30 hover:shadow-yellow-400/[0.04] md:p-7">

                    {/* Card Glow */}
                    <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-yellow-400/[0.035] blur-3xl transition-all duration-500 group-hover:bg-yellow-400/[0.08]" />

                    {/* Card Header */}
                    <div className="relative flex flex-col gap-5 md:flex-row md:items-start md:justify-between">

                      <div className="flex items-start gap-4">
                        {/* Company Logo */}
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white p-2 shadow-lg">
                          <img
                            src={exp.image}
                            alt={exp.company}
                            className="h-full w-full object-contain"
                            loading="lazy"
                          />
                        </div>

                        <div className="min-w-0">
                          <h4 className="text-base font-bold leading-snug text-white transition-colors group-hover:text-yellow-400 md:text-lg">
                            {exp.title}
                          </h4>

                          <p className="mt-1 text-sm font-medium text-yellow-400/90">
                            {exp.company}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                            <span className="flex items-center gap-1.5">
                              <CalendarDays size={13} />
                              {exp.period}
                            </span>

                            <span className="flex items-center gap-1.5">
                              <MapPin size={13} />
                              {exp.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span className="w-fit shrink-0 rounded-full border border-sky-400/20 bg-sky-400/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                        {exp.badge}
                      </span>
                    </div>

                    {/* Highlight */}
                    <div className="relative mt-6 rounded-xl border border-yellow-400/10 bg-yellow-400/[0.045] p-4">
                      <div className="flex items-start gap-3">
                        <Sparkles
                          size={16}
                          className="mt-0.5 shrink-0 text-yellow-400"
                        />
                        <p className="text-sm leading-6 text-slate-300">
                          {exp.highlight}
                        </p>
                      </div>
                    </div>

                    {/* Contributions */}
                    <div className="relative mt-6">
                      <div className="mb-4 flex items-center gap-2">
                        <CheckCircle2
                          size={15}
                          className="text-yellow-400"
                        />
                        <h5 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                          Key Contributions
                        </h5>
                      </div>

                      <ul className="space-y-3">
                        {exp.points.map((point, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                          >
                            <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400/80" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Index */}
                    <div className="mt-6 flex justify-end border-t border-white/[0.06] pt-4">
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-slate-600">
                        EXPERIENCE / {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </div>

        {/* ================================= */}
        {/* ORGANIZATIONAL EXPERIENCE */}
        {/* ================================= */}

        <div className="relative">

          {/* Section Heading */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-9"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300">
                <Users size={20} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">
                  Organizational Experience
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Leadership, teamwork, and campus involvement
                </p>
              </div>
            </div>

            <p className="max-w-2xl text-sm leading-7 text-slate-400">
              Beyond technical experience, I actively participated in
              student organizations and committees, developing my
              leadership, communication, event management, and
              collaboration skills.
            </p>
          </motion.div>

          {/* Organizational Cards */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {organizationalExperiences.map((org, index) => {
              const isViolet = org.color === "violet";

              const accent = isViolet
                ? {
                    border: "group-hover:border-violet-400/40",
                    line: "from-violet-400 to-blue-400",
                    icon: "bg-violet-400/10 text-violet-300 border-violet-400/20",
                    badge: "border-violet-400/20 bg-violet-400/10 text-violet-300",
                    dot: "bg-violet-400",
                    glow: "bg-violet-400/[0.05]",
                  }
                : {
                    border: "group-hover:border-amber-400/40",
                    line: "from-amber-400 to-pink-400",
                    icon: "bg-amber-400/10 text-amber-300 border-amber-400/20",
                    badge: "border-amber-400/20 bg-amber-400/10 text-amber-300",
                    dot: "bg-amber-400",
                    glow: "bg-amber-400/[0.05]",
                  };

              return (
                <motion.article
                  key={org.title}
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111a2b]/80 shadow-lg shadow-black/10 transition-all duration-500 hover:-translate-y-1.5 ${accent.border}`}
                >
                  {/* Gradient Top Border */}
                  <div
                    className={`h-1 w-full bg-gradient-to-r ${accent.line}`}
                  />

                  {/* Decorative Glow */}
                  <div
                    className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full ${accent.glow} blur-3xl transition-all duration-500 group-hover:scale-150`}
                  />

                  <div className="relative flex flex-1 flex-col p-5">

                    {/* Card Header */}
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accent.icon}`}>
                        {isViolet ? (
                          <Award size={19} />
                        ) : (
                          <ClipboardList size={19} />
                        )}
                      </div>

                      <span
                        className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold ${accent.badge}`}
                      >
                        {org.tag}
                      </span>
                    </div>

                    {/* Title */}
                    <h4 className="text-base font-bold leading-snug text-white transition-colors group-hover:text-yellow-400">
                      {org.title}
                    </h4>

                    <p className="mt-2 text-xs font-semibold text-slate-400">
                      {org.organization}
                    </p>

                    {/* Date and Location */}
                    <div className="mt-4 space-y-2 text-[11px] text-slate-500">
                      <div className="flex items-center gap-2">
                        <CalendarDays size={13} className="shrink-0" />
                        {org.period}
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin size={13} className="shrink-0" />
                        {org.location}
                      </div>
                    </div>

                    {/* Focus */}
                    <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                        Role Overview
                      </p>
                      <p className="text-xs leading-6 text-slate-400">
                        {org.focus}
                      </p>
                    </div>

                    {/* Contributions */}
                    <div className="mt-5 flex-1">
                      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                        Key Contributions
                      </p>

                      <ul className="space-y-3">
                        {org.points.map((point, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-xs leading-6 text-slate-400"
                          >
                            <span
                              className={`mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Card Footer */}
                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                      <span className="text-[10px] font-semibold tracking-widest text-slate-600">
                        ROLE / {String(index + 1).padStart(2, "0")}
                      </span>

                      <ArrowUpRight
                        size={16}
                        className="text-slate-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-yellow-400"
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* ================================= */}
        {/* BOTTOM MESSAGE */}
        {/* ================================= */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20"
        >
          <div className="relative overflow-hidden rounded-2xl border border-yellow-400/15 bg-gradient-to-r from-yellow-400/[0.08] via-white/[0.025] to-blue-400/[0.06] px-6 py-9 text-center md:px-12">
            <div className="pointer-events-none absolute left-1/2 top-0 h-32 w-72 -translate-x-1/2 rounded-full bg-yellow-400/[0.08] blur-3xl" />

            <div className="relative">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-yellow-400/20 bg-yellow-400/10 text-yellow-400">
                <GraduationCap size={23} />
              </div>

              <h3 className="text-xl font-bold text-white md:text-2xl">
                Always Learning, Always Growing.
              </h3>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400">
                Every experience has been an opportunity to learn,
                contribute, and grow. I look forward to taking on new
                challenges and creating meaningful impact.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
