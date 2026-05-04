import FadeIn from "@/components/FadeIn";

function ArrowsIcon() {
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
      <path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4" />
    </svg>
  );
}

function BoltIcon() {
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
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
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

const cards = [
  {
    Icon: ArrowsIcon,
    title: "Technical Translator",
    body: "I've built the products and worked directly with customers. I can explain what a system does, why it matters, and what it would take to customize it — closing the gap between engineering and the buyer's decision.",
  },
  {
    Icon: BoltIcon,
    title: "Rapid Prototyper",
    body: "Across multiple projects I've shipped working software fast, often solo or in small teams. In a sales cycle that means I can stand up a focused demo or POC quickly without waiting on a full engineering queue.",
  },
  {
    Icon: CompassIcon,
    title: "Founder / Operator Mindset",
    body: "I've owned customer discovery, technical scoping, and go-to-market simultaneously. I understand what it takes to move an early-stage deal forward because I've been on that side of the table.",
  },
];

export default function SalesEngineeringFit() {
  return (
    <section
      id="se-fit"
      className="relative bg-[#08080f] py-24 px-6"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.05) 0%, transparent 55%)",
      }}
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <FadeIn className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Background
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why this background fits Sales Engineering
          </h2>
          <p className="mx-auto max-w-xl text-base text-gray-400 leading-relaxed">
            Three qualities that connect my technical background with
            customer-facing solution work.
          </p>
        </FadeIn>

        {/* Three cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {cards.map(({ Icon, title, body }, i) => (
            <FadeIn key={title} delay={i * 90}>
              <div className="group flex h-full flex-col rounded-xl border border-white/8 bg-white/[0.03] p-6 transition-all duration-300 hover:border-indigo-500/30 hover:bg-indigo-500/5">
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
