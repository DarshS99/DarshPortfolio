import { Arrow, ExternalLink, email, github, linkedIn } from "@/components/Links";

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <div className="contact-body">
          <div>
            <p className="eyebrow">San Jose, California</p>
            <h2>Let’s talk.</h2>
            <p className="contact-copy">
              I’m interested in sales and applications engineering roles in
              robotics, industrial automation, refrigeration, and IoT.
            </p>
          </div>
          <div className="contact-links">
            <a href={`mailto:${email}`} className="text-link">{email} <Arrow /></a>
            <div className="flex gap-6">
              <ExternalLink href={linkedIn}>LinkedIn</ExternalLink>
              <ExternalLink href={github}>GitHub</ExternalLink>
            </div>
          </div>
        </div>
        <div className="footer-line">
          <span>© {new Date().getFullYear()} Darshveer Singh</span>
          <a href="#hero">Back to top <Arrow direction="up" /></a>
        </div>
      </div>
    </footer>
  );
}
