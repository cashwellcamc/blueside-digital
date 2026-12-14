import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo';
import './AboutPage.css';

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const EXPERIENCE = [
  {
    id: 'blueside',
    period: '2026 – Present',
    dateTime: '2026',
    role: 'Senior Full-Stack Developer & Consultant',
    org: 'Blueside Digital',
    location: 'Remote',
    stack: 'React · Sanity CMS · Vite · WCAG 2.1 AA · Section 504/508',
    bullets: [
      'Conducted comprehensive WCAG 2.1 AA digital accessibility audits across 20+ independent healthcare practice websites ahead of HHS Section 504 enforcement deadlines, identifying critical screen reader, form labeling, and contrast failures to drive remediation strategies.',
      'Earned the DHS Trusted Tester for Web certification (July 2026), applying federal accessibility testing methodologies to help healthcare and regulated sector clients meet strict government compliance standards.',
      'Architected and built the agency\'s digital platform using a high-performance stack powered by React and Sanity Headless CMS, optimizing content delivery, accessibility, and modern component architecture.',
    ],
  },
  {
    id: 'lifenet',
    period: '2025 – 2026',
    dateTime: '2025',
    role: 'Web Platforms Lead',
    org: 'LifeNet Health',
    location: 'Richmond, Virginia · Hybrid',
    stack: 'Drupal · Payload CMS · PHP · OneTrust · REST APIs',
    bullets: [
      'Modernized and optimized a portfolio of 11 enterprise Drupal web properties — including mission-critical, patient- and surgeon-facing logistics portals — while serving as IT governance lead for marketing stakeholders.',
      'Led a vendor development team while staying hands-on with system architecture, bug resolution, and feature delivery, establishing performance tracking systems to hold teams accountable.',
      'Digitized legacy, phone-based medical supply ordering workflows into secure, authenticated Drupal web forms integrated with USPS, FedEx, Airspace, and Markel APIs to automate time-critical healthcare supply shipping.',
      'Implemented OneTrust cookie consent and privacy management across all 11 web properties to ensure regional data compliance and privacy enforcement.',
      'Launched a new corporate marketing site on Drupal while retiring legacy e-commerce infrastructure, consolidating web property overhead and improving overall ecosystem performance.',
      'Optimized site load speeds, systematically resolved accumulated technical debt, and enhanced CRM integrations and reporting tools supporting clinical, marketing, and operational stakeholders.',
      'Rebuilt corporate Drupal CMS web property successfully with headless Payload CMS.',
    ],
  },
  {
    id: 'mna',
    period: '2021 – 2025',
    dateTime: '2021',
    role: 'Sr. Web Developer',
    org: 'minds + assembly',
    location: 'New York, New York · Remote',
    stack: 'React · TypeScript · AEM · WordPress · Drupal · Veeva CLM · GraphQL · Node.js',
    bullets: [
      'Shipped 30+ MLR-compliant digital assets annually including HCP websites, Veeva CLM iPad presentations, iRep modules, and interactive sales tools, achieving zero regulatory violations across strict pharmaceutical compliance reviews.',
      'Architected full-stack solutions across enterprise CMS platforms including Adobe Experience Manager (AEM), WordPress, Drupal, and Strapi, serving HCP audiences and supporting multi-million dollar pharmaceutical marketing campaigns.',
      'Developed Veeva CLM presentations and touchscreen kiosk interfaces enabling pharmaceutical sales representatives to deliver compliant, data-driven conversations with prescribers.',
      'Built responsive React/TypeScript applications with GraphQL APIs and Node.js backends, implementing optimized data caching strategies and component architecture patterns for high-performance user experiences.',
      'Collaborated with medical/legal/regulatory (MLR) teams throughout development lifecycle to ensure all digital assets met FDA promotional guidelines, medical accuracy standards, and pharmaceutical industry compliance requirements.',
      'Maintained rapid iteration cycles in a fast-paced agency environment, managing evolving project requirements and tight deadlines while ensuring code quality through Git version control and peer review.',
    ],
  },
  {
    id: 'hgov',
    period: '2017 – 2021',
    dateTime: '2017',
    role: 'Healthcare & Government Software Developer',
    org: 'Virginia',
    companies: [
      {
        id: 'crown',
        role: 'Computer Scientist II',
        org: 'Crown Consulting, Inc.',
        period: 'Oct 2019 – Mar 2021',
        dateTime: '2019-10',
        location: 'Arlington, Virginia · Hybrid',
        stack: 'JavaScript ES6+ · PHP (Slim) · Oracle SQL · ArcGIS · Kendo UI',
        bullets: [
          'Developed six production features for an aviation safety platform used by FAA stakeholders nationwide, implementing object-oriented JavaScript (ES6+) integrated with Kendo UI, PHP (Slim Framework), Oracle SQL, and ArcGIS JavaScript APIs.',
          'Integrated ESRI geospatial services delivering advanced mapping and location-based functionality for flight operations analysis, airport safety assessments, and airspace management.',
          'Led full feature lifecycle from technical design through deployment within an Agile framework, collaborating with DBAs, QA engineers, system analysts, and government stakeholders.',
          'Ensured Section 508 accessibility compliance and federal security standards for all implementations.',
          'Utilized Git and DevOps pipelines to deliver reliable releases supporting time-sensitive federal aviation operations.',
        ],
      },
      {
        id: 'sentara',
        role: 'Web Developer III',
        org: 'Sentara Health',
        period: '2018 – 2019',
        dateTime: '2018',
        location: 'Richmond, Virginia · On-site',
        stack: 'WordPress · PHP · LAMP · Python · Selenium · Node.js',
        bullets: [
          'Architected a custom WordPress solution replacing a proprietary Drupal vendor platform, reducing annual operational costs 40% (saving $120K+) while improving site performance 35%.',
          'Developed a HIPAA-compliant ZIP code-based plan finder tool enabling 50,000+ Medicaid patients annually to identify eligible healthcare coverage with sub-2-second response times.',
          'Hardened the security posture of the enterprise WordPress environment on LAMP stack, implementing SSL/TLS encryption, security headers, and automated vulnerability scanning for applications handling PHI.',
          'Maintained "Find a Doctor" platform serving 100,000+ monthly users across a multi-state hospital network.',
          'Automated repetitive healthcare data workflows using Python, Selenium, and Node.js, reducing manual processing time 80% for plan enrollment and form processing tasks.',
        ],
      },
      {
        id: 'carney',
        role: 'Software Engineer',
        org: 'Team Carney, Inc.',
        period: 'Feb 2017 – Dec 2017',
        dateTime: '2017-02',
        location: 'Alexandria, Virginia · On-site',
        stack: 'JavaScript · XML · SQL · Adobe · SCORM',
        bullets: [
          'Ensured Section 508 compliance for all builds and LMS integrations using screen readers and accessibility testing tools.',
          'Developed SCORM-compliant learning modules with interactive elements and assessments.',
          'Collaborated with instructional designers to translate learning objectives into technical requirements.',
          'Obtained Secret Security Clearance; participated in government client meetings and provided technical consultation on e-learning best practices.',
        ],
      },
    ],
  },
  {
    id: 'mktg',
    period: '2011 – 2017',
    dateTime: '2011',
    role: 'Front-End Web Developer',
    org: 'Marketing · Advertising · Publishing & Pharma',
    companies: [
      {
        id: 'gsw',
        role: 'Front-End Web Developer',
        org: 'GSW, powered by Syneos Health',
        period: '2016',
        dateTime: '2016',
        location: 'Manhattan, New York · Hybrid',
        stack: 'HTML5 · CSS3 · JavaScript',
        bullets: [
          'Provided front-end development services for a pharmaceutical agency client with strict regulatory compliance requirements.',
          'Developed responsive websites and interactive content for pharmaceutical marketing campaigns.',
          'Ensured all deliverables met industry-specific guidelines and regulatory standards.',
        ],
      },
      {
        id: 'fly',
        role: 'Front-End Web Developer',
        org: 'Fly Communications',
        period: '2015 – 2016',
        dateTime: '2015',
        location: 'Manhattan, New York · On-site',
        stack: 'HTML5 · CSS3 · JavaScript · PHP · Git',
        bullets: [
          'Developed responsive websites, web applications, and email campaigns using HTML5, CSS3, JavaScript, and PHP.',
          'Managed projects with Git version control and Bitbucket for collaborative development.',
          'Integrated third-party APIs and optimized cross-platform compatibility across desktop, tablet, and mobile devices.',
          'Collaborated with designers on pixel-perfect front-end interfaces; conducted performance optimization and cross-browser testing.',
        ],
      },
      {
        id: 'aquent',
        role: 'Full Stack Web Developer',
        org: 'Aquent',
        period: '2013 – 2015',
        dateTime: '2013',
        location: 'Los Angeles, California · On-site',
        stack: 'PHP · MySQL · JavaScript · D3.js · WordPress · .NET · jQuery',
        bullets: [
          'Developed a custom, mobile-first CMS for Toyota using PHP, MySQL, JavaScript, and D3.js for data visualization.',
          'Built custom WordPress themes and plugins; implemented responsive design and optimized performance for high-traffic enterprise environments.',
          'Created interactive dashboards and reporting tools using D3.js for data-driven decision making.',
          'Built e-commerce websites using the .NET framework with jQuery/AJAX; implemented A/B testing via Optimizely to improve conversion rates.',
          'Integrated payment gateways and third-party APIs; collaborated with marketing teams to implement analytics tracking.',
        ],
      },
      {
        id: 'juice',
        role: 'Front-End Web Developer',
        org: 'JUICE Pharma Worldwide',
        period: 'Jun 2012 – Dec 2012',
        dateTime: '2012-06',
        location: 'Manhattan, New York · On-site',
        stack: 'HTML · CSS · JavaScript',
        bullets: [
          'Developed compliant marketing materials and promotional websites adhering to pharmaceutical industry regulations.',
          'Implemented responsive design patterns and cross-browser compatibility.',
          'Collaborated with copywriters and designers to create engaging, regulation-compliant user experiences.',
        ],
      },
      {
        id: 'prh',
        role: 'Web Producer',
        org: 'Penguin Random House',
        period: '2011 – 2012',
        dateTime: '2011',
        location: 'Manhattan, New York · On-site',
        stack: 'JavaScript · HTML · CSS · WordPress · Google Analytics',
        bullets: [
          'Developed and maintained high-traffic web properties for Crown Publishing Group and Random House, Inc.',
          'Implemented Google Analytics tracking and generated performance reports for stakeholder review.',
          'Created landing pages, promotional websites, and WordPress sites using JavaScript, HTML, and CSS3.',
          'Managed HTML email campaigns for book launches and author promotions; optimized performance during traffic spikes.',
        ],
      },
    ],
  },
  {
    id: 'smoking',
    period: '2012 – 2013',
    dateTime: '2012',
    role: 'Writer',
    org: 'Smoking Designers',
    location: 'Science and Technology',
    stack: null,
    bullets: [
      'Wrote popular articles on Responsive Web Design during its initial inception.',
    ],
  },
];

