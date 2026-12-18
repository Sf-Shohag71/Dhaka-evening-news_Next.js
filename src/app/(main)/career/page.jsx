"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
    FaBriefcase,
    FaCheckCircle,
    FaClock,
    FaMapMarkerAlt,
    FaNewspaper,
    FaSearch,
    FaTimes,
    FaUsers,
} from "react-icons/fa";

const OPEN_ROLES = [
  {
    id: "sr-frontend-eng",
    title: "Frontend Engineer (React / Next.js)",
    department: "Engineering",
    type: "Full-time",
    location: "Dhaka / Hybrid",
    experience: "2+ years",
    posted: "2 days ago",
    summary:
      "Build fast, accessible reader interfaces, responsive news feeds, and interactive layouts for Dhaka Evening News.",
    responsibilities: [
      "Develop responsive UI components in Next.js, React, and Tailwind CSS.",
      "Optimize Core Web Vitals, image delivery, and smooth client interactions.",
      "Collaborate with editors and backend developers on new reader features.",
    ],
    requirements: [
      "Strong command of JavaScript (ES6+), React, and Next.js.",
      "Experience with Tailwind CSS and responsive design patterns.",
      "Familiarity with Git workflows and REST or modern APIs.",
    ],
  },
  {
    id: "assoc-news-reporter",
    title: "Staff / Associate Reporter — Dhaka & Metro",
    department: "Editorial",
    type: "Full-time",
    location: "Dhaka, Bangladesh",
    experience: "1–3 years",
    posted: "4 days ago",
    summary:
      "Cover urban affairs, civic developments, transport, and breaking stories across Dhaka with accuracy and speed.",
    responsibilities: [
      "Pitch, report, and write timely, well-verified news stories.",
      "Conduct interviews on the ground and cross-check primary sources.",
      "Work closely with sub-editors on headlines, accuracy, and deadlines.",
    ],
    requirements: [
      "Fluent written and spoken Bangla; strong English reading/writing is a plus.",
      "Sound news judgment, journalistic ethics, and fact-checking habits.",
      "Ability to work calmly under daily newsroom deadlines.",
    ],
  },
  {
    id: "sub-editor-digital",
    title: "Digital Sub-Editor",
    department: "Editorial",
    type: "Shift / Full-time",
    location: "Dhaka / Remote",
    experience: "2+ years",
    posted: "1 week ago",
    summary:
      "Edit incoming copy, craft clear headlines, and curate category feeds so readers get trustworthy evening coverage.",
    responsibilities: [
      "Copy-edit stories for clarity, grammar, neutrality, and house style.",
      "Verify facts, dates, names, and numbers before publication.",
      "Curate featured stories across news categories.",
    ],
    requirements: [
      "Sharp editorial eye and strong command of Bangla grammar.",
      "Experience working in a digital newsroom or content publishing CMS.",
      "Attention to detail in fast-paced evening news cycles.",
    ],
  },
  {
    id: "ui-ux-designer",
    title: "Product & UI/UX Designer",
    department: "Design",
    type: "Contract / Part-time",
    location: "Remote",
    experience: "2+ years",
    posted: "5 days ago",
    summary:
      "Design clean editorial layouts, reader experience flows, and visual assets tailored for mobile and desktop readers.",
    responsibilities: [
      "Create wireframes and responsive UI designs in Figma.",
      "Improve readability, typography hierarchy, and navigation clarity.",
      "Partner with frontend engineers to maintain design consistency.",
    ],
    requirements: [
      "Portfolio showing web or editorial/product UI work.",
      "Proficiency in Figma and component-based design systems.",
      "Understanding of mobile-first usability and accessibility.",
    ],
  },
  {
    id: "growth-audience-intern",
    title: "Audience & Social Media Fellow",
    department: "Growth",
    type: "Internship",
    location: "Dhaka / Remote",
    experience: "0–1 year",
    posted: "3 days ago",
    summary:
      "Help package journalism for social platforms, analyze reader engagement, and support newsletter and community growth.",
    responsibilities: [
      "Draft engaging social summaries and visual cards for published stories.",
      "Track top-performing categories and reader retention trends.",
      "Assist the editorial team with daily distribution checklists.",
    ],
    requirements: [
      "Interest in digital media, storytelling, and audience analytics.",
      "Clear communication skills and basic design or social tooling familiarity.",
      "Eagerness to learn in a collaborative newsroom environment.",
    ],
  },
];

