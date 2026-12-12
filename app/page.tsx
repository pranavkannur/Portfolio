"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Terminal,
} from "lucide-react";
import TerminalChat from "@/components/TerminalChat";
import { developerProfile } from "@/data/profile";

export default function HomePage() {
  const [copiedHero, setCopiedHero] = useState(false);
  const [copiedFooter, setCopiedFooter] = useState(false);

  const handleCopyEmail = async (target: "hero" | "footer") => {
    try {
      await navigator.clipboard.writeText(developerProfile.contact.email);
      if (target === "hero") {
        setCopiedHero(true);
        setTimeout(() => setCopiedHero(false), 2000);
      } else {
        setCopiedFooter(true);
        setTimeout(() => setCopiedFooter(false), 2000);
      }
    } catch {
      window.location.href = `mailto:${developerProfile.contact.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      {/* Sticky Top Navigation Bar */}
      <header
        data-region="nav-bar"
        className="sticky top-0 z-40 h-[72px] border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur-sm lg:h-[calc(var(--u)*78/1344)]"
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-[4.76%]">
          <div className="flex items-center">
            <a
              href="#"
              data-region="nav-brand"
              className="inline-block text-[22px] font-extrabold tracking-[-0.025em] text-[#FAFAFA] lg:min-w-[calc(var(--u)*152/1344)] lg:text-[calc(var(--u)*23/1344)]"
            >
              {developerProfile.name}
            </a>
            <nav
              aria-label="Primary navigation"
              className="ml-5 hidden items-center gap-4 text-[14.5px] font-medium tracking-[-0.015em] text-[#A1A1AA] sm:flex md:ml-7 md:gap-7 md:text-[15.5px] lg:ml-[calc(var(--u)*28/1344)] lg:gap-[calc(var(--u)*32/1344)] lg:text-[calc(var(--u)*15.5/1344)]"
            >
              <a
                href="#projects"
                data-region="nav-link-projects"
                className="transition-colors duration-150 hover:text-[#FAFAFA]"
              >
                Projects
              </a>
              <a
                href="#skills"
                data-region="nav-link-skills"
                className="transition-colors duration-150 hover:text-[#FAFAFA]"
              >
                Skills
              </a>
              <a
                href="#terminal"
                data-region="nav-link-terminal"
                className="transition-colors duration-150 hover:text-[#FAFAFA]"
              >
                Terminal
              </a>
              <a
                href="#experience"
                data-region="nav-link-experience"
                className="transition-colors duration-150 hover:text-[#FAFAFA]"
              >
                Experience
              </a>
            </nav>
          </div>

          <a
            href={developerProfile.contact.resumePath}
            download
            data-region="nav-resume-cta"
            className="btn-tactile inline-flex h-[38px] w-[158px] items-center justify-center rounded-[6px] border border-[#2A6F93] bg-[#09090B] text-[15px] font-semibold tracking-[-0.015em] text-[#5CC8FA] hover:border-[#38BDF8] hover:bg-[#0E202E] hover:text-[#E0F2FE] lg:h-[calc(var(--u)*38/1344)] lg:w-[calc(var(--u)*158/1344)] lg:text-[calc(var(--u)*15/1344)]"
          >
            Download Resume
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px]">
        {/* Hero + Interactive Terminal Split Rail */}
        <section
          aria-label="Introduction and interactive terminal"
          className="grid grid-cols-1 border-b border-[#27272A] lg:h-[calc(var(--u)*534/1344)] lg:grid-cols-[44.8%_55.2%]"
        >
          {/* Left Candidate Dossier Column */}
          <div className="flex flex-col justify-start border-b border-[#27272A] px-[4.76%] py-10 lg:border-b-0 lg:border-r lg:pt-[calc(var(--u)*102/1344)] lg:pb-10 lg:pl-[calc(var(--u)*64/1344)] lg:pr-[7%]">
            <div
              data-region="hero-availability"
              className="mb-6 inline-flex h-[34px] w-fit items-center gap-2.5 rounded-full border border-[#27272A] bg-[#141417] px-3.5 text-[14px] font-medium tracking-[-0.015em] text-[#A1A1AA] lg:mb-[calc(var(--u)*24/1344)] lg:h-[calc(var(--u)*34/1344)] lg:text-[calc(var(--u)*14/1344)]"
            >
              <span
                aria-hidden="true"
                className="status-pulse h-2 w-2 rounded-full bg-[#38BDF8]"
              />
              <span>{developerProfile.availability}</span>
            </div>

            <h1
              data-region="hero-headline"
              className="max-w-[472px] text-[38px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#FAFAFA] sm:text-[46px] lg:max-w-none lg:text-[calc(var(--u)*50/1344)]"
            >
              {developerProfile.headline}
            </h1>

            <p
              data-region="hero-summary"
              className="mt-5 max-w-[444px] text-pretty text-[17.5px] font-medium leading-[1.4] tracking-[-0.015em] text-[#A1A1AA] sm:text-[19px] lg:mt-[calc(var(--u)*20/1344)] lg:max-w-[calc(var(--u)*444/1344)] lg:text-[calc(var(--u)*19/1344)]"
            >
              {developerProfile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 lg:mt-[calc(var(--u)*32/1344)] lg:gap-[calc(var(--u)*24/1344)]">
              <button
                type="button"
                onClick={() => void handleCopyEmail("hero")}
                data-region="hero-contact-cta"
                className="btn-tactile inline-flex h-[44px] w-[148px] cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-[#FAFAFA] text-[15px] font-bold tracking-[-0.015em] text-[#09090B] hover:bg-[#E4E4E7] lg:h-[calc(var(--u)*44/1344)] lg:w-[calc(var(--u)*148/1344)] lg:text-[calc(var(--u)*15/1344)]"
              >
                <span>{copiedHero ? "Email Copied" : "Get in Touch"}</span>
                {copiedHero ? (
                  <Check className="h-4 w-4 text-[#09090B]" strokeWidth={2.2} />
                ) : (
                  <Copy className="h-4 w-4 text-[#09090B]" strokeWidth={2} />
                )}
              </button>

              <a
                href={developerProfile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                data-region="hero-github-link"
                className="inline-flex items-center gap-2 text-[15.5px] font-medium tracking-[-0.02em] text-[#A1A1AA] transition-colors duration-150 hover:text-[#FAFAFA] lg:text-[calc(var(--u)*15.5/1344)]"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
                <span>GitHub</span>
              </a>

              <a
                href={developerProfile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-region="hero-linkedin-link"
                className="inline-flex items-center gap-2 text-[15.5px] font-medium tracking-[-0.02em] text-[#A1A1AA] transition-colors duration-150 hover:text-[#FAFAFA] lg:text-[calc(var(--u)*15.5/1344)]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Terminal Workbench Column */}
          <div className="flex items-start px-[4.76%] py-8 lg:py-[calc(var(--u)*30/1344)] lg:pl-[4.0%] lg:pr-[8.6%]">
            <TerminalChat />
          </div>
        </section>

        {/* Featured Projects Section (top band aligns at the 756px/810px fold; details flow seamlessly below) */}
        <section
          id="projects"
          data-region="projects-strip"
          aria-labelledby="projects-heading"
          className="border-b border-[#27272A]"
        >
          <h2 id="projects-heading" className="sr-only">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3">
          {developerProfile.projects.map((project, index) => {
            const col = index % 3;
            const isSecondRow = index >= 3;
            const colClasses =
              col === 0
                ? "md:border-r md:border-[#27272A] md:pl-[calc(var(--u)*64/1344)] md:pr-[calc(var(--u)*34/1344)]"
                : col === 1
                  ? "md:border-r md:border-[#27272A] md:pl-[calc(var(--u)*30/1344)] md:pr-[calc(var(--u)*30/1344)]"
                  : "md:pl-[calc(var(--u)*32/1344)] md:pr-[calc(var(--u)*64/1344)]";

            return (
            <article
              key={project.id}
              className={`flex flex-col justify-between border-[#27272A] px-[4.76%] py-8 md:pb-10 md:pt-[calc(var(--u)*35/1344)] ${
                index > 0 ? "border-t" : ""
              } ${isSecondRow ? "md:border-t" : "md:border-t-0"} ${colClasses}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3
                    data-region={`project-${index + 1}-title`}
                    className="text-[21px] font-bold leading-[1.15] tracking-[-0.025em] text-[#FAFAFA] lg:text-[calc(var(--u)*22/1344)]"
                  >
                    {project.name}
                  </h3>
                  <span
                    data-region={`project-${index + 1}-badge`}
                    className="inline-flex h-[24px] shrink-0 items-center justify-center rounded-[5px] bg-[#0B1D2C] px-3.5 text-[14px] font-medium leading-none tracking-[0.005em] text-[#56B6E6] lg:h-[calc(var(--u)*24/1344)] lg:text-[calc(var(--u)*14.5/1344)]"
                  >
                    {project.impact}
                  </span>
                </div>
                <p
                  data-region={`project-${index + 1}-desc`}
                  className="mt-2 text-pretty text-[15.5px] font-medium leading-[1.36] tracking-[-0.015em] text-[#A1A1AA] md:min-h-[42px] lg:text-[calc(var(--u)*16/1344)]"
                >
                  {project.shortDescription}
                </p>

                <p className="mt-3.5 text-pretty text-[15px] leading-[1.6] text-[#A1A1AA]">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#27272A]/70">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[4px] border border-[#27272A] bg-[#121215] px-2.5 py-1 font-mono text-[12px] text-[#D4D4D8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-5 text-[14px] font-medium">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#5CC8FA] transition-colors duration-150 hover:text-[#E0F2FE]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  ) : (
                    <a
                      href="#terminal"
                      className="inline-flex items-center gap-1.5 text-[#5CC8FA] transition-colors duration-150 hover:text-[#E0F2FE]"
                    >
                      <Terminal className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Ask AI Terminal</span>
                    </a>
                  )}
                  <a
                    href={project.githubUrl ?? developerProfile.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#FAFAFA]"
                  >
                    <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{project.githubUrl ? "GitHub Repo" : "GitHub Profile"}</span>
                  </a>
                </div>
              </div>
            </article>
            );
          })}
          </div>
        </section>

        {/* Skills & Tech Stack Matrix (grouped cleanly without percentage bars) */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="border-b border-[#27272A]"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#27272A] px-[4.76%] py-10 md:flex-row md:items-end">
            <div>
              <h2
                id="skills-heading"
                className="text-[28px] font-bold tracking-[-0.02em] text-[#FAFAFA]"
              >
                Technical Stack
              </h2>
              <p className="mt-2 max-w-[60ch] text-[16px] leading-[1.5] text-[#A1A1AA]">
                Core languages, frameworks, and production tooling grouped by layer.
              </p>
            </div>
            <p className="font-mono text-[13px] text-[#94949E]">
              Query details in <a href="#terminal" className="text-[#5CC8FA] hover:underline underline-offset-4">pranav@portfolio:~$</a>
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#27272A] md:grid-cols-3 md:divide-x md:divide-y-0">
            {developerProfile.skills.map((group) => (
              <div
                key={group.category}
                className="px-[4.76%] py-9 md:px-10 md:first:pl-[calc(var(--u)*64/1344)] md:last:pr-[calc(var(--u)*64/1344)]"
              >
                <h3 className="text-[18px] font-bold tracking-[-0.015em] text-[#FAFAFA]">
                  {group.category}
                </h3>
                <p className="mt-1.5 text-pretty text-[14.5px] leading-[1.5] text-[#A1A1AA]">
                  {group.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-[5px] border border-[#27272A] bg-[#121215] px-3 py-1.5 font-mono text-[13px] text-[#E4E4E7]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#27272A] border-t border-[#27272A] md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="px-[4.76%] py-7 md:pl-[calc(var(--u)*64/1344)] md:pr-8">
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#94949E]">
                Education
              </p>
              <p className="mt-2 text-[15.5px] font-semibold text-[#FAFAFA]">
                {developerProfile.education.degree} ·{" "}
                {developerProfile.education.graduation}
              </p>
              <p className="mt-1 text-[14px] text-[#A1A1AA]">
                {developerProfile.education.institution}
              </p>
              <p className="mt-1.5 font-mono text-[12.5px] text-[#D4D4D8]">
                {developerProfile.education.scores}
              </p>
            </div>

            <div className="px-[4.76%] py-7 md:px-10">
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#94949E]">
                Certification
              </p>
              <p className="mt-2 text-[15.5px] font-semibold text-[#FAFAFA]">
                Full Stack Web Development Program
              </p>
              <p className="mt-1 text-[14px] text-[#A1A1AA]">
                PW Skills — HTML5, CSS3, JavaScript, React, Node.js, Express,
                Relational Databases
              </p>
            </div>

            <div className="px-[4.76%] py-7 md:pl-10 md:pr-[calc(var(--u)*64/1344)]">
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#94949E]">
                Community &amp; Workshops
              </p>
              <p className="mt-2 text-[15.5px] font-semibold text-[#FAFAFA]">
                Peer Study Groups · 100+ Peers
              </p>
              <p className="mt-1 text-[14px] text-[#A1A1AA]">
                Led technical study groups and programming workshops covering
                programming logic, DSA, and modular software design in C/C++.
              </p>
            </div>
          </div>
        </section>

        {/* Experience Status Section */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="border-b border-[#27272A]"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#27272A] px-[4.76%] py-10 md:flex-row md:items-end">
            <div>
              <h2
                id="experience-heading"
                className="text-[28px] font-bold tracking-[-0.02em] text-[#FAFAFA]"
              >
                Experience
              </h2>
              <p className="mt-2 max-w-[78ch] text-pretty text-[16px] leading-[1.5] text-[#A1A1AA]">
                {developerProfile.experienceStatus.headline}
              </p>
            </div>
            <p className="font-mono text-[13px] text-[#94949E]">
              Run <a href="#terminal" className="text-[#5CC8FA] underline-offset-4 hover:underline">experience</a> in terminal
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#27272A] md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="flex flex-col justify-between px-[4.76%] py-9 md:pl-[calc(var(--u)*64/1344)] md:pr-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#FAFAFA]">
                    Corporate Experience Not Found
                  </h3>
                  <span className="inline-flex h-[24px] shrink-0 items-center rounded-[5px] border border-[#FCA5A5]/30 bg-[#2A1416] px-2.5 font-mono text-[12px] font-medium text-[#FCA5A5]">
                    HTTP 404
                  </span>
                </div>
                <p className="mt-3 max-w-[54ch] text-pretty text-[15px] leading-[1.6] text-[#A1A1AA]">
                  {developerProfile.experienceStatus.notFoundDetail}
                </p>
              </div>
              <p className="mt-6 font-mono text-[12.5px] text-[#94949E]">
                status: 404 · formal_corporate_roles: 0
              </p>
            </div>

            <div className="flex flex-col justify-between px-[4.76%] py-9 md:pl-10 md:pr-[calc(var(--u)*64/1344)]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#FAFAFA]">
                    Ready to Ship Production Code.
                  </h3>
                  <span className="inline-flex h-[24px] shrink-0 items-center rounded-[5px] border border-[#2A6F93] bg-[#0B1D2C] px-2.5 font-mono text-[12px] font-medium text-[#5CC8FA]">
                    HTTP 200 OK
                  </span>
                </div>
                <p className="mt-3 max-w-[54ch] text-pretty text-[15px] leading-[1.6] text-[#A1A1AA]">
                  {developerProfile.experienceStatus.readyDetail}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-5 text-[14px] font-medium">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 text-[#5CC8FA] transition-colors duration-150 hover:text-[#E0F2FE]"
                >
                  <span>Inspect 6 Shipped Projects</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
                <a
                  href={developerProfile.contact.resumePath}
                  download
                  className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#FAFAFA]"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer / Direct Contact */}
        <footer
          id="contact"
          className="px-[4.76%] py-14"
        >
          <div className="flex flex-col justify-between gap-8 border-b border-[#27272A] pb-12 lg:flex-row lg:items-center">
            <div className="max-w-[540px]">
              <h2 className="text-[28px] font-bold tracking-[-0.02em] text-[#FAFAFA]">
                Ready to ship together?
              </h2>
              <p className="mt-2 text-[16px] leading-[1.5] text-[#A1A1AA]">
                {developerProfile.availability}. Copy my email directly, grab my resume PDF, or ask the terminal above for specific project deep dives.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void handleCopyEmail("footer")}
                className="btn-tactile inline-flex h-[44px] cursor-pointer items-center gap-2.5 rounded-[6px] bg-[#FAFAFA] px-5 text-[14.5px] font-bold text-[#09090B] hover:bg-[#E4E4E7]"
              >
                {copiedFooter ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={2.2} />
                    <span>Copied {developerProfile.contact.email}</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" strokeWidth={1.8} />
                    <span>{developerProfile.contact.email}</span>
                    <span className="sr-only">Copy email </span>
                <Copy className="h-3.5 w-3.5 text-[#3F3F46]" strokeWidth={1.75} />
                  </>
                )}
              </button>

              <a
                href={developerProfile.contact.resumePath}
                download
                className="btn-tactile inline-flex h-[44px] items-center gap-2 rounded-[6px] border border-[#2A6F93] bg-[#0B1720] px-4 text-[14.5px] font-semibold text-[#5CC8FA] hover:border-[#38BDF8] hover:bg-[#0E202E] hover:text-[#E0F2FE]"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 text-[13.5px] text-[#94949E] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={developerProfile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#FAFAFA]"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
                <span>GitHub</span>
              </a>
              <a
                href={developerProfile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#FAFAFA]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} />
                <span>LinkedIn</span>
              </a>
              <a
                href={`tel:${developerProfile.contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#FAFAFA]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} />
                <span>{developerProfile.contact.phone}</span>
              </a>
              <a
                href="#terminal"
                className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors duration-150 hover:text-[#FAFAFA]"
              >
                <Terminal className="h-4 w-4" strokeWidth={1.75} />
                <span>Back to Terminal</span>
              </a>
            </div>

            {developerProfile.isSampleData ? (
              <p className="font-mono text-[12px] text-[#94949E]">
                Sample profile template — edit <span className="text-[#D4D4D8]">data/profile.ts</span> &amp; <span className="text-[#D4D4D8]">public/resume.pdf</span>
              </p>
            ) : (
              <p className="font-mono text-[12px] text-[#94949E]">
                {developerProfile.fullName} · {developerProfile.location}
              </p>
            )}
          </div>
          <span className="sr-only" aria-live="polite">
            {copiedHero || copiedFooter
              ? `Copied ${developerProfile.contact.email} to clipboard`
              : ""}
          </span>
        </footer>
      </main>
    </div>
  );
}
