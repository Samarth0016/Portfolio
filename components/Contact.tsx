import { SITE } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";

function Ext() {
  return (
    <svg className="ext" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 9 L9 3 M4.5 3 H9 V7.5"></path>
    </svg>
  );
}

export function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Ext />
    </a>
  );
}

export function Contact() {
  return (
    <footer className="section grid" aria-labelledby="h-contact">
      <h2 id="h-contact" className="col-label t-label">
        Contact
      </h2>
      <ul className="col-main links">
        <li>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <CopyEmail email={SITE.email} />
        </li>
        <li>
          <ExternalLink href={SITE.links.github}>GitHub</ExternalLink>
        </li>
        <li>
          <ExternalLink href={SITE.links.linkedin}>LinkedIn</ExternalLink>
        </li>
        <li>
          <ExternalLink href={SITE.links.leetcode}>LeetCode</ExternalLink>
        </li>
        {SITE.resumePdf ? (
          <li>
            {/^https?:\/\//.test(SITE.resumePdf) ? (
              <ExternalLink href={SITE.resumePdf}>Résumé (PDF)</ExternalLink>
            ) : (
              <a href={SITE.resumePdf} download="samarth-suthar-resume.pdf">
                Résumé (PDF)
              </a>
            )}
          </li>
        ) : null}
      </ul>
    </footer>
  );
}
