import FadeIn from "@/components/FadeIn";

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

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#08080f] py-28 px-6"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 50% 100%, rgba(99,102,241,0.08) 0%, transparent 60%)",
      }}
    >
      <div className="mx-auto max-w-2xl text-center">
        <FadeIn>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Get In Touch
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mb-10 text-base leading-relaxed text-gray-400">
            I&apos;m interested in roles where technical depth, customer empathy,
            and rapid prototyping all matter. If this background aligns with
            your team, I&apos;d love to connect.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:darshveer.singh.bharaj@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-900/40 transition-all duration-200 hover:bg-indigo-500"
            >
              <EnvelopeIcon />
              Send an Email
            </a>
            <a
              href="https://www.linkedin.com/in/darshveer-singh-875924398/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-gray-200 transition-all duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
            <a
              href="https://github.com/DarshS99"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-gray-200 transition-all duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <GitHubIcon />
              GitHub
            </a>
          </div>
        </FadeIn>

        {/* Footer */}
        <FadeIn delay={200} className="mt-20 border-t border-white/8 pt-8">
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} Darshveer Singh
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
