import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="wordmark footer-wordmark" href="#hero"><span className="wordmark-mark">A</span><span>Aditya Sharma<span className="wordmark-dot">.</span></span></a>
        <p>Software Engineer <span>·</span> AI <span>·</span> Cloud</p>
        <div className="footer-links">
          <a href="https://github.com/Advaitam07" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href="https://www.linkedin.com/in/aditya-sharma-73b377363" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <a href="#hero" aria-label="Back to top"><ArrowUp size={17} /></a>
        </div>
        <span className="footer-copy">© {new Date().getFullYear()} Aditya Pradeep Sharma</span>
      </div>
    </footer>
  );
}

export default Footer;
