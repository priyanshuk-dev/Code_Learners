import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import TiltCard from '../components/TiltCard';
import CodeBlock from '../components/CodeBlock';
import { PythonIcon, JavaScriptIcon, CppIcon, VsCodeIcon } from '../components/BrandIcons';

const HERO_TRACKS = [
  {
    icon: <Code2 size={24} />,
    label: 'Web Dev',
    desc: 'HTML, CSS, React & Node.js full-stack engineering.',
    href: '/web-development',
  },
  {
    icon: <Smartphone size={24} />,
    label: 'Mobile Apps',
    desc: 'iOS, Android, React Native & Flutter apps.',
    href: '/mobile-apps',
  },
  {
    icon: <Cloud size={24} />,
    label: 'Cloud Stuff',
    desc: 'AWS, Docker, Kubernetes & scalable infrastructure.',
    href: '/cloud-computing',
  },
  {
    icon: <Brain size={24} />,
    label: 'AI & ML',
    desc: 'Python, PyTorch, neural networks & data science.',
    href: '/ai-ml',
  },
];

const QUICK_LANGUAGES = [
  { label: 'Python', href: '/python-learn', icon: <PythonIcon size={16} /> },
  { label: 'JavaScript', href: '/javascript-learn', icon: <JavaScriptIcon size={16} /> },
  { label: 'C++', href: '/cpp-learn', icon: <CppIcon size={16} /> },
  { label: 'VS Code', href: '/vscode-learn', icon: <VsCodeIcon size={16} /> },
];

const FEATURES = [
  {
    icon: <Zap size={24} />,
    title: 'Quick & Smooth',
    desc: 'Zero bloat, instant navigation, and GPU-accelerated 3D visuals built for 60+ FPS performance.',
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Verified Setup Guides',
    desc: 'Every command, OS installer step, and official link is tested so you skip setup headaches.',
  },
  {
    icon: <Layers size={24} />,
    title: '4K Glassy Responsive UI',
    desc: 'Crisp typography and adaptive glassmorphic layouts that scale from phones to 4K monitors.',
  },
  {
    icon: <Cpu size={24} />,
    title: 'Beginner-First Clarity',
    desc: 'Step-by-step roadmaps for Python, JavaScript, C++, and modern developer tools without fluff.',
  },
];

const STATS = [
  { target: 127, suffix: '+', label: 'Projects Done' },
  { target: 23, suffix: '+', label: 'Happy Students' },
  { target: 847, suffix: '+', label: 'Hours Coding' },
  { target: 8, suffix: '', label: 'Curated Tracks' },
];

const SNIPPETS = {
  python: {
    label: 'Python',
    filename: 'hello.py',
    route: '/python-learn',
    code: `def greet(learner: str) -> str:\n    return f"Welcome to CodeLearners, {learner}!"\n\nprint(greet("Developer"))`,
  },
  javascript: {
    label: 'JavaScript',
    filename: 'app.js',
    route: '/javascript-learn',
    code: `const stacks = ['React', 'Node.js', 'TypeScript'];\n\nstacks.forEach((tech, index) => {\n  console.log(\`\${index + 1}. Mastering \${tech}\`);\n});`,
  },
  cpp: {
    label: 'C++',
    filename: 'main.cpp',
    route: '/cpp-learn',
    code: `#include <iostream>\n\nint main() {\n    std::cout << "Hello from modern C++!" << std::endl;\n    return 0;\n}`,
  },
};

export default function Home() {
  const [counts, setCounts] = useState(() => STATS.map(() => 0));
  const [activeTab, setActiveTab] = useState('python');
  const statsSectionRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = statsSectionRef.current;
    if (!el) return;

    let intervals = [];
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          STATS.forEach((stat, idx) => {
            const steps = 40;
            let step = 0;
            const id = setInterval(() => {
              step += 1;
              const progress = Math.min(step / steps, 1);
              setCounts((prev) => {
                const next = [...prev];
                next[idx] = Math.round(stat.target * progress);
                return next;
              });
              if (progress >= 1) clearInterval(id);
            }, 22);
            intervals.push(id);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      intervals.forEach((id) => clearInterval(id));
    };
  }, []);

  const currentSnippet = SNIPPETS[activeTab];

  return (
    <div>
      <section className="hero-shell">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="eyebrow-pill">
                <Sparkles size={14} /> Interactive 3D Coding Academy
              </span>
              <h1 className="hero-title">
                Learn to Code the <span className="gradient-text">Right Way</span>
              </h1>
              <p className="hero-subtitle">
                Stop struggling with fragmented tutorials. Master Python, JavaScript, C++, and real-world engineering tracks with clean setups and guided roadmaps.
              </p>
              <div className="hero-actions">
                <Link to="/cards" className="btn btn-primary">
                  Start Learning <ArrowRight size={18} />
                </Link>
                <Link to="/about" className="btn btn-secondary">
                  See How It Works
                </Link>
              </div>
              <div className="hero-quick-dock">
                <span className="quick-dock-label">Quick setup:</span>
                {QUICK_LANGUAGES.map((item) => (
                  <Link key={item.href} to={item.href} className="dock-pill">
                    {item.icon}
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="hero-track-grid">
              {HERO_TRACKS.map((track) => (
                <Link key={track.href} to={track.href} style={{ textDecoration: 'none' }}>
                  <TiltCard className="hero-track-card">
                    <div className="hero-track-icon">{track.icon}</div>
                    <h3>{track.label}</h3>
                    <p>{track.desc}</p>
                  </TiltCard>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Students Choose Us</h2>
            <p className="section-subtitle">
              Designed for clarity, speed, and real developer workflows from day one.
            </p>
          </div>
          <div className="grid-4">
            {FEATURES.map((feat) => (
              <TiltCard key={feat.title} className="feature-card">
                <div className="feature-icon-box">{feat.icon}</div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="glass-card preview-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0.4rem', fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
                  Preview Your First Program
                </h2>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Switch languages below and jump straight into the setup guide.
                </p>
              </div>
              <Link to={currentSnippet.route} className="btn btn-primary btn-sm">
                Open {currentSnippet.label} Guide <ArrowRight size={15} />
              </Link>
            </div>

            <div className="tab-bar" role="tablist" aria-label="Language preview selector">
              {Object.entries(SNIPPETS).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === key}
                  className={`tab-pill ${activeTab === key ? 'active' : ''}`}
                  onClick={() => setActiveTab(key)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <CodeBlock
              title={currentSnippet.filename}
              language={activeTab}
              code={currentSnippet.code}
            />
          </div>
        </div>
      </section>

      <section className="page-section" ref={statsSectionRef}>
        <div className="container">
          <div className="grid-4">
            {STATS.map((stat, idx) => (
              <TiltCard key={stat.label} className="stat-card">
                <div className="stat-number gradient-text-gold">
                  {counts[idx]}
                  {stat.suffix}
                </div>
                <div className="stat-label">{stat.label}</div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
