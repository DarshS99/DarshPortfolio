import Image from "next/image";
import { Arrow, ExternalLink, linkedIn } from "@/components/Links";

export default function Hero() {
  return (
    <header id="hero" className="hero">
      <a className="skip-link" href="#work">Skip to work</a>
      <nav aria-label="Main" className="wrap masthead">
        <a href="#hero" className="identity">
          <Image src="/darshveer-headshot.webp" width={48} height={48} alt="" loading="eager" />
          <span>
            <strong>Darshveer Singh</strong>
            <span>San Jose, CA</span>
          </span>
        </a>
        <div className="nav-links">
          <a href="#projects">Work</a>
          <a href="#erp" className="hidden sm:inline">ERP case study</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      <div className="wrap hero-body">
        <div className="hero-intro">
          <p className="eyebrow">Sales &amp; applications engineering</p>
          <h1>I help design the<br />equipment I sell<span>.</span></h1>
          <p className="intro-copy">
            As <strong>Head of Engineering at Sierra Climate Technologies</strong>,
            I lead a team of four and work with contractors to select, configure,
            and price commercial refrigeration units.
          </p>
          <div className="actions">
            <a href="#projects" className="button primary">View my work <Arrow direction="down" /></a>
            <ExternalLink href={linkedIn} className="button secondary">LinkedIn</ExternalLink>
          </div>
        </div>
        <div className="drawing">
          <Image src="/sierra-blueprint.png" alt="Blueprint illustration of a commercial refrigeration condensing unit"
            width={2172} height={724} sizes="(max-width: 760px) 220vw, (max-width: 1240px) 126vw, 1500px"
            fetchPriority="high" loading="eager" />
        </div>
      </div>
    </header>
  );
}
