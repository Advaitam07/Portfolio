import { Braces, Cloud, Code2, Database, Layers3, ServerCog } from 'lucide-react';

const categories = [
  { title: 'Programming', icon: Braces, skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Bash'] },
  { title: 'Cloud', icon: Cloud, skills: ['AWS', 'EC2', 'S3', 'Lambda', 'API Gateway', 'IAM', 'DynamoDB', 'Cognito', 'CloudWatch', 'EventBridge'] },
  { title: 'DevOps', icon: ServerCog, skills: ['Docker', 'Git', 'GitHub Actions', 'CI/CD', 'Linux', 'SSH', 'Nginx', 'Kubernetes', 'Terraform'] },
  { title: 'Backend', icon: Database, skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Firebase'] },
  { title: 'Frontend', icon: Code2, skills: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3'] },
];
const marqueeSkills = [...new Set(categories.flatMap(({ skills }) => skills))];

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">02 — TOOLS I WORK WITH</p>
            <h2>A practical <span className="gradient-text">toolkit.</span></h2>
          </div>
          <p className="heading-note">A growing set of tools I use to explore ideas and build projects.</p>
        </div>
        <div className="skills-grid">
          {categories.map(({ title, icon: Icon, skills }, index) => (
            <article className={`skill-card reveal${index === 0 ? ' skill-card-wide' : ''}`} key={title}>
              <div className="skill-card-heading">
                <span className="skill-icon"><Icon size={18} /></span>
                <h3>{title}</h3>
                <span className="skill-count">0{index + 1}</span>
              </div>
              <ul className="skill-tags">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
          <div className="skill-note reveal">
            <Layers3 size={19} />
            <p>Learning through real projects, collaboration, and consistent practice.</p>
          </div>
        </div>
        <div className="skills-marquee" aria-hidden="true">
          <div className="skills-marquee-track">
            {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
              <span key={`${skill}-${index}`}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
