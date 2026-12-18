"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    FaBriefcase,
    FaCertificate,
    FaCode,
    FaEnvelope,
    FaExternalLinkAlt,
    FaGraduationCap,
    FaLanguage,
    FaMapMarkerAlt,
    FaNewspaper,
    FaPhoneAlt,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const cardStagger = {
  hidden: { opacity: 0, y: 18 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: index * 0.08,
      ease: "easeOut",
    },
  }),
};

const experiences = [
  {
    role: "Software Developer",
    company: "LONGDRYV (New York, USA) — Remote",
    period: "Nov, 2025 – Sept, 2026",
    summary:
      "Built and optimized Next.js user interfaces and high-performance PostgreSQL queries for data-driven features in a TRIVIA quiz game, while contributing structured scripts and audio recordings for the audio tour guide system using LLM's.",
  },
  {
    role: "Software Engineer",
    company: "PRITI Research & Consultancy Limited",
    period: "Jul, 2024 – Oct, 2025",
    summary:
      "Planned and analyzed user requirements to design and build responsive web application interfaces using the MERN stack and WordPress. Also, work with market and social research team - lead them, check data quality, and worked an international market research project as Quality Control Manager(QC Manager); Client: Gallup(World Bank project)",
  },
  {
    role: "WordPress Developer",
    company: "PRITI Research & Consultancy Limited",
    period: "Jun, 2023 – Jun, 2024",
    summary:
      "Converted Figma and Adobe XD designs into interactive, SEO-friendly WordPress websites and performed data manipulation to improve site functionality.",
  },
  {
    role: "Web Developer & Web Development",
    company: "Upwork Inc. & PRCLBD",
    period: "2022 – 2023",
    summary:
      "Translated Figma and Adobe XD UI/UX designs into responsive, SEO-optimized WordPress sites across multiple client projects.",
  },
];

const educationList = [
  {
    degree: "Bachelor in Computer Science (CSE)",
    institution: "Green University of Bangladesh",
    period: "Jun, 2019 – Jul, 2023",
    result: "CGPA: 3.48 / 4.00 (87%)",
  },
  {
    degree: "Diploma in Computer Technology",
    institution: "Habiganj Polytechnic Institute",
    period: "2015 – Mar, 2018",
    result: "CGPA: 3.66 / 4.00 (92%)",
  },
];

const certifications = [
  {
    title: "Complete Web Development",
    issuer: "Programming Hero",
    period: "2022 – 2023",
    detail: "Hands-on training in JavaScript, HTML, CSS, tailwindCSS, Reactjs, Nextjs, expressjs, Nodejs, MongoDB, BetterAuth, OAuth and Vibe coding.",
  },
  {
    title: "Complete Application Development — PHP",
    issuer: "BASIS Institute of Technology & Management (BITM)",
    period: "2023 – 2024",
    detail: "Application development fundamentals and practical web projects.",
  },
  {
    title: "IELTS Academic",
    issuer: "British Council",
    period: "February, 2025",
    detail:
      "Overall Band 6.0 (Listening 6.5, Reading 6.0, Writing 6.0, Speaking 6.0).",
  },
];

const skillGroups = [
  {
    title: "Programming",
    items: [
      { name: "JavaScript", level: 90 },
      { name: "SQL", level: 80 },
      { name: "Python", level: 80 },
      { name: "C & C++", level: 65 },
    ],
  },
  {
    title: "Tech Stack",
    items: [
      { name: "Next.js", level: 90 },
      { name: "ExpressJS", level: 75 },
      { name: "MongoDB", level: 80 },
      { name: "NodeJS", level: 70 },
    ],
  },
  {
    title: "Front-end & CMS",
    items: [
      { name: "Tailwind CSS", level: 95 },
      { name: "WordPress", level: 95 },
      { name: "CSS", level: 85 },
      { name: "WordPress SEO", level: 80 },
    ],
  },
];

const coreCompetencies = [
  "Data Structures & Algorithms",
  "Prompt Engineering",
  "Object-Oriented Programming (OOP)",
  "Git & GitHub",
  "Figma / Adobe XD to Web",
  "Hosting & Server Setup",
  "Responsive UI & SEO",
];