const PERKS = [
  {
    title: "Editorial Independence & Craft",
    description:
      "Work on a modern news platform focused on clarity, speed, and journalism without fear or favour.",
  },
  {
    title: "Flexible & Hybrid friendly",
    description:
      "Supportive hybrid and remote options for engineering, design, and digital desk roles where fits.",
  },
  {
    title: "Modern Stack & Tools",
    description:
      "Build with Next.js, React, Tailwind CSS, and clean workflows designed for fast iteration.",
  },
  {
    title: "Direct Impact & Mentorship",
    description:
      "Take real ownership of features and stories that reach readers every day in Dhaka and beyond.",
  },
];

const DEPARTMENTS = ["All", "Engineering", "Editorial", "Design", "Growth"];
const TYPES = [
  "All",
  "Full-time",
  "Shift / Full-time",
  "Contract / Part-time",
  "Internship",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const CareerPage = () => {
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeJob, setActiveJob] = useState(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [submittedJobTitle, setSubmittedJobTitle] = useState("");

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OPEN_ROLES.filter((job) => {
      const matchesDept =
        selectedDept === "All" || job.department === selectedDept;
      const matchesType = selectedType === "All" || job.type === selectedType;
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q);
      return matchesDept && matchesType && matchesQuery;
    });
  }, [selectedDept, selectedType, searchQuery]);

  const openApplicationModal = (job) => {
    setSubmittedJobTitle("");
    setApplicantName("");
    setApplicantEmail("");
    setPortfolioUrl("");
    setCoverNote("");
    setActiveJob(job);
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!activeJob) return;
    setSubmittedJobTitle(activeJob.title);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Hero Banner */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0}
        className="rounded-2xl border border-base-300 bg-base-100 p-6 sm:p-10 shadow-xs"
      >
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-red-500/10 px-3.5 py-1.5 text-xs font-semibold text-red-500">
            <FaNewspaper />
            <span>Careers at Dhaka Evening News</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-base-content">
            Shape Evening Journalism &amp; Modern News Tech
          </h1>

          <p className="text-sm sm:text-base leading-relaxed text-base-content/75">
            We&apos;re looking for curious reporters, thoughtful editors,
            designers, and engineers who care about accurate reporting and fast,
            clean reading experiences. Explore our open demo roles below.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm text-base-content/75">
            <span className="inline-flex items-center gap-2 font-medium">
              <FaBriefcase className="text-red-500" />
              <span>{OPEN_ROLES.length} Open Roles</span>
            </span>
            <span className="inline-flex items-center gap-2 font-medium">
              <FaUsers className="text-red-500" />
              <span>4 Teams (Editorial, Engineering, Design, Growth)</span>
            </span>
            <span className="inline-flex items-center gap-2 font-medium">
              <FaMapMarkerAlt className="text-red-500" />
              <span>Dhaka, Bangladesh &amp; Remote</span>
            </span>
          </div>
        </div>
      </motion.section>

      {/* Why Join Us */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-base-content">
          Why Work With Us
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PERKS.map((perk, idx) => (
            <motion.div
              key={perk.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={idx * 0.06}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl border border-base-300 bg-base-100 p-5 space-y-2"
            >
              <h3 className="font-bold text-sm sm:text-base text-base-content">
                {perk.title}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-base-content/70">
                {perk.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Filters & Open Positions */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-base-content">
              Open Positions
            </h2>
            <p className="text-xs sm:text-sm text-base-content/65">
              Showing {filteredJobs.length}{" "}
              {filteredJobs.length === 1 ? "role" : "roles"}
            </p>
          </div>

          {/* Search Input */}
          <label className="input input-bordered flex items-center gap-2 w-full md:w-80 bg-base-100">
            <FaSearch className="text-base-content/50 text-sm" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, team, or location..."
              className="grow text-sm"
            />
          </label>
        </div>

        {/* Department & Job Type Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`btn btn-xs sm:btn-sm rounded-full transition-colors ${
                    active
                      ? "bg-red-500 hover:bg-red-600 text-white border-none"
                      : "btn-outline border-base-300 text-base-content/80"
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <select
            aria-label="Filter by employment type"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="select select-bordered select-sm w-full sm:w-48 bg-base-100"
          >
            {TYPES.map((type) => (
              <option key={type} value={type}>
                {type === "All" ? "All Job Types" : type}
              </option>
            ))}
          </select>
        </div>

        {/* Job Cards */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredJobs.map((job, idx) => (
              <motion.article
                key={job.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                custom={idx * 0.05}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-between rounded-xl border border-base-300 bg-base-100 p-6 shadow-xs space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="badge badge-sm bg-red-500/10 text-red-500 border-none font-semibold">
                      {job.department}
                    </span>
                    <span className="text-xs text-base-content/60 inline-flex items-center gap-1">
                      <FaClock className="text-[11px]" />
                      <span>{job.posted}</span>
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-base-content">
                    {job.title}
                  </h3>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-base-content/70">
                    <span>{job.type}</span>
                    <span>&bull;</span>
                    <span>{job.location}</span>
                    <span>&bull;</span>
                    <span>Exp: {job.experience}</span>
                  </div>

                  <p className="text-sm leading-relaxed text-base-content/75">
                    {job.summary}
                  </p>

                  <div className="pt-1 space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-base-content/60">
                      Key Highlights
                    </p>
                    <ul className="list-disc list-inside text-xs sm:text-sm text-base-content/80 space-y-1">
                      {job.requirements.slice(0, 2).map((req) => (
                        <li key={req}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 border-t border-base-200 flex items-center justify-between gap-3">
                  <span className="text-xs text-base-content/60">
                    Demo listing
                  </span>
                  <button
                    type="button"
                    onClick={() => openApplicationModal(job)}
                    className="btn btn-sm bg-red-500 hover:bg-red-600 text-white border-none"
                  >
                    Apply Now
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-base-300 bg-base-100 p-10 text-center space-y-3">
            <p className="font-semibold text-base-content">
              No matching roles found
            </p>
            <p className="text-sm text-base-content/65">
              Try clearing your search or switching the department filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDept("All");
                setSelectedType("All");
                setSearchQuery("");
              }}
              className="btn btn-sm btn-outline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Application Modal */}
      <AnimatePresence>
        {activeJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setActiveJob(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-base-300 bg-base-100 p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 border-b border-base-200 pb-3">
                <div>
                  <span className="text-xs font-semibold text-red-500">
                    {activeJob.department} &bull; {activeJob.location}
                  </span>
                  <h3 className="text-lg font-bold text-base-content">
                    {activeJob.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setActiveJob(null)}
                  className="btn btn-ghost btn-xs btn-circle"
                >
                  <FaTimes />
                </button>
              </div>

              {submittedJobTitle ? (
                <div className="py-6 text-center space-y-3">
                  <FaCheckCircle className="mx-auto text-4xl text-success" />
                  <h4 className="font-bold text-lg text-base-content">
                    Demo Application Received
                  </h4>
                  <p className="text-sm text-base-content/75">
                    Thanks,{" "}
                    <span className="font-semibold">{applicantName}</span>! Your
                    demo application for{" "}
                    <span className="font-semibold">{submittedJobTitle}</span>{" "}
                    has been recorded locally in preview mode.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveJob(null)}
                    className="btn btn-sm bg-red-500 hover:bg-red-600 text-white border-none mt-2"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div className="rounded-lg bg-base-200/70 p-3.5 text-xs space-y-2">
                    <p className="font-semibold text-base-content">
                      What you&apos;ll do:
                    </p>
                    <ul className="list-disc list-inside text-base-content/75 space-y-1">
                      {activeJob.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="form-control space-y-1">
                    <label className="label py-0">
                      <span className="label-text text-xs font-medium">
                        Full Name *
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Your full name"
                      className="input input-bordered input-sm w-full"
                    />
                  </div>

                  <div className="form-control space-y-1">
                    <label className="label py-0">
                      <span className="label-text text-xs font-medium">
                        Email Address *
                      </span>
                    </label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="input input-bordered input-sm w-full"
                    />
                  </div>

                  <div className="form-control space-y-1">
                    <label className="label py-0">
                      <span className="label-text text-xs font-medium">
                        Portfolio / GitHub / Clip Link
                      </span>
                    </label>
                    <input
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://"
                      className="input input-bordered input-sm w-full"
                    />
                  </div>

                  <div className="form-control space-y-1">
                    <label className="label py-0">
                      <span className="label-text text-xs font-medium">
                        Short Note
                      </span>
                    </label>
                    <textarea
                      rows={3}
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                      placeholder="Why are you a great fit for Dhaka Evening News?"
                      className="textarea textarea-bordered textarea-sm w-full"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveJob(null)}
                      className="btn btn-sm btn-ghost"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-sm bg-red-500 hover:bg-red-600 text-white border-none"
                    >
                      Submit Application
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CareerPage;
