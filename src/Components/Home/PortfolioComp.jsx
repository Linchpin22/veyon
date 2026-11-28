import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";

export default function PortfolioComp() {
  const projects = [
    {
      title: "Gym Website",
      category: "Web Development",
      description:
        "A modern, responsive fitness website designed to showcase gym facilities, membership plans and attract potential members.",
      image: "/portfolio/p1.png",
      link: "https://guru-fitness-hub.vercel.app/",
    },
    {
      title: "Decoration Website",
      category: "Web Development",
      description:
        "An elegant business website designed to showcase decoration services, creative work and event offerings.",
      image: "/portfolio/p3.png",
      link: "https://demo2-eta-brown.vercel.app/",
    },
    {
      title: "Gym Management System",
      category: "Software Development",
      description:
        "A complete gym management solution featuring member management, membership renewals, payment tracking, expense management and financial analytics.",
      image: "/portfolio/p6.png",
      link: "https://portfolio-nextjs-41vr.vercel.app/",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#0e0e0e] px-4 py-16 text-white sm:px-6 md:px-12 md:py-24">
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-20">
          <span className="block text-xs font-bold uppercase tracking-[0.3em] text-yellow-300 sm:text-sm">
            OUR WORK
          </span>

          <h2 className="mb-6 mt-4 text-4xl font-extrabold sm:text-5xl md:text-7xl">
            Our{" "}
            <span className="italic text-yellow-300">
              Portfolio
            </span>
          </h2>

          <p className="text-base leading-relaxed text-gray-400 md:text-lg">
            Explore our latest digital creations across web
            development, software development, and branding.
          </p>
        </div>

        {/* Portfolio Projects */}
        <div className="space-y-6 md:space-y-10">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131313] transition-all duration-500 hover:border-yellow-300/30 hover:shadow-[0_0_40px_rgba(255,242,168,0.08)] md:flex-row"
            >
              {/* Project Image - Left */}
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
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Project Details - Right */}
              <div className="flex flex-1 flex-col items-start justify-center p-6 sm:p-8 lg:p-12">
                {/* Category */}
                <span className="rounded-full border border-yellow-300/20 bg-yellow-300/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-yellow-300">
                  {project.category}
                </span>

                {/* Title */}
                <h3 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm leading-relaxed text-gray-400 sm:text-base">
                  {project.description}
                </p>

                {/* Project Link */}
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-yellow-300 px-6 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:bg-yellow-400 sm:w-auto"
                >
                  View Project
                  <FiArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* See All Work */}
        <div className="mt-12 flex justify-center md:mt-16">
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-yellow-300 px-8 py-3.5 font-semibold tracking-wide text-yellow-300 transition-all duration-300 hover:bg-yellow-300 hover:text-black sm:px-10 sm:py-4"
          >
            See All Work
            <FiArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}