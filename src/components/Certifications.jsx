import { ArrowUpRight, BadgeCheck, CalendarDays } from 'lucide-react';

const certifications = [
  {
    title: 'AWS SBG Core Team Member Badge',
    issuer: 'Amazon Web Services',
    issued: 'August 2026',
    action: 'Verify credential',
    url: 'https://www.credly.com/badges/278d7626-7f51-4b12-9492-d807ddc03295/public_url',
    mark: 'aws',
  },
  {
    title: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    issued: 'October 2026',
    credential: '2288CA8687102D6F',
    action: 'Verify certification',
    url: 'https://learn.microsoft.com/api/credentials/share/en-us/AdityaSharma-4359/2288CA8687102D6F?sharingId=30628CD803FD8E19',
    mark: 'MS',
  },
];

function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">06 — CERTIFICATIONS</p>
            <h2>Proof of <span className="gradient-text">progress.</span></h2>
          </div>
          <p className="heading-note">Credentials with direct links to issuer verification.</p>
        </div>
        <div className="certification-grid">
          {certifications.map((cert) => (
            <article className="certification-card reveal" key={cert.title}>
              <div className="certification-top">
                <div className={`issuer-mark issuer-${cert.mark}`} aria-label={cert.issuer}>{cert.mark}</div>
                <BadgeCheck className="verified-mark" size={20} />
              </div>
              <p className="certification-issuer">{cert.issuer}</p>
              <h3>{cert.title}</h3>
              <p className="certification-date"><CalendarDays size={14} /> Issued {cert.issued}</p>
              {cert.credential && <p className="credential-id">Credential ID <span>{cert.credential}</span></p>}
              <a className="certification-link" href={cert.url} target="_blank" rel="noreferrer">
                {cert.action} <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
