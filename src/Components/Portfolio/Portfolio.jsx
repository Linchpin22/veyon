"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiFolder,
} from "react-icons/fi";

const projectsData = [
  {
    id: 1,
    title: "Gym Website",
    category: "Web Development",
    description:
      "A modern fitness website showcasing gym facilities, membership plans and training services.",
    image: "/portfolio/p1.png",
    link: "https://guru-fitness-hub.vercel.app/",
  },
  {
    id: 2,
    title: "Event Decoration Website",
    category: "Web Development",
    description:
      "A creative website showcasing event decorations, wedding arrangements and celebration services.",
    image: "/portfolio/p2.png",
    link: "https://demo3-neon.vercel.app/",
  },
  {
    id: 3,
    title: "Premium Decoration Website",
    category: "Web Development",
    description:
      "An elegant website featuring premium decoration services, event galleries and customer enquiries.",
    image: "/portfolio/p3.png",
    link: "https://demo2-eta-brown.vercel.app/",
  },
  {
    id: 4,
    title: "Luxury Event Decoration Website",
    category: "Web Development",
    description:
      "A visually rich website concept for luxury weddings, event styling and customised decoration services.",
    image: "/portfolio/p4.png",
    link: "https://demo-decorationwalaz.vercel.app/",
  },
  {
    id: 5,
    title: "Restaurant & Hospitality Website",
    category: "Web Development",
    description:
      "A complete restaurant website showcasing food menus, sweets, accommodation, party halls and contact information.",
    image: "/portfolio/p5.png",
    link: "",
  },
  {
    id: 6,
    title: "GymHisab — Gym Management Software",
    category: "Software Development",
    description:
      "An all-in-one gym management SaaS featuring member management, membership renewals, payment tracking, PDF receipts, WhatsApp reminders, expense management, financial analytics and Excel import and export.",
    image: "/portfolio/p6.png",
    link: "https://portfolio-nextjs-41vr.vercel.app/",
  },
];

const categories = [
  "All",
  "Web Development",
  "Software Development",
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projectsData
      : projectsData.filter(
          (project) => project.category === filter,
        );

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-white">
      <main className="pb-16 pt-28 md:pb-24 md:pt-36">
        {/* Hero */}
        <section className="relative mx-auto mb-12 max-w-7xl px-4 text-center sm:px-6 md:mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-yellow-300 sm:text-sm">
            OUR PORTFOLIO
          </span>

          <h1 className="mb-6 mt-5 text-4xl font-black tracking-tight sm:text-6xl md:text-8xl">
            Our Digital{" "}
            <span className="text-yellow-300">Work.</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base md:text-lg">
            Explore our digital creations, from modern business
            websites to powerful management software designed
            to help businesses grow.
          </p>

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className={`cursor-pointer rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:px-6 sm:py-3 sm:text-sm ${
                  filter === category
                    ? "border-yellow-300 bg-yellow-300 text-black"
                    : "border-white/10 bg-[#131313] text-gray-400 hover:border-yellow-300/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
          {/* Result Count */}
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
            <p className="text-sm text-gray-400">
              Showing{" "}
              <span className="font-semibold text-white">
                {filteredProjects.length}
              </span>{" "}
              {filteredProjects.length === 1
                ? "project"
                : "projects"}
            </p>

            <span className="text-xs font-medium text-yellow-300">
              {filter === "All" ? "All Projects" : filter}
            </span>
          </div>

          {/* Project Cards */}
          <div className="space-y-6 md:space-y-10">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131313] transition-all duration-500 hover:border-yellow-300/30 hover:shadow-[0_0_40px_rgba(255,242,168,0.08)] md:flex-row"
              >
                {/* Image - Left */}
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#1a1a1a] md:w-[55%]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover object-left-top grayscale-[20%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />

                  {/* Project Number */}
                  <span className="absolute left-4 top-4 rounded-lg border border-white/10 bg-black/70 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                    {String(project.id).padStart(2, "0")}
                  </span>
                </div>

                {/* Project Details - Right */}
                <div className="flex min-w-0 flex-1 flex-col items-start justify-center p-5 sm:p-8 lg:p-12">
                  {/* Category */}
                  <span className="rounded-full border border-yellow-300/20 bg-yellow-300/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-yellow-300 sm:text-xs">
                    {project.category}
                  </span>

                  {/* Title */}
                  <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                    {project.title}
                  </h2>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-relaxed text-gray-400 sm:text-base">
                    {project.description}
                  </p>

                  {/* Project Link */}
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-yellow-300 px-6 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:bg-yellow-400 sm:w-auto"
                  >
                    View Project

                    <FiArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#131313] px-6 py-16 text-center">
              <FiFolder
                size={40}
                className="mb-4 text-gray-500"
              />

              <h3 className="text-xl font-bold">
                No projects found
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Explore our other project categories.
              </p>

              <button
                type="button"
                onClick={() => setFilter("All")}
                className="mt-5 cursor-pointer rounded-lg bg-yellow-300 px-5 py-2.5 text-sm font-bold text-black"
              >
                View All Projects
              </button>
            </div>
          )}
        </section>

        {/* CTA */}
        <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 md:mt-24 md:px-12">
          <div className="relative overflow-hidden rounded-3xl border border-yellow-300/20 bg-[#131313] px-5 py-12 text-center sm:px-10 md:py-20">
            {/* Background Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-yellow-300/10 blur-[100px]"
            />

            <div className="relative">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-300">
                LET'S WORK TOGETHER
              </span>

              <h2 className="mb-5 mt-4 text-3xl font-black sm:text-4xl md:text-6xl">
                Have a project in mind?
              </h2>

              <p className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
                Whether you need a professional website or
                custom business software, we can help turn
                your ideas into reality.
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-yellow-300 px-8 py-4 font-bold text-black transition-all duration-300 hover:bg-yellow-400"
              >
                Start a Project
                <FiArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}