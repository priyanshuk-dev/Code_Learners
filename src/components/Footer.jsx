import { Link } from 'react-router-dom';
import { Fr, a3, i3, Hf, Xn } from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer glass-footer animate-footer">
      <div className="footer-main">
        <nav className="footer-nav" aria-label="Footer Navigation">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/cards">Learn</Link>
          <Link to="/python-learn">Python</Link>
          <Link to="/cpp-learn">C++</Link>
          <Link to="/javascript-learn">JavaScript</Link>
          <Link to="/vscode-learn">VS Code</Link>
          <Link to="/web-development">Web Dev</Link>
          <Link to="/mobile-apps">Mobile</Link>
          <Link to="/cloud-computing">Cloud</Link>
          <Link to="/ai-ml">AI/ML</Link>
        </nav>
        <div className="footer-social">
          <a href="https://github.com/" target="_blank" rel="noopener" aria-label="GitHub" className="footer-social-btn">
            <Fr />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn" className="footer-social-btn">
            <a3 />
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noopener" aria-label="Twitter" className="footer-social-btn">
            <i3 />
          </a>
          <a href="https://instagram.com/" target="_blank" rel="noopener" aria-label="Instagram" className="footer-social-btn">
            <Hf />
          </a>
          <a href="https://youtube.com/" target="_blank" rel="noopener" aria-label="YouTube" className="footer-social-btn">
            <Xn />
          </a>
        </div>
      </div>
      <p className="footer-copy">© 2024 CodeLearners - Real coding education</p>
    </footer>
  );
}
