import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const github = 'https://github.com/Advaitam07';
const linkedin = 'https://www.linkedin.com/in/aditya-sharma-73b377363';
const baseUrl = import.meta.env.BASE_URL;
const roles = ['Software Engineer', 'AI Builder', 'Cloud Enthusiast', 'Community Contributor'];

function Hero() {
  const [role, setRole] = useState(roles[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let deleting = true;
    let timeoutId;

    const typeNextCharacter = () => {
      const currentRole = roles[roleIndex];
      characterIndex += deleting ? -1 : 1;
      setRole(currentRole.slice(0, characterIndex));

      let delay = deleting ? 38 : 82;
      if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        delay = 1450;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 300;
      }
      timeoutId = window.setTimeout(typeNextCharacter, delay);
    };

    timeoutId = window.setTimeout(typeNextCharacter, 1600);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <section className="hero section" id="hero">
      <div className="hero-grid container">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> SOFTWARE ENGINEER <span className="eyebrow-divider">/</span> AI <span className="eyebrow-divider">/</span> CLOUD</p>
          <h1>Aditya Pradeep<br /><span className="gradient-text">Sharma.</span></h1>
          <p className="hero-role" aria-label="Software Engineer, AI, Cloud">
            <span aria-hidden="true">{role}</span>
          </p>
          <p className="hero-intro">
            I build thoughtful software applications, AI-powered systems, and cloud-based solutions—grounded in curiosity and hands-on projects.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View projects <ArrowRight size={16} /></a>
            <a className="button button-secondary" href={`${baseUrl}Aditya-Pradeep-Sharma-Resume.pdf`} download="Aditya-Pradeep-Sharma-Resume.pdf">
              Download resume <ArrowDown size={15} />
            </a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a href={github} target="_blank" rel="noreferrer"><GithubIcon /> GitHub <ArrowUpRight size={13} /></a>
            <a href={linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn <ArrowUpRight size={13} /></a>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame">
            <img src={`${baseUrl}aditya-pradeep-sharma.jpg`} alt="Aditya Pradeep Sharma" fetchPriority="high" />
            <div className="portrait-caption">
              <span className="caption-index">01 / PROFILE</span>
              <span>Curious by nature.<br />Builder by practice.</span>
            </div>
          </div>
          <div className="hero-note">
            <span className="hero-note-icon">✳</span>
            <span>Currently pursuing<br /><strong>B.Tech in Information Technology</strong></span>
          </div>
          <span className="hero-orbit orbit-one" aria-hidden="true" />
          <span className="hero-orbit orbit-two" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
