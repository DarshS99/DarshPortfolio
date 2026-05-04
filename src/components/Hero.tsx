function EnvelopeIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" />
    </svg>
  );
}

const outlineBtn =
  "inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-gray-200 transition-all duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white";

const solidBtn =
  "inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-900/40 transition-all duration-200 hover:bg-indigo-500 hover:shadow-indigo-800/50";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[80vh] flex-col overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #08080f 0%, #0d0d28 55%, #08080f 100%)",
      }}
    >
      {/* Ambient glow orbs */}
      <div
        className="pointer-events-none absolute -top-48 -left-48 h-[700px] w-[700px] rounded-full opacity-[0.18]"
        style={{
          background: "radial-gradient(circle, #6366f1 0%, transparent 68%)",
          filter: "blur(72px)",
          animation: "float 7s ease-in-out infinite",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 -right-32 h-[560px] w-[560px] rounded-full opacity-[0.14]"
        style={{
          background: "radial-gradient(circle, #a78bfa 0%, transparent 68%)",
          filter: "blur(72px)",
          animation: "float 9s ease-in-out infinite reverse",
        }}
        aria-hidden="true"
      />

      {/* Nav */}
      <nav className="relative z-10 mx-auto w-full max-w-6xl px-6 py-6 flex items-center justify-between">
        <span className="font-semibold tracking-tight text-white text-sm">
          Darshveer Singh
        </span>
        <div className="hidden sm:flex items-center gap-8 text-sm text-gray-400">
          <a
            href="#projects"
            className="hover:text-white transition-colors duration-200"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="hover:text-white transition-colors duration-200"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* Main content — two columns */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-6 pb-12 lg:pb-24">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">

          {/* Left column: text + CTAs */}
          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            {/* Skills badge */}
            <div
              className="mb-7 inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300"
              style={{
                animation: "fadeInUp 0.6s ease-out both",
                animationDelay: "0ms",
              }}
            >
              Frontend &bull; Fullstack &bull; Technical Sales
            </div>

            {/* Name */}
            <h1
              className="mb-5 text-5xl font-bold tracking-tight text-white sm:text-6xl"
              style={{
                animation: "fadeInUp 0.6s ease-out both",
                animationDelay: "100ms",
              }}
            >
              Darshveer Singh
            </h1>

            {/* Tagline */}
            <p
              className="mb-10 max-w-lg text-lg leading-relaxed text-gray-300"
              style={{
                animation: "fadeInUp 0.6s ease-out both",
                animationDelay: "200ms",
              }}
            >
              Software engineer and founder-operator focused on frontend,
              fullstack development, customer-facing workflows, and technical
              solutions that translate business problems into usable products.
            </p>

            {/* CTA row */}
            <div
              className="flex flex-wrap justify-center gap-3 lg:justify-start"
              style={{
                animation: "fadeInUp 0.6s ease-out both",
                animationDelay: "320ms",
              }}
            >
              <a href="mailto:darshveer.singh.bharaj@gmail.com" className={outlineBtn}>
                <EnvelopeIcon />
                Email
              </a>
              <a
                href="https://www.linkedin.com/in/darshveer-singh-875924398/"
                target="_blank"
                rel="noopener noreferrer"
                className={outlineBtn}
              >
                <LinkedInIcon />
                LinkedIn
              </a>
              <a
                href="https://github.com/DarshS99"
                target="_blank"
                rel="noopener noreferrer"
                className={outlineBtn}
              >
                <GitHubIcon />
                GitHub
              </a>
              <a
                href="RESUME_URL"
                target="_blank"
                rel="noopener noreferrer"
                className={solidBtn}
              >
                <DocumentIcon />
                Resume
              </a>
            </div>
          </div>

          {/* Right column: image placeholder */}
          <div
            className="w-full max-w-[280px] shrink-0 lg:w-[300px] lg:max-w-none"
            style={{
              animation: "fadeInUp 0.6s ease-out both",
              animationDelay: "200ms",
            }}
          >
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-950/80 to-slate-900">
              {/* Dot grid texture */}
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, rgba(99,102,241,0.35) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
                aria-hidden="true"
              />
              {/* Centre glow */}
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
                aria-hidden="true"
              >
                <div className="h-40 w-40 rounded-full bg-indigo-600/10 blur-3xl" />
              </div>
              {/* Person icon */}
              <div className="absolute inset-0 flex items-center justify-center text-indigo-400/25">
                <UserIcon />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll hint */}
      <div
        className="relative z-10 flex justify-center pb-8 text-gray-600"
        style={{ animation: "float 3s ease-in-out infinite" }}
      >
        <a
          href="#projects"
          className="hover:text-gray-400 transition-colors"
          aria-label="Scroll to next section"
        >
          <ChevronDownIcon />
        </a>
      </div>
    </section>
  );
}
