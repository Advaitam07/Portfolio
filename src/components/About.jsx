import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';
import InteractiveTerminal from './InteractiveTerminal';

function About() {
  return (
    <section className="section section-muted" id="about">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">01 — A LITTLE ABOUT ME</p>
          <h2>Learning by <span className="gradient-text">building.</span></h2>
        </div>
        <div className="about-grid">
          <div className="about-copy reveal">
            <p className="lead-copy">
              I&apos;m a second-year Information Technology student who enjoys turning ideas into practical, well-crafted software.
            </p>
            <p>
              My interests span full-stack development, artificial intelligence, and cloud computing. Through hands-on projects, I&apos;ve been exploring how these areas come together to solve real problems—from AI-assisted tools to cloud-aware applications.
            </p>
            <p>
              Outside of building, I contribute to student technical communities and take part in organizing and learning alongside other developers. I value clear communication, steady learning, and being honest about what I know—and what I&apos;m still figuring out.
            </p>
            <a className="text-link" href="https://github.com/Advaitam07" target="_blank" rel="noreferrer">
              More about my work <ArrowUpRight size={15} />
            </a>
            <div className="education-card">
              <div className="education-icon"><GraduationCap size={21} /></div>
              <div>
                <span className="card-kicker">EDUCATION</span>
                <h3>B.Tech, Information Technology</h3>
                <p>Prof. Ram Meghe Institute of Technology &amp; Research, Amravati</p>
                <span className="education-date">August 2025 – July 2029 <span>·</span> 2nd Year <span>·</span> CGPA 7.5</span>
              </div>
            </div>
            <p className="location-note"><MapPin size={14} /> Amravati, Maharashtra, India</p>
          </div>
          <div className="terminal-feature reveal">
            <div className="terminal-heading">
              <span className="card-kicker">A SMALL INTERACTIVE EXTRA</span>
              <h3>Explore from the terminal</h3>
              <p>Try <code>help</code>, <code>skills</code>, or <code>projects</code>.</p>
            </div>
            <InteractiveTerminal />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
