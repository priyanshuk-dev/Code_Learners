import { useState } from 'react';
import { ExternalLink, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WindowsIcon, AppleIcon, LinuxIcon } from './BrandIcons';
import TiltCard from './TiltCard';
import CodeBlock from './CodeBlock';

const OS_OPTIONS = [
  { key: 'windows', label: 'Windows', sub: 'Windows 10 / 11', icon: <WindowsIcon size={28} /> },
  { key: 'macos', label: 'macOS', sub: 'Apple Silicon & Intel', icon: <AppleIcon size={28} /> },
  { key: 'linux', label: 'Linux', sub: 'Ubuntu / Debian / Fedora', icon: <LinuxIcon size={28} /> },
];

export default function LanguagePageLayout({
  badge,
  title,
  gradientTitle,
  subtitle,
  heroIcon,
  stackTags,
  osGuides,
  starterCode,
  librariesTitle = 'Essential Ecosystem & Libraries',
  libraries,
  resources,
  extraSection,
}) {
  const [selectedOS, setSelectedOS] = useState('windows');
  const activeGuide = osGuides[selectedOS];

  return (
    <div>
      <section className="subpage-hero">
        <div className="container">
          <div className="glass-card subpage-hero-card">
            <div>
              <span className="eyebrow-pill">
                <Sparkles size={14} /> {badge}
              </span>
              <h1 className="hero-title">
                {title} <span className="gradient-text">{gradientTitle}</span>
              </h1>
              <p className="hero-subtitle">{subtitle}</p>
              <div className="hero-actions" style={{ marginBottom: 0 }}>
                <a href="#setup-guide" className="btn btn-primary">
                  Start Setup <ArrowRight size={17} />
                </a>
                <Link to="/cards" className="btn btn-secondary">
                  All Tracks
                </Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.35rem' }}>
              <div className="card-icon-showcase" style={{ margin: 0 }}>
                {heroIcon}
              </div>
              <div className="floating-stack-cloud">
                {stackTags.map((tag) => (
                  <span key={tag} className="stack-badge">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="setup-guide" className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Choose Your Operating System</h2>
            <p className="section-subtitle">
              Select your platform below to get verified installation steps and copyable terminal commands.
            </p>
          </div>

          <div className="grid-3">
            {OS_OPTIONS.map((os) => (
              <TiltCard
                key={os.key}
                className={`os-card ${selectedOS === os.key ? 'selected' : ''}`}
                onClick={() => setSelectedOS(os.key)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedOS(os.key);
                  }
                }}
                aria-pressed={selectedOS === os.key}
              >
                <div className="feature-icon-box">{os.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>{os.label}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{os.sub}</p>
              </TiltCard>
            ))}
          </div>

          <div className="glass-card os-guide-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>{activeGuide.heading}</h3>
              <a
                href={activeGuide.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                {activeGuide.officialLabel} <ExternalLink size={14} />
              </a>
            </div>

            <ol className="step-list">
              {activeGuide.steps.map((step, i) => (
                <li key={step} className="step-item">
                  <span className="step-badge">{i + 1}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{step}</span>
                </li>
              ))}
            </ol>

            {activeGuide.command && (
              <CodeBlock
                title={activeGuide.commandTitle || 'Terminal Command'}
                language="bash"
                code={activeGuide.command}
              />
            )}
          </div>
        </div>
      </section>

      {starterCode && (
        <section className="page-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">{starterCode.heading}</h2>
              <p className="section-subtitle">{starterCode.subtitle}</p>
            </div>
            <div style={{ maxWidth: 820, margin: '0 auto' }}>
              <CodeBlock
                title={starterCode.filename}
                language={starterCode.language}
                code={starterCode.code}
              />
            </div>
          </div>
        </section>
      )}

      {extraSection}

      {libraries && (
        <section className="page-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">{librariesTitle}</h2>
              <p className="section-subtitle">
                Popular packages and tools developers pair with this stack every day.
              </p>
            </div>
            <div className="grid-3">
              {libraries.map((lib) => (
                <TiltCard key={lib.name} className="feature-card">
                  <div className="feature-icon-box">{lib.icon}</div>
                  <h3>{lib.name}</h3>
                  <p>{lib.desc}</p>
                  <div className="tag-list">
                    {lib.tags.map((t) => (
                      <span key={t} className="tag-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Curated Learning Resources</h2>
            <p className="section-subtitle">
              Official docs, interactive coding sandboxes, and trusted video guides.
            </p>
          </div>
          <div className="grid-3">
            {resources.map((group) => (
              <TiltCard key={group.title} className="feature-card">
                <div className="feature-icon-box">{group.icon}</div>
                <h3>{group.title}</h3>
                <ul className="resource-links">
                  {group.links.map((link) => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.label}
                        <ExternalLink size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
