import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo';
import './PortfolioPage.css';

const WORK_ITEMS = [
  {
    type: 'Project',
    title: 'Traceable Clinical Summary',
    tags: ['React', 'TypeScript', 'Vercel', 'Google Gemini', 'WCAG 2.1 AA', 'Playwright', 'Vitest', 'GitHub Actions', 'Healthcare'],
    thumb: 'https://raw.githubusercontent.com/cashwellcamc/traceable-clinical-summary/main/docs/screenshot.png?v=2',
    thumbAlt: 'Traceable Clinical Summary — interactive citation UI for AI-generated clinical summaries',
    sections: [
      {
        label: 'What It Is',
        body: 'A full-stack prototype demonstrating a UI pattern for presenting AI-generated clinical summaries in a way that is traceable, verifiable, and accessible. The core problem it solves is trust: when an AI model synthesizes a patient\'s medical history, every claim needs a path back to the source document that supports it. The app renders an AI-generated summary where each factual statement carries an inline citation that, when clicked, expands the exact source excerpt — progress notes, discharge summaries, echocardiograms, medication reconciliations. A clinician can read the output, verify every sentence against its source record, and formally mark the summary as reviewed with name and timestamp logged.',
      },
      {
        label: 'What Was Built',
        body: 'The frontend is React with TypeScript, deployed to GitHub Pages. The AI layer is a Vercel serverless function that calls Google Gemini and returns structured JSON with citation IDs — the API key lives server-side and never touches the browser bundle. The model is prompted to return every factual claim as a cited segment with a sourceId that resolves to one of the provided source documents. A build-time Vitest test enforces citation integrity — the deploy fails if any citation references a nonexistent source or any source goes uncited.',
      },
      {
        label: 'How It Was Hardened',
        body: 'All references to real healthcare organizations were replaced with fictional stand-ins. The app was brought to WCAG 2.1 AA compliance: contrast ratios were corrected, a semantic violation on interactive buttons was fixed, a live announcement region was added for screen reader users, and the layout was verified to reflow at 320px and respect reduced-motion preferences. Seven Playwright tests cover axe accessibility across three page states and full keyboard operability of every interactive element. Both test suites are wired into the GitHub Actions deploy pipeline — nothing ships if a test fails.',
      },
    ],
    links: [
      { label: 'Live Demo', href: 'https://cashwellcamc.github.io/traceable-clinical-summary', external: true },
      { label: 'View Repo', href: 'https://github.com/cashwellcamc/traceable-clinical-summary', external: true, ghost: true },
    ],
  },
  {
    type: 'Case Study',
    title: 'Independent Healthcare Practice ADA Accessibility Audit',
    meta: 'Healthcare & ADA Compliance · April – May 2026',
    tags: ['WCAG 2.1 AA', 'Section 504', 'Healthcare', 'ADA Compliance', 'Accessibility Audit'],
    sections: [
      {
        label: 'Overview',
        body: 'A WCAG 2.1 AA accessibility audit across more than 20 independent healthcare practice websites. Findings revealed an average AIM score of 4.5 out of 10, with critical failures in screen reader compatibility, form labeling, contrast, and keyboard navigation — all ahead of the HHS Section 504 enforcement deadline.',
      },
    ],
    links: [
      { label: '📄 View PDF', href: '/doc/blueside-case-study.pdf', external: true, ghost: true },
      { label: '⇓ Download Full Case Study (.docx)', href: '/doc/blueside-case-study-full.docx', download: true },
    ],
  },
];

export default function WorkPage() {
  useEffect(() => {
    document.title = 'Work | Blueside Digital';
    return () => { document.title = 'Blueside Digital | WCAG & ADA Accessibility Consulting'; };
  }, []);

  return (
    <div className="pf-shell">
      <header className="blog-header">
        <Link to="/" className="blog-back">&#8592; Back</Link>
        <div className="blog-header-brand">
          <BrandLogo small />
          <span className="blog-header-divider" aria-hidden="true" />
          <h1 className="blog-header-title">Work</h1>
        </div>
      </header>

      <main className="pf-main">
        <div className="work-list">
          {WORK_ITEMS.map(({ type, title, meta, tags, thumb, thumbAlt, sections, links }) => (
            <article key={title} className="pf-card">
              <div className="work-type-badge">{type}</div>

              <h2 className="pf-card-title">{title}</h2>

              {meta && (
                <div className="pf-tags" style={{ paddingTop: '0.2rem' }}>
                  <span className="pf-tag">{meta}</span>
                </div>
              )}

              {thumb && (
                <div className="pf-thumb" role="img" aria-label={thumbAlt}>
                  <img src={thumb} alt={thumbAlt} decoding="async" />
                </div>
              )}

              {tags && (
                <div className="pf-tags">
                  {tags.map(t => <span key={t} className="pf-tag">{t}</span>)}
                </div>
              )}

              {sections.map(({ label, body }) => (
                <div key={label} className="pf-section">
                  <h3 className="pf-section-label">{label}</h3>
                  <p className="pf-section-body">{body}</p>
                </div>
              ))}

              {links && (
                <div className="pf-actions">
                  {links.map(({ label, href, external, ghost, download }) => (
                    <a
                      key={label}
                      className={`pf-link${ghost ? ' pf-link--ghost' : ''}`}
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      {...(download ? { download: true } : {})}
                      aria-label={`${label}${external ? ' (opens in new tab)' : ''}`}
                    >
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
