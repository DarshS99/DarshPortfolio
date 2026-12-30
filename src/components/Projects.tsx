import Image from "next/image";
import { ExternalLink } from "@/components/Links";

const featured = [
  {
    company: "Sierra Climate Technologies",
    role: "Head of Engineering",
    image: "/sierra-unit.webp",
    alt: "Sierra condensing unit with its enclosure, service valves, and protective grille",
    width: 2000,
    height: 1125,
    url: "https://sierraclimatetech.com/",
    link: "Visit Sierra",
    headline: "Commercial refrigeration",
    intro: "I coordinate design work across roughly 22 condensing unit configurations. I’ve helped close 100 sales by demonstrating equipment, preparing quotes, and negotiating prices.",
    more: "Design, pricing & UL review",
    notes: [
      ["Equipment design", "I create the wiring diagrams and equipment layouts and supervise the 3D CAD work. I coordinated changes to the schematics and enclosures in response to feedback from UL engineers."],
      ["UL submission", "I led six months of preparation for UL 60335-2-89 certification, worked directly with UL engineers, and submitted the technical documentation and units for verification."],
      ["Pricing and demonstrations", "I use component costs and overhead to check margins for each configuration and compare our pricing with competing equipment. At AHR Expo 2026 in Las Vegas, I demonstrated our units to prospective customers."],
    ],
  },
  {
    company: "Visense Tech",
    role: "Lead Engineer / Sales Engineer",
    image: "/visensePortfolio.webp",
    alt: "Visense circuit boards for wireless field sensors",
    width: 1222,
    height: 675,
    url: "https://www.visense.farm/home",
    link: "Visit Visense",
    headline: "Wireless irrigation sensors",
    intro: "I worked with farmers to identify which field conditions shaped their irrigation decisions. I field-tested wireless sensors and built a test tool that cut manual QA time by 50%.",
    more: "Field trials & sensor testing",
    notes: [
      ["From interviews to prototypes", "I translated farmers’ feedback into sensor requirements and tested wireless prototypes built around Nordic nRF52840 microcontrollers and Bluetooth Low Energy."],
      ["Validation", "I checked calibration and signal integrity against reference instruments. My Python tool automated data collection and testing across development boards and custom circuit boards."],
      ["Irrigation decisions", "I combined field readings with environmental data from government sources to recommend irrigation schedules. I also led a distributed team through three major releases in under six months."],
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="wrap work-section" aria-labelledby="work-title">
      <h2 id="work-title" className="section-title">Selected work</h2>
      <div className="case-grid grid items-start gap-7 md:grid-cols-2">
        {featured.map((project) => (
          <article className="case" key={project.company}>
            <div className="case-photo">
              <Image src={project.image} alt={project.alt} width={project.width} height={project.height}
                sizes="(max-width: 767px) 94vw, (max-width: 1230px) 46vw, 550px" />
            </div>
            <div className="case-body">
              <p className="case-byline">
                <strong>{project.company}</strong>
                <span>{project.role}</span>
              </p>
              <h3>{project.headline}</h3>
              <p className="summary">{project.intro}</p>
              <details className="disclosure">
                <summary>{project.more}</summary>
                <div className="case-notes">
                  {project.notes.map(([title, description]) => (
                    <section key={title}>
                      <h4>{title}</h4>
                      <p>{description}</p>
                    </section>
                  ))}
                  <ExternalLink href={project.url}>{project.link}</ExternalLink>
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const other = [
  {
    title: "Indfoss Refrigeration",
    image: "/indfossPortfolio.webp",
    href: "https://www.indfossrefrigeration.com/",
    body: "I designed a mobile site that helps Bay Area businesses check service coverage and call for emergency HVAC and refrigeration repairs.",
  },
  {
    title: "MyInfluency",
    image: "/myInfluencyPortfolio.webp",
    href: "https://www.myinfluency.com/",
    body: "I built social media analytics dashboards and rewrote database queries to cut load times on contract pages by up to 80%.",
  },
  {
    title: "AI Scout",
    image: "/aiScoutPortfolio.webp",
    body: "For a university team project, I built the submission and review tools for an AI product directory, along with its admin dashboard.",
  },
];

export function OtherProjects() {
  return (
    <section className="wrap other-work" aria-labelledby="other-heading">
      <h2 id="other-heading" className="section-title">Other projects</h2>
      <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
        {other.map((project) => (
          <article key={project.title}>
            <Image src={project.image} alt="" width={1200} height={675}
              className="aspect-video w-full rounded-lg object-cover object-top"
              sizes="(max-width: 639px) 92vw, (max-width: 1230px) 30vw, 360px" />
            <h3>{project.href ? <ExternalLink href={project.href}>{project.title}</ExternalLink> : project.title}</h3>
            <p>{project.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
