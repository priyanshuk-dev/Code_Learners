import { ExternalLink, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import TiltCard from './TiltCard';

export default function TrackPageLayout({
  badge,
  title,
  gradientTitle,
  subtitle,
  pillars,
  stackTags,
  technologies,
  roles,
  roadmap,
  resources,
  marketStats,
}) {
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
              <div className="hero-actions" style={{ marginBottom: '1rem' }}>
                <a href="#roadmap" className="btn btn-primary">
                  View Roadmap
                </a>
                <Link to="/cards" className="btn btn-secondary">
                  All Learning Tracks
                </Link>
              </div>
              <div className="subpage-pillars">
                {pillars.map((pillar) => (
                  <span key={pillar.label} className="pillar-chip">
                    {pillar.icon}
                    {pillar.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="floating-stack-cloud">
              {stackTags.map((tag) => (
                <div key={tag} className="stack-badge">
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Core Technologies</h2>
            <p className="section-subtitle">
              The essential tools, languages, and frameworks powering this track in modern production teams.
            </p>
          </div>
          <div className="grid-3">
            {technologies.map((tech) => (
              <TiltCard key={tech.name} className="feature-card">
                <div className="feature-icon-box">{tech.icon}</div>
                <h3>{tech.name}</h3>
                <p>{tech.desc}</p>
                <div className="tag-list">
                  {tech.tags.map((t) => (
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

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Career Roles &amp; Responsibilities</h2>
            <p className="section-subtitle">
              Explore the specializations you can grow into once you master these fundamentals.
            </p>
          </div>
          <div className="grid-3">
            {roles.map((role) => (
              <TiltCard key={role.title} className="feature-card">
                <div className="feature-icon-box">{role.icon}</div>
                <h3>{role.title}</h3>
                <ul className="bullet-list">
                  {role.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section id="roadmap" className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Step-by-Step Learning Roadmap</h2>
            <p className="section-subtitle">
              Follow these focused milestones in order so you always know what to learn next.
            </p>
          </div>
          <div className="roadmap-list">
            {roadmap.map((step, idx) => (
              <TiltCard key={step.title} className="roadmap-step" maxTilt={4}>
                <div className="roadmap-num">{idx + 1}</div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>{step.title}</h3>
                  <ul className="bullet-list">
                    {step.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Verified Learning Resources</h2>
            <p className="section-subtitle">
              Curated documentation, practice labs, and top video educators.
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

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Industry &amp; Market Snapshot</h2>
          </div>
          <div className="grid-4">
            {marketStats.map((stat) => (
              <TiltCard key={stat.label} className="stat-card">
                <div className="stat-number gradient-text">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
