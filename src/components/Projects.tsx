import FadeIn from "@/components/FadeIn";

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

interface Project {
  title: string;
  subtitle: string;
  role: string;
  problem: string;
  built: string;
  stack: string[];
  href: string;
  image: string;
  gradient: string;
  accentColor: string;
}

const projects: Project[] = [
  {
    title: "Sierra Climate Tech",
    subtitle: "Sales Engineering, Customer Workflows & Web Platform",
    role: "Technical Lead",
    problem:
      "Sierra Climate Tech needed a clearer way to present highly technical HVAC products to contractors, distributors, and customers. Buyers needed to understand product capabilities, request quotes, access documentation, and eventually interact with account-based workflows such as invoices, vendor pricing, and customer-specific support.",
    built:
      "Led the digital and technical workflow side of the business by building the public-facing website, structuring product and support content, and designing quote/contact workflows around how real customers evaluate condensing units. I also planned future customer portal functionality, including account-based pricing, invoice access, quote requests, and Odoo integration to connect the website with internal operations.",
    stack: ["Next.js", "Tailwind CSS", "AWS", "NGINX", "PM2", "Odoo", "Customer Workflows", "Documentation"],
    href: "https://sierraclimatetech.com/",
    image: "/sierraPortfolio.webp",
    gradient: "from-emerald-900/60 to-slate-900",
    accentColor: "emerald",
  },
  {
    title: "AI Scout",
    subtitle: "Fullstack AI Product & Admin Workflow Platform",
    role: "Fullstack Engineer",
    problem:
      "The AI tools space was fragmented and hard to navigate. Builders and decision-makers needed a structured, reviewable directory of AI products with community trust signals.",
    built:
      "Built fullstack product workflows across the user and admin experience, including AI tool submissions, admin dashboard functionality, review displays, user dashboard sections, and database-backed UI logic. The project gave me hands-on experience turning a product idea into working frontend screens, backend routes, and data-driven workflows.",
    stack: ["React.js", "Node.js", "AWS", "Express.js", "Javascript", "MySQL", "JSON"],
    href: "https://github.com/CSC-648-SFSU/CSC-648-848-S02-Spring2025-TEAMNumber5",
    image: "/aiScoutPortfolio.webp",
    gradient: "from-blue-900/60 to-slate-900",
    accentColor: "blue",
  },
  {
    title: "MyInfluency",
    subtitle: "Analytics Dashboard & API-Connected Frontend Work",
    role: "Frontend & Fullstack Engineer (Internship)",
    problem:
      "Marketing teams needed visibility into influencer campaign performance across Facebook and Instagram but existing tools were expensive and hard to customize.",
    built:
      "Built the frontend and fullstack layer: interactive analytics dashboards, c3.js chart integrations, Facebook/Instagram API pipelines, and a Node.js backend powering real-time data views.",
    stack: ["React", "Node.js", "c3.js", "Facebook API", "Instagram API", "Git", "Jira", "Tailwind CSS"],
    href: "https://www.myinfluency.com/",
    image: "/myInfluencyPortfolio.webp",
    gradient: "from-purple-900/60 to-slate-900",
    accentColor: "purple",
  },
  {
    title: "Visense Tech",
    subtitle: "IoT Solutions, Customer Discovery & Technical Prototyping",
    role: "Co-founder",
    problem:
      "Farmers needed better visibility into field conditions, water usage, and crop-related data, but many existing monitoring tools were expensive, difficult to deploy, or not designed around the day-to-day realities of smaller agricultural operations.",
    built:
      "Worked in a founder/operator role across customer discovery, technical prototyping, and product direction. I helped build and test IoT sensor concepts for agriculture, including flow, GPS, and soil moisture sensing, while gathering feedback from farmers to understand real operational pain points. This required translating field problems into technical prototypes and explaining hardware/software tradeoffs in practical business terms.",
    stack: ["IoT Sensors", "Arduino", "Python", "Embedded Systems", "Customer Discovery", "nrf52840", "PCB Prototyping"],
    href: "https://www.visense.farm/home",
    image: "/visensePortfolio.webp",
    gradient: "from-amber-900/60 to-slate-900",
    accentColor: "amber",
  },
  {
    title: "Indfoss Refrigeration",
    subtitle: "Commercial HVAC & Refrigeration Website",
    role: "Frontend Engineer",
    problem:
      "Indfoss needed a professional online presence for its commercial HVAC and refrigeration services. The business needed to communicate emergency service, service areas, and equipment expertise while making it easy for customers to call directly from mobile or desktop.",
    built:
      "Designed and developed a phone-first marketing site for a Bay Area commercial HVAC and refrigeration company, including service sections, maintenance messaging, trust/credentials content, and mobile click-to-call CTAs. Also handled Vercel deployment, custom domain setup through Squarespace DNS, and SEO-ready page structure and metadata.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel", "Squarespace DNS", "WebP Optimization", "Responsive Design"],
    href: "https://indfossrefrigeration.com",
    image: "/indfossPortfolio.webp",
    gradient: "from-cyan-900/60 to-slate-900",
    accentColor: "cyan",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <FadeIn delay={index * 100}>
      <div className="group flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.02] transition-all duration-300 hover:border-white/15 hover:bg-white/[0.04] hover:shadow-2xl hover:shadow-black/40">
        {/* Project image */}
        <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-slate-900">
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Card body */}
        <div className="flex flex-1 flex-col p-6">
          {/* Title + role on same line, subtitle below */}
          <div className="mb-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold text-white">{project.title}</h3>
              <span className="shrink-0 text-xs text-gray-500">{project.role}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-indigo-400">
              {project.subtitle}
            </p>
          </div>

          {/* Business problem */}
          <div className="mb-4">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Business Problem
            </p>
            <p className="text-sm leading-relaxed text-gray-400">
              {project.problem}
            </p>
          </div>

          {/* What I built */}
          <div className="mb-5">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
              What I Built
            </p>
            <p className="text-sm leading-relaxed text-gray-400">
              {project.built}
            </p>
          </div>

          {/* Stack badges */}
          <div className="mb-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Link button — pushed to bottom */}
          <div className="mt-auto">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-300 transition-all duration-200 hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-indigo-200"
            >
              View Project
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative bg-[#08080f] py-28 px-6"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.06) 0%, transparent 60%)",
      }}
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <FadeIn className="mb-16 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Selected Work
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mx-auto max-w-xl text-base text-gray-400 leading-relaxed">
            Customer-facing products, AI tools platforms, and entrepreneurial
            technical execution — each one shipping real value to real users.
          </p>
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