const CERTS = [
  {
    id: 'tt',
    name: 'Trusted Tester for Web Certification v5',
    issuer: 'U.S. Department of Homeland Security',
    credential: 'Credential ID TT-2607-09343',
    issued: 'Jul 2026',
    issuedDateTime: '2026-07',
    status: null,
  },
  {
    id: 'veeva',
    name: 'Veeva Technical Certified',
    issuer: null,
    credential: null,
    issued: null,
    issuedDateTime: null,
    status: 'former',
  },
];

const EDUCATION = [
  {
    id: 'ms',
    degree: 'Master of Science in Information Systems',
    specialization: 'Enterprise Application Development',
    school: 'Aspen University',
    year: '2021',
    yearDateTime: '2021',
  },
  {
    id: 'bs',
    degree: 'Bachelor of Science in Information Systems',
    specialization: 'Web Technologies',
    school: 'Bellevue University',
    year: '2018',
    yearDateTime: '2018',
  },
  {
    id: 'aas',
    degree: 'Associate of Applied Science — Information System Technology',
    specialization: 'Internet Application Development · Minor: Web Design',
    school: 'J. Sargeant Reynolds Community College',
    year: '2011',
    yearDateTime: '2011',
  },
];

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

const BULLETS_SHOWN = 3;

const GradCapIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" fill="#C9A227"/>
    <path d="M5 13.18V17L12 21l7-3.82v-3.82L12 17l-7-3.82z" fill="#C9A227" fillOpacity="0.75"/>
  </svg>
);

const CertBadgeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.5"/>
    <path d="M8.5 12l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

function BulletList({ bullets, id }) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = bullets.length > BULLETS_SHOWN;
  const extraId = `extra-${id}`;

  return (
    <>
      <ul className="tl-bullets">
        {bullets.slice(0, BULLETS_SHOWN).map((b, j) => <li key={j}>{b}</li>)}
      </ul>
      {hasMore && (
        <>
          <div
            className={`tl-extra${expanded ? ' tl-extra--open' : ''}`}
            id={extraId}
            aria-hidden={!expanded}
          >
            <div className="tl-extra-inner">
              <ul className="tl-bullets tl-bullets--extra">
                {bullets.slice(BULLETS_SHOWN).map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          </div>
          <button
            className="tl-show-more"
            onClick={() => setExpanded(e => !e)}
            aria-expanded={expanded}
            aria-controls={extraId}
          >
            {expanded ? 'Show less' : `Show ${bullets.length - BULLETS_SHOWN} more`}
          </button>
        </>
      )}
    </>
  );
}

function CompanyCard({ company }) {
  return (
    <div className="tl-company">
      <div className="tl-company-header">
        <p className="tl-company-role">{company.role}</p>
        <p className="tl-company-org">{company.org}</p>
        <div className="tl-company-meta">
          {company.period && (
            <time className="tl-company-period" dateTime={company.dateTime}>
              {company.period}
            </time>
          )}
          {company.location && (
            <span className="tl-company-location">{company.location}</span>
          )}
        </div>
      </div>
      {company.bullets?.length > 0 && (
        <BulletList bullets={company.bullets} id={company.id} />
      )}
      {company.stack && <p className="tl-stack">{company.stack}</p>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About | Blueside Digital';
    return () => { document.title = 'Blueside Digital | WCAG & ADA Accessibility Consulting'; };
  }, []);

  return (
    <div className="about-shell">
      <header className="blog-header">
        <Link to="/" className="blog-back">&#8592; Back</Link>
        <div className="blog-header-brand">
          <BrandLogo small />
          <span className="blog-header-divider" aria-hidden="true" />
          {/* p instead of h1 — the page h1 is the name below */}
          <p className="blog-header-title">About</p>
        </div>
      </header>

      <main className="about-main">
        <div className="about-intro">
          <h1 className="about-intro-name">Cameron Cashwell</h1>
          <p className="about-intro-bio">
            13+ years of hands-on digital work building, leading, and auditing web platforms
            across healthcare, pharma, federal government, and advertising. DHS Trusted Tester
            certified. Independent consultant through Blueside Digital since 2026.
          </p>
          <a
            href="/cameron-cashwell-resume.pdf"
            className="about-resume-link"
            download
          >
            Download résumé (PDF)
          </a>
        </div>

        <section className="about-section" aria-labelledby="exp-heading">
          <h2 id="exp-heading" className="about-section-title">Experience</h2>
          <ol className="tl-list">
            {EXPERIENCE.map(entry => (
              <li key={entry.id} className="tl-entry">
                <div className="tl-rail">
                  <time className="tl-period" dateTime={entry.dateTime}>{entry.period}</time>
                </div>
                <div className="tl-card">
                  <div className="tl-card-header">
                    <span className="tl-role">{entry.role}</span>
                    <span className="tl-org">{entry.org}</span>
                    {entry.location && <span className="tl-location">{entry.location}</span>}
                  </div>

                  {entry.bullets?.length > 0 && (
                    <BulletList bullets={entry.bullets} id={entry.id} />
                  )}
                  {entry.stack && <p className="tl-stack">{entry.stack}</p>}

                  {entry.companies?.length > 0 && (
                    <ul className="tl-companies">
                      {entry.companies.map(c => (
                        <li key={c.id}>
                          <CompanyCard company={c} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-section about-section--certs" aria-labelledby="certs-heading">
          <h2 id="certs-heading" className="about-section-title">Education &amp; Certifications</h2>
          <ul className="certs-list">
            {EDUCATION.map(e => (
              <li key={e.id} className="cert-row cert-row--edu">
                <span className="cert-badge cert-badge--edu" aria-hidden="true">
                  <GradCapIcon />
                </span>
                <div className="cert-info">
                  <span className="cert-name">{e.degree}</span>
                  {e.specialization && (
                    <span className="cert-specialization">{e.specialization}</span>
                  )}
                  <span className="cert-meta">
                    {e.school} &middot; <time dateTime={e.yearDateTime}>{e.year}</time>
                  </span>
                </div>
              </li>
            ))}
            {CERTS.map(c => (
              <li key={c.id} className="cert-row">
                <span className="cert-badge cert-badge--cert" aria-hidden="true">
                  <CertBadgeIcon />
                </span>
                <div className="cert-info">
                  <span className="cert-name">
                    {c.name}
                    {c.status === 'former' && (
                      <span className="cert-status"> (former)</span>
                    )}
                  </span>
                  {c.issuer && (
                    <span className="cert-meta">
                      {c.issuer}
                      {c.credential && <> &middot; {c.credential}</>}
                      {c.issued && (
                        <> &middot; <time dateTime={c.issuedDateTime}>{c.issued}</time></>
                      )}
                    </span>
                  )}
                </div>
              </li>
            ))}
            <li className="cert-row">
              <span className="cert-badge cert-badge--cert" aria-hidden="true">
                <CertBadgeIcon />
              </span>
              <div className="cert-info">
                <span className="cert-name">Former Security Clearances</span>
                <span className="cert-meta">Secret &amp; Public Trust &middot; Inactive</span>
              </div>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
