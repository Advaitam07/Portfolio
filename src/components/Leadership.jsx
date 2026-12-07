import { Award, Code2, UsersRound } from 'lucide-react';

const highlights = [
  {
    icon: UsersRound,
    title: 'AWS Student Builder Groups',
    detail: 'Information Technology Lead at PRMIT&R; supporting cloud learning and student community initiatives.',
    label: 'LEADERSHIP',
  },
  {
    icon: Award,
    title: 'AWS SBG Core Team Member',
    detail: 'Core Team Member badge issued by Amazon Web Services.',
    label: 'RECOGNITION',
  },
  {
    icon: UsersRound,
    title: 'Campus & developer communities',
    detail: 'Tata Imagination Challenge 2026 Campus Ambassador and GDG On Campus domain team member.',
    label: 'COMMUNITY',
  },
  {
    icon: Code2,
    title: 'Vibe2Ship Hackathon 2026',
    detail: 'Built ResQLink Civic AI, a disaster response and emergency coordination project.',
    label: 'HACKATHON PROJECT',
  },
  {
    icon: Code2,
    title: 'Smart India Hackathon 2026',
    detail: 'Developing NetraAI as a smartphone-based neurological screening project concept.',
    label: 'INNOVATION CONCEPT',
  },
];

function Leadership() {
  return (
    <section className="section section-muted" id="leadership">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">05 — BEYOND THE CODE</p>
          <h2>Community, curiosity<br />&amp; <span className="gradient-text">initiative.</span></h2>
        </div>
        <div className="leadership-grid">
          {highlights.map(({ icon: Icon, title, detail, label }) => (
            <article className="leadership-card reveal" key={title}>
              <div className="leadership-card-top"><Icon size={19} /><span>{label}</span></div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Leadership;
