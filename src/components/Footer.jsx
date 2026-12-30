import { Link } from 'react-router-dom';
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
  InstagramIcon,
  YouTubeIcon,
} from './BrandIcons';

export default function Footer() {
  return (
    <footer className="site-footer glass-footer">
      <div className="footer-main">
        <div className="footer-brand-row">
          <div className="footer-brand">
            <span className="footer-brand-title">CodeLearners</span>
            <p className="footer-brand-sub">
              Interactive coding roadmaps, verified setup guides, and hands-on developer stacks.
            </p>
          </div>
          <div className="footer-social" aria-label="Social Links">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="footer-social-btn"
            >
              <GitHubIcon size={19} />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="footer-social-btn"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (formerly Twitter)"
              title="X"
              className="footer-social-btn"
            >
              <XIcon size={17} />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="footer-social-btn"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              title="YouTube"
              className="footer-social-btn"
            >
              <YouTubeIcon size={19} />
            </a>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer Navigation">
          <Link to="/">Home</Link>
          <Link to="/cards">Learn</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/python-learn">Python</Link>
          <Link to="/javascript-learn">JavaScript</Link>
          <Link to="/cpp-learn">C++</Link>
          <Link to="/vscode-learn">VS Code</Link>
          <Link to="/web-development">Web Dev</Link>
          <Link to="/mobile-apps">Mobile</Link>
          <Link to="/cloud-computing">Cloud</Link>
          <Link to="/ai-ml">AI / ML</Link>
        </nav>

        <div className="footer-bottom-bar">
          <p className="footer-copy">© 2026 CodeLearners — Built for builders &amp; learners.</p>
        </div>
      </div>
    </footer>
  );
}
