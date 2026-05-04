import FadeIn from "@/components/FadeIn";

function MonitorIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

function CpuIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2" />
    </svg>
  );
}

function BarChartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="12" y1="20" x2="12" y2="10" />
      <line x1="18" y1="20" x2="18" y2="4" />
      <line x1="6" y1="20" x2="6" y2="16" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}

const reasons = [
  {
    Icon: MonitorIcon,
    title: "Customer-Facing Technical Work",
    body: "Built Sierra Climate Tech's public website end-to-end — quote request flows, contact workflows, and AWS deployment. Real business utility shipped to real users, with a customer portal roadmap already in motion.",
  },
  {
    Icon: CpuIcon,
    title: "AI Tools Platform Experience",
    body: "Led fullstack development of AI Scout: user and admin dashboards, review flows, tool submission pipelines, and a database-backed product — the exact kind of AI-adjacent tooling Daemo operates in.",
  },
  {
    Icon: BarChartIcon,
    title: "Analytics & GTM Instrumentation",
    body: "Shipped analytics dashboards at MyInfluency integrating Facebook and Instagram API data with interactive c3.js visualizations — tooling that directly drives GTM and campaign decisions.",
  },
  {
    Icon: CompassIcon,
    title: "Early-Stage Operator Mindset",
    body: "Co-founded Visense Tech, doing hands-on customer discovery with farmers, iterating on IoT sensor prototypes, and making technical product decisions under real startup constraints.",
  },
];

export default function WhyDaemo() {
  return (
    <section
      id="why-daemo"
      className="relative bg-[#08080f] py-28 px-6"
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <FadeIn className="mb-16 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-indigo-400">
            About This Role
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why this fits Daemo
          </h2>
          <p className="mx-auto max-w-xl text-base text-gray-400 leading-relaxed">
            The intersection of GTM execution and technical depth — I&apos;ve shipped
            both sides and understand how they connect.
          </p>
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {reasons.map(({ Icon, title, body }, i) => (
            <FadeIn key={title} delay={i * 80}>
              <div className="group rounded-xl border border-white/8 bg-white/[0.03] p-6 transition-all duration-300 hover:border-indigo-500/30 hover:bg-indigo-500/5">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400 transition-colors group-hover:bg-indigo-500/25 group-hover:text-indigo-300">
                  <Icon />
                </div>
                <h3 className="mb-2 font-semibold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
