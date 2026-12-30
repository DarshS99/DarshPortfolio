export const email = "darshveer.singh.bharaj@gmail.com";
export const linkedIn = "https://www.linkedin.com/in/darshveer-singh-875924398/";
export const github = "https://github.com/DarshS99";

export function Arrow({ direction = "out" }: { direction?: "down" | "out" | "up" }) {
  const path = {
    out: "M4 16 16 4M5 4h11v11",
    down: "M10 2v15M3.5 10.5 10 17l6.5-6.5",
    up: "M10 18V3M3.5 9.5 10 3l6.5 6.5",
  };

  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path[direction]} />
    </svg>
  );
}

export function ExternalLink({ href, children, className = "text-link" }: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children} <Arrow />
    </a>
  );
}
