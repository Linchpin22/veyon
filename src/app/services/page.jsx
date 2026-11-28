import Link from "next/link";
import {
  FiGlobe,
  FiMonitor,
  FiSmartphone,
  FiTrendingUp,
  FiSearch,
  FiLayers,
  FiArrowUpRight,
  FiArrowRight,
  FiCheckCircle,
  FiMessageSquare,
  FiPenTool,
  FiCode,
  FiSend,
  FiShield,
  FiZap,
  FiHeadphones,
} from "react-icons/fi";

const SITE_URL = "https://blackgiraffe.in";

const TITLE =
  "Website, Software & Digital Marketing Services | BlackGiraffe";

const DESCRIPTION =
  "BlackGiraffe offers professional website development, custom business software, mobile app development, SEO, social media management and landing page design for businesses in India.";

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: TITLE,
  description: DESCRIPTION,

  keywords: [
    "Website Development",
    "Software Development",
    "Custom Business Software",
    "Web Development Kanpur",
    "Website Design India",
    "SaaS Development",
    "Digital Marketing",
    "SEO Services",
    "Gym Management Software",
    "Restaurant Website Development",
    "BlackGiraffe",
  ],

  alternates: {
    canonical: `${SITE_URL}/services`,
  },

  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/services`,
    type: "website",
    siteName: "BlackGiraffe",
    locale: "en_IN",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "BlackGiraffe Digital Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },

  icons: {
    icon: "/blackgiraffe.png",
    apple: "/apple-touch-icon.png",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const services = [
  {
    id: "website-development",
    number: "01",
    icon: FiGlobe,
    category: "DIGITAL PRESENCE",
    title: "Website Development",
    description:
      "Your website is your digital storefront. We create professional, responsive and performance-focused websites that build credibility and turn visitors into potential customers.",

    features: [
      "Business & Corporate Websites",
      "Gym & Fitness Websites",
      "Restaurant & Hospitality Websites",
      "Event & Decoration Websites",
      "E-commerce Websites",
      "Self-managed Websites",
    ],

    benefit:
      "Build a professional online presence that works for your business around the clock.",

    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "CMS",
    ],
  },
  {
    id: "software-development",
    number: "02",
    icon: FiMonitor,
    category: "BUSINESS AUTOMATION",
    title: "Custom Software Development",
    description:
      "Replace manual registers, repetitive tasks and scattered spreadsheets with intelligent software designed around your business operations.",

    features: [
      "Business Management Software",
      "SaaS Product Development",
      "Membership Management Systems",
      "Admin Panels & Dashboards",
      "Payment & Expense Management",
      "Reports & Business Analytics",
    ],

    benefit:
      "Save time, reduce manual work and manage your business from a single platform.",

    technologies: [
      "Next.js",
      "Node.js",
      "Supabase",
      "PostgreSQL",
    ],
  },
  {
    id: "app-development",
    number: "03",
    icon: FiSmartphone,
    category: "MOBILE EXPERIENCE",
    title: "App Development",
    description:
      "Bring your business closer to your customers with intuitive mobile experiences designed around usability, accessibility and performance.",

    features: [
      "Android Applications",
      "iOS Applications",
      "Cross-platform Applications",
      "Progressive Web Apps",
      "MVP Development",
      "Mobile UI/UX Design",
    ],

    benefit:
      "Make your products and services accessible to customers wherever they are.",

    technologies: [
      "React Native",
      "Expo",
      "REST APIs",
      "PWA",
    ],
  },
  {
    id: "social-media-management",
    number: "04",
    icon: FiTrendingUp,
    category: "BRAND GROWTH",
    title: "Social Media Management",
    description:
      "Build a consistent and recognizable brand presence with creative content and digital strategies aligned with your business goals.",

    features: [
      "Instagram & Facebook Management",
      "Social Media Post Design",
      "Content Planning",
      "Brand Identity & Creatives",
      "Advertising Campaigns",
      "Performance Reporting",
    ],

    benefit:
      "Connect with your audience, strengthen brand awareness and generate business enquiries.",

    technologies: [
      "Instagram",
      "Facebook",
      "Canva",
      "Meta Ads",
    ],
  },
  {
    id: "seo",
    number: "05",
    icon: FiSearch,
    category: "SEARCH VISIBILITY",
    title: "SEO & Digital Growth",
    description:
      "Help potential customers discover your business through search engines with a strong technical foundation and targeted optimization strategies.",

    features: [
      "Technical SEO",
      "On-page SEO",
      "Local SEO",
      "Keyword Research",
      "Google Business Profile",
      "Website Performance Optimization",
    ],

    benefit:
      "Improve your search visibility and attract more relevant organic traffic.",

    technologies: [
      "Google Search Console",
      "Google Analytics",
      "PageSpeed Insights",
    ],
  },
  {
    id: "landing-page-development",
    number: "06",
    icon: FiLayers,
    category: "LEAD GENERATION",
    title: "Landing Page Development",
    description:
      "Focused, visually compelling landing pages designed to communicate your value clearly and encourage visitors to take meaningful action.",

    features: [
      "Product Launch Pages",
      "Lead Generation Pages",
      "Advertising Landing Pages",
      "SaaS Landing Pages",
      "Campaign & Promotional Pages",
      "Contact & Enquiry Integration",
    ],

    benefit:
      "Turn your marketing traffic into enquiries, leads and potential customers.",

    technologies: [
      "Next.js",
      "Tailwind CSS",
      "Analytics",
      "Form Integration",
    ],
  },
];

const process = [
  {
    number: "01",
    icon: FiMessageSquare,
    title: "Discover",
    description:
      "We understand your business, requirements, audience and project objectives.",
  },
  {
    number: "02",
    icon: FiPenTool,
    title: "Design",
    description:
      "We plan the structure, user experience and visual direction of your project.",
  },
  {
    number: "03",
    icon: FiCode,
    title: "Develop",
    description:
      "We build, integrate, optimize and test your digital solution.",
  },
  {
    number: "04",
    icon: FiSend,
    title: "Deliver",
    description:
      "We launch your project, provide a handover and discuss ongoing support.",
  },
];

const advantages = [
  {
    icon: FiZap,
    title: "Performance Focused",
    description:
      "Fast, responsive digital experiences built with modern technologies.",
  },
  {
    icon: FiShield,
    title: "Security Conscious",
    description:
      "Development practices focused on protecting your business and customer data.",
  },
  {
    icon: FiLayers,
    title: "Tailored Solutions",
    description:
      "Solutions designed around your requirements rather than a one-size-fits-all approach.",
  },
  {
    icon: FiHeadphones,
    title: "Ongoing Support",
    description:
      "Maintenance and support options to help your digital solution evolve.",
  },
];

export default function ServicesPage() {
  return (
    <div className="overflow-hidden bg-[#0e0e0e] text-white">
      <main className="pt-28 md:pt-36">
        {/* ================= HERO ================= */}

        <section className="relative px-4 pb-16 text-center sm:px-6 md:pb-24">
          {/* Background Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-yellow-300/10 blur-[120px] md:h-[600px] md:w-[600px]"
          />

          <div className="relative mx-auto max-w-5xl">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-yellow-300 sm:text-sm">
              WHAT WE DO
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-6xl md:text-8xl">
              Digital Solutions.
              <span className="block italic text-yellow-300">
                Real Business Impact.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-400 md:text-xl">
              From professional websites to custom business
              software, we build digital solutions that help
              businesses operate smarter, reach more customers
              and grow with confidence.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-yellow-300 px-8 py-4 font-bold text-black transition hover:bg-yellow-400 sm:w-auto"
              >
                Discuss Your Project
                <FiArrowUpRight size={19} />
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:border-yellow-300 hover:text-yellow-300 sm:w-auto"
              >
                Explore Our Work
                <FiArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= SERVICE NAVIGATION ================= */}

        <section
          aria-label="Explore services"
          className="border-y border-white/10 bg-[#131313]"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:grid-cols-6">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="group flex flex-col items-center justify-center gap-3 bg-[#131313] px-3 py-6 text-center transition hover:bg-[#1c1c1c] md:py-8"
                >
                  <Icon
                    size={25}
                    className="text-yellow-300 transition group-hover:-translate-y-1"
                  />

                  <span className="text-xs font-semibold text-gray-300 sm:text-sm">
                    {service.title}
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* ================= SERVICES ================= */}

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:px-12 md:py-24">
          <div className="mb-10 max-w-3xl md:mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-yellow-300">
              OUR EXPERTISE
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl md:text-5xl">
              Everything your business needs
              <span className="text-yellow-300">
                {" "}to go digital.
              </span>
            </h2>

            <p className="mt-4 leading-relaxed text-gray-400">
              Explore our range of services designed to solve
              real business challenges.
            </p>
          </div>

          <div className="space-y-6 md:space-y-10">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="group scroll-mt-28 overflow-hidden rounded-2xl border border-white/10 bg-[#131313] transition duration-300 hover:border-yellow-300/30"
                >
                  <div className="grid lg:grid-cols-[1.1fr_1fr]">
                    {/* Service Information */}
                    <div className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
                      {/* Decorative Number */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-0 text-[100px] font-black leading-none text-white/[0.03] sm:text-[140px]"
                      >
                        {service.number}
                      </span>

                      <div className="relative">
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-yellow-300/20 bg-yellow-300/10 text-yellow-300">
                            <Icon size={27} />
                          </div>

                          <span className="text-[11px] font-bold uppercase tracking-widest text-yellow-300">
                            {service.category}
                          </span>
                        </div>

                        <h2 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                          {service.title}
                        </h2>

                        <p className="mt-4 text-sm leading-relaxed text-gray-400 sm:text-base">
                          {service.description}
                        </p>

                        {/* Business Benefit */}
                        <div className="mt-6 rounded-xl border-l-2 border-yellow-300 bg-white/[0.03] p-4">
                          <p className="text-sm font-medium leading-relaxed text-gray-300">
                            {service.benefit}
                          </p>
                        </div>

                        <Link
                          href="/contact"
                          className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-yellow-300 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-yellow-400 sm:w-auto"
                        >
                          Get a Quote
                          <FiArrowUpRight size={18} />
                        </Link>
                      </div>
                    </div>

                    {/* Service Deliverables */}
                    <div className="border-t border-white/10 bg-[#181818] p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
                      <h3 className="mb-5 text-lg font-bold">
                        What we offer
                      </h3>

                      <ul className="grid gap-4 sm:grid-cols-2">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-3"
                          >
                            <FiCheckCircle
                              size={17}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-yellow-300"
                            />

                            <span className="text-sm leading-relaxed text-gray-300">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className="mt-8 border-t border-white/10 pt-6">
                        <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
                          Technologies & Tools
                        </h4>

                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-white/10 bg-[#0e0e0e] px-3 py-2 text-xs font-medium text-gray-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ================= DEVELOPMENT PROCESS ================= */}

        <section className="border-y border-white/10 bg-[#131313] px-4 py-16 sm:px-6 md:px-12 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-yellow-300">
                HOW WE WORK
              </span>

              <h2 className="mt-4 text-3xl font-black sm:text-4xl md:text-5xl">
                From Idea to{" "}
                <span className="italic text-yellow-300">
                  Execution.
                </span>
              </h2>

              <p className="mt-4 text-gray-400">
                A transparent and structured process from
                your first conversation to project delivery.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="relative rounded-2xl border border-white/10 bg-[#0e0e0e] p-6 transition hover:border-yellow-300/30"
                  >
                    <span className="absolute right-5 top-4 text-4xl font-black text-white/5">
                      {step.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-300/10 text-yellow-300">
                      <Icon size={23} />
                    </div>

                    <h3 className="mt-5 text-xl font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-gray-400">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= WHY BLACKGIRAFFE ================= */}

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:px-12 md:py-24">
          <div className="mb-12 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-yellow-300">
              WHY BLACKGIRAFFE
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl md:text-5xl">
              More than just{" "}
              <span className="text-yellow-300">
                development.
              </span>
            </h2>

            <p className="mt-4 leading-relaxed text-gray-400">
              We focus on building digital solutions that
              create long-term value for your business.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#131313] p-6 transition hover:border-yellow-300/30"
                >
                  <Icon
                    size={28}
                    className="text-yellow-300"
                  />

                  <h3 className="mt-5 text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-gray-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}

        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:px-12 md:pb-24">
          <div className="relative overflow-hidden rounded-3xl border border-yellow-300/20 bg-[#131313] px-5 py-14 text-center sm:px-10 md:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-yellow-300/15 blur-[120px]"
            />

            <div className="relative">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-yellow-300">
                LET'S BUILD TOGETHER
              </span>

              <h2 className="mt-5 text-3xl font-black sm:text-5xl md:text-6xl">
                Your Vision.
                <span className="block italic text-yellow-300">
                  Our Expertise.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
                Have an idea, a business challenge or a
                project in mind? Tell us what you need and
                we will explore the right digital solution
                for your business.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-yellow-300 px-8 py-4 font-bold text-black transition hover:bg-yellow-400"
              >
                Start Your Project
                <FiArrowUpRight size={20} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}