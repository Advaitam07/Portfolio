import { ArrowUpRight, BriefcaseBusiness, CalendarDays } from 'lucide-react';

const roles = [
  {
    role: 'Internship Delegate',
    organization: 'SKILLsFLICK',
    period: 'July 2026 – Present',
    note: 'Student outreach, communication, engagement initiatives, and learning opportunities',
    current: true,
  },
  {
    role: 'Software Development Intern',
    organization: 'ASAKO',
    period: 'October 2026 – Present',
    note: 'Software Development · Full-Stack Development',
    current: true,
  },
  {
    role: 'Domain Team Member',
    organization: 'Google Developer Groups On Campus, PRMIT&R',
    period: 'October 2026 – Present',
    note: 'Technical community and domain activities',
    current: true,
  },
  {
    role: 'Campus Ambassador',
    organization: 'TATA SONS LIMITED',
    period: 'August 2026 – November 2026',
    note: 'Selected for the Tata Imagination Challenge 2026',
  },
  {
    role: 'Information Technology Lead',
    organization: 'AWS Student Builder Groups, PRMIT&R',
    period: 'November 2025 – Present',
    note: 'Networking, cloud computing, technical activities, and student community initiatives',
    current: true,
  },
];

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">04 — EXPERIENCE</p>
            <h2>Growing through <span className="gradient-text">community.</span></h2>
          </div>
          <p className="heading-note">Student roles, technical communities, and opportunities to contribute.</p>
        </div>
        <div className="experience-list">
          {roles.map((item) => (
            <article className="experience-item reveal" key={`${item.organization}-${item.role}`}>
              <div className="experience-marker"><BriefcaseBusiness size={17} /></div>
              <div className="experience-main">
                <div className="experience-title-row">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="experience-org">{item.organization}</p>
                  </div>
                  {item.current && <span className="current-label"><span /> CURRENT</span>}
                </div>
                <p className="experience-note">{item.note}</p>
                <p className="experience-date"><CalendarDays size={14} /> {item.period}</p>
              </div>
            </article>
          ))}
        </div>
        <a className="text-link experience-link" href="#leadership">Community &amp; achievements <ArrowUpRight size={15} /></a>
      </div>
    </section>
  );
}

export default Experience;
