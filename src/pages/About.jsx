import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Compass, HeartHandshake, Sparkles, ArrowRight } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import { PythonIcon, JavaScriptIcon, CppIcon, VsCodeIcon } from '../components/BrandIcons';

const TEACH_ITEMS = [
  {
    icon: <VsCodeIcon size={28} style={{ color: '#22d3ee' }} />,
    title: 'VS Code Setup',
    desc: 'Get your editor dialed in from minute one. Shortcuts, extensions, and clean workflows.',
    to: '/vscode-learn',
  },
  {
    icon: <PythonIcon size={28} style={{ color: '#38bdf8' }} />,
    title: 'Python Basics',
    desc: 'Start with readable foundations and build up to automation, APIs, and AI projects.',
    to: '/python-learn',
  },
  {
    icon: <JavaScriptIcon size={28} style={{ color: '#facc15' }} />,
    title: 'JavaScript',
    desc: 'Make websites interactive and learn the core stack behind modern web apps.',
    to: '/javascript-learn',
  },
  {
    icon: <CppIcon size={28} style={{ color: '#60a5fa' }} />,
    title: 'C++ Programming',
    desc: 'Build deep computer science fundamentals, speed, and systems-level problem solving.',
    to: '/cpp-learn',
  },
];

const SUCCEED_LIST = [
  'Verified installation guides that actually work (no more "it works on my machine").',
  'Every tutorial, official doc, and practice site is hand-checked for beginners.',
  'Direct human support when you get stuck — reach out anytime on our Contact page.',
];

export default function About() {
  return (
    <div>
      <section className="subpage-hero">
        <div className="container">
          <div className="glass-card" style={{ padding: '3.25rem 2.25rem', textAlign: 'center' }}>
            <span className="eyebrow-pill">
              <Sparkles size={14} /> About CodeLearners
            </span>
            <h1 className="hero-title" style={{ marginTop: '1rem' }}>
              Learn to Code the <span className="gradient-text">Right Way</span>
            </h1>
            <p className="hero-subtitle" style={{ margin: '0 auto 1.75rem' }}>
              We help beginners move from confusion and setup errors to writing real software with confidence.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/cards" className="btn btn-primary">
                Browse Learning Tracks <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Ask a Question
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What We Actually Teach</h2>
            <p className="section-subtitle">
              Practical tools and foundational languages that transfer to every real engineering job.
            </p>
          </div>
          <div className="grid-4">
            {TEACH_ITEMS.map((item) => (
              <Link key={item.title} to={item.to} style={{ textDecoration: 'none' }}>
                <TiltCard className="feature-card" style={{ height: '100%' }}>
                  <div className="feature-icon-box">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </TiltCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="grid-2">
            <TiltCard className="contact-card">
              <div className="feature-icon-box">
                <Compass size={24} />
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
                How We Help You Succeed
              </h2>
              <ul className="step-list" style={{ margin: 0 }}>
                {SUCCEED_LIST.map((point) => (
                  <li key={point} className="step-item">
                    <CheckCircle2 size={20} style={{ color: 'var(--emerald)', flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{point}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <TiltCard className="contact-card" style={{ flex: 1 }}>
                <div className="feature-icon-box">
                  <Award size={24} />
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
                  Build a Real Portfolio
                </h2>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Follow our roadmaps to ship complete projects you can showcase on GitHub, LinkedIn, and your developer resume.
                </p>
              </TiltCard>

              <TiltCard className="contact-card" style={{ flex: 1 }}>
                <div className="feature-icon-box">
                  <HeartHandshake size={24} />
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
                  Stuck? We&apos;ve Got You
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  Hit an installation error or unsure which track fits your goals? Drop us a message and we&apos;ll point you in the right direction.
                </p>
                <div>
                  <Link to="/contact" className="btn btn-primary btn-sm">
                    Contact Us <ArrowRight size={15} />
                  </Link>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