const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Hero & News Portal Credit */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0}
        className="relative overflow-hidden rounded-2xl border border-base-300 bg-base-100 p-6 sm:p-10 shadow-sm"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-red-500/10 px-3.5 py-1.5 text-xs font-semibold text-red-500">
              <FaNewspaper className="text-sm" />
              <span>About Dhaka Evening News &amp; Its Creator</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-base-content">
              Shakh Farid
            </h1>

            <p className="text-base sm:text-lg font-medium text-base-content/80">
              Software Engineer &bull; Frontend Engineer &bull; ReactJS &amp;
              WordPress Developer
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-base-content/75 max-w-3xl">
              Dhaka Evening News is built and maintained by{" "}
              <strong className="text-base-content">Shakh Farid</strong>, a
              Software Engineer with over three years of experience
              specializing in the MERN stack and WordPress development,
              alongside Python and SQL for data manipulation and analysis.
              Grounded in Computer Science and Engineering, he focuses on fast,
              accessible, and user-centric web experiences.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://shakhfarid.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm sm:btn-md bg-red-500 hover:bg-red-600 text-white border-none gap-2"
              >
                <span>Visit Portfolio</span>
                <FaExternalLinkAlt className="text-xs" />
              </a>

              <Link
                href="/category/01"
                className="btn btn-sm sm:btn-md btn-outline"
              >
                Explore News Feed
              </Link>
            </div>
          </div>

          {/* Quick Profile & Contact Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.15}
            className="lg:col-span-4 rounded-xl bg-base-200/70 border border-base-200 p-5 space-y-3.5 text-sm"
          >
            <h2 className="font-bold text-base text-base-content border-b border-base-300 pb-2">
              Developer Snapshot
            </h2>

            <div className="flex items-start gap-2.5 text-base-content/80">
              <FaMapMarkerAlt className="mt-1 text-red-500 shrink-0" />
              <span>Dhaka, Bangladesh</span>
            </div>

            <div className="flex items-start gap-2.5 text-base-content/80">
              <FaLanguage className="mt-1 text-red-500 shrink-0" />
              <span>Bangla, English, Deutsch (German — A1)</span>
            </div>

            <div className="flex items-start gap-2.5 text-base-content/80">
              <FaEnvelope className="mt-1 text-red-500 shrink-0" />
              <a
                href="mailto:shakhfarid71@gmail.com"
                className="hover:text-red-500 transition-colors break-all"
              >
                shakhfarid71@gmail.com
              </a>
            </div>

            <div className="flex items-start gap-2.5 text-base-content/80">
              <FaPhoneAlt className="mt-1 text-red-500 shrink-0" />
              <a
                href="tel:+8801517193670"
                className="hover:text-red-500 transition-colors"
              >
                +880 1517193670
              </a>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Experience */}
      <section className="space-y-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-center gap-2.5"
        >
          <FaBriefcase className="text-xl text-red-500" />
          <h2 className="text-2xl font-bold text-base-content">Experience</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {experiences.map((item, idx) => (
            <motion.article
              key={`${item.company}-${item.period}`}
              variants={cardStagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={idx}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl border border-base-300 bg-base-100 p-5 shadow-xs space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-base text-base-content">
                  {item.role}
                </h3>
                <span className="badge badge-sm bg-base-200 text-base-content/75 border-none">
                  {item.period}
                </span>
              </div>
              <p className="text-xs font-semibold text-red-500">
                {item.company}
              </p>
              <p className="text-sm leading-relaxed text-base-content/75">
                {item.summary}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-5">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-2.5"
          >
            <FaGraduationCap className="text-xl text-red-500" />
            <h2 className="text-2xl font-bold text-base-content">Education</h2>
          </motion.div>

          <div className="space-y-4">
            {educationList.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                variants={cardStagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx}
                className="rounded-xl border border-base-300 bg-base-100 p-5 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-base text-base-content">
                    {edu.degree}
                  </h3>
                  <span className="text-xs font-medium text-base-content/60">
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm text-base-content/80">
                  {edu.institution}
                </p>
                <p className="text-xs font-semibold text-red-500">
                  {edu.result}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-2.5"
          >
            <FaCertificate className="text-xl text-red-500" />
            <h2 className="text-2xl font-bold text-base-content">
              Certifications &amp; Language
            </h2>
          </motion.div>

          <div className="space-y-4">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                variants={cardStagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx}
                className="rounded-xl border border-base-300 bg-base-100 p-5 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-base text-base-content">
                    {cert.title}
                  </h3>
                  <span className="text-xs font-medium text-base-content/60">
                    {cert.period}
                  </span>
                </div>
                <p className="text-xs font-semibold text-red-500">
                  {cert.issuer}
                </p>
                <p className="text-sm text-base-content/75">{cert.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Core Competencies */}
      <section className="space-y-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-center gap-2.5"
        >
          <FaCode className="text-xl text-red-500" />
          <h2 className="text-2xl font-bold text-base-content">
            Technical Skills
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.title}
              variants={cardStagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={groupIdx}
              className="rounded-xl border border-base-300 bg-base-100 p-5 space-y-4"
            >
              <h3 className="font-bold text-base text-base-content border-b border-base-200 pb-2">
                {group.title}
              </h3>

              <div className="space-y-3">
                {group.items.map((skill) => (
                  <div key={skill.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-base-content">{skill.name}</span>
                      <span className="text-base-content/65">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-base-200 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="h-full rounded-full bg-red-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {coreCompetencies.map((tag) => (
            <span
              key={tag}
              className="badge badge-lg bg-base-200 text-base-content/85 border-base-300 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
