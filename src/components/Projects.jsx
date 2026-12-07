import { ArrowUpRight, Sparkles } from 'lucide-react';
import InteractivePipeline from './InteractivePipeline';
import { GithubIcon } from './SocialIcons';

const projects = [
  {
    name: 'CloudWise AI',
    repo: 'CloudWiseAI',
    number: '01',
    description: 'A cloud operations and cost-optimization platform for mapping AWS architectures, reviewing security risks, and exploring infrastructure recommendations.',
    stack: ['React', 'TypeScript', 'AWS Lambda', 'API Gateway', 'SAM'],
    focus: 'Cloud operations',
  },
  {
    name: 'ResQLink Civic AI',
    repo: 'ResQLink-Civic-AI',
    number: '02',
    description: 'An AI-assisted disaster response and coordination platform bringing incident mapping, response planning, and community mutual aid into one workspace.',
    stack: ['React', 'TypeScript', 'Node.js', 'Firebase', 'Google Maps', 'Gemini'],
    focus: 'Civic technology',
  },
  {
    name: 'TalentLens AI',
    repo: 'TalentLensAI',
    number: '03',
    description: 'An AI-powered hiring platform for candidate matching and ranking, with resume analysis and personalized career guidance for job seekers.',
    stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'Firebase', 'Gemini'],
    focus: 'AI & recruiting',
  },
  {
    name: 'Nexora AI OS',
    repo: 'Nexora',
    number: '04',
    description: 'An agentic development workspace featuring a multi-agent engineering command center and an interactive WebGL visualizer.',
    stack: ['React', 'TypeScript', 'WebGL', 'GLSL', 'Express.js', 'Google GenAI'],
    focus: 'Multi-agent systems',
  },
  {
    name: 'NetraAI',
    number: '05',
    description: 'A smartphone-first computer vision project concept exploring gaze trajectory, blink patterns, fixation stability, and smooth-pursuit signals for neurological screening.',
    stack: ['Flutter', 'MediaPipe', 'TensorFlow Lite', 'Firebase'],
    focus: 'Computer vision · SIH 2026 concept',
  },
  {
    name: 'AI Cloud Lab Assistant',
    number: '06',
    description: 'A serverless assistant concept for spotting potential cloud configuration mistakes by comparing expected AWS lab settings with actual resource states.',
    stack: ['AWS Lambda', 'API Gateway', 'Amazon Bedrock', 'DynamoDB', 'EventBridge', 'CloudWatch'],
    focus: 'Serverless AI · Architecture concept',
  },
  {
    name: 'Docker CI/CD Deployment Pipeline',
    number: '07',
    description: 'An automated deployment project using GitHub Actions and Docker to ship a web application to AWS EC2, with Nginx configured as a reverse proxy.',
    stack: ['Docker', 'GitHub Actions', 'AWS EC2', 'Linux', 'Nginx'],
    focus: 'Cloud deployment',
  },
];

function Projects() {
  return (
    <section className="section section-muted" id="projects">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">03 — SELECTED WORK</p>
            <h2>Ideas made <span className="gradient-text">tangible.</span></h2>
          </div>
          <a className="text-link" href="https://github.com/Advaitam07?tab=repositories" target="_blank" rel="noreferrer">
            All repositories <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className="project-card reveal"
              key={project.repo || project.name}
              onPointerMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
                event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
              }}
            >
              <div className="project-card-top">
                <span className="project-number">{project.number} / PROJECT</span>
                <span className="project-symbol"><Sparkles size={17} /></span>
              </div>
              <span className="project-focus">{project.focus}</span>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-stack" aria-label={`${project.name} technologies`}>
                {project.stack.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="project-links">
                {project.repo ? (
                  <a href={`https://github.com/Advaitam07/${project.repo}`} target="_blank" rel="noreferrer">
                    <GithubIcon size={16} /> View source <ArrowUpRight size={14} />
                  </a>
                ) : <span className="project-unlisted">No public repository listed</span>}
                <span className="project-no-demo">{project.repo ? 'Repository details' : 'From shared résumé'}</span>
              </div>
            </article>
          ))}
        </div>
        <details className="simulator-disclosure">
          <summary><span>Interactive CI/CD walkthrough</span><span>Open the simulated pipeline</span></summary>
          <div className="simulator-content"><InteractivePipeline /></div>
        </details>
        <p className="projects-note">The first four project summaries and stacks are based on public repository documentation. The remaining project details are from the supplied résumé and are not linked to a public repository. No project demos or screenshots were listed.</p>
      </div>
    </section>
  );
}

export default Projects;
