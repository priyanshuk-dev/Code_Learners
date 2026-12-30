import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Brain,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  MoveHorizontal,
  RotateCcw,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import TiltCard from '../components/TiltCard';
import { PythonIcon, JavaScriptIcon, CppIcon, VsCodeIcon } from '../components/BrandIcons';

const CAROUSEL_CARDS = [
  {
    type: 'LANGUAGE',
    language: 'Python',
    author: 'Guido van Rossum',
    icon: <PythonIcon size={58} style={{ color: '#38bdf8' }} />,
    preview: 'Clean syntax for automation, backends, and AI.',
    about:
      'Python is great for beginners. It reads like English and lets you build websites, automation scripts, data pipelines, and AI models without fighting cryptic syntax.',
    learnLink: '/python-learn',
  },
  {
    type: 'LANGUAGE',
    language: 'JavaScript',
    author: 'Brendan Eich',
    icon: <JavaScriptIcon size={58} style={{ color: '#facc15' }} />,
    preview: 'Interactive web apps, React UIs, and Node.js APIs.',
    about:
      'JavaScript runs the modern web. Learn it to build dynamic user interfaces, full-stack Node.js backends, and real-time browser experiences.',
    learnLink: '/javascript-learn',
  },
  {
    type: 'LANGUAGE',
    language: 'C++',
    author: 'Bjarne Stroustrup',
    icon: <CppIcon size={58} style={{ color: '#60a5fa' }} />,
    preview: 'High-performance engines, systems, and algorithms.',
    about:
      'C++ powers game engines, compilers, robotics, and high-frequency systems. Master memory, pointers, and STL to write blazingly fast software.',
    learnLink: '/cpp-learn',
  },
  {
    type: 'EDITOR',
    language: 'VS Code',
    author: 'Microsoft',
    icon: <VsCodeIcon size={58} style={{ color: '#22d3ee' }} />,
    preview: 'Shortcuts, extensions, and pro debugging setup.',
    about:
      'VS Code is the editor most engineers live in every day. Learn the best extensions, keyboard shortcuts, and integrated terminal tricks.',
    learnLink: '/vscode-learn',
  },
];

const ALL_TRACKS = [
  {
    category: 'languages',
    title: 'Python',
    desc: 'Interactive beginner guide, OS setup, common error fixes & projects.',
    to: '/python-learn',
    icon: <PythonIcon size={24} />,
  },
  {
    category: 'languages',
    title: 'JavaScript',
    desc: 'Interactive lessons, live code runner, Node.js setup & ES6+ essentials.',
    to: '/javascript-learn',
    icon: <JavaScriptIcon size={24} />,
  },
  {
    category: 'languages',
    title: 'C++',
    desc: 'Compiler setup, step-by-step C++20 guide, STL & memory basics.',
    to: '/cpp-learn',
    icon: <CppIcon size={24} />,
  },
  {
    category: 'languages',
    title: 'VS Code',
    desc: 'Workspace walkthrough, shortcuts trainer, extensions & pro workflow.',
    to: '/vscode-learn',
    icon: <VsCodeIcon size={24} />,
  },
  {
    category: 'careers',
    title: 'Web Development',
    desc: 'Frontend, backend APIs, deployment, and full-stack roadmaps.',
    to: '/web-development',
    icon: <Code2 size={24} />,
  },
  {
    category: 'careers',
    title: 'Mobile Apps',
    desc: 'Swift, Kotlin, React Native & Flutter cross-platform builds.',
    to: '/mobile-apps',
    icon: <Smartphone size={24} />,
  },
  {
    category: 'careers',
    title: 'Cloud Computing',
    desc: 'AWS, Azure, GCP, Docker & Kubernetes production workflows.',
    to: '/cloud-computing',
    icon: <Cloud size={24} />,
  },
  {
    category: 'careers',
    title: 'AI & Machine Learning',
    desc: 'PyTorch, TensorFlow, Scikit-learn, Pandas & neural models.',
    to: '/ai-ml',
    icon: <Brain size={24} />,
  },
];

export default function Cards() {
  // Continuous angle in card-index units so dragging rotates smoothly in real time
  const [rotationPos, setRotationPos] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [flippedCards, setFlippedCards] = useState({});
  const [filter, setFilter] = useState('all');

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startRot: 0,
    movedDistance: 0,
  });
  const suppressClickRef = useRef(false);
  const wheelLockRef = useRef(0);

  const total = CAROUSEL_CARDS.length;
  const activeIndex = ((Math.round(rotationPos) % total) + total) % total;

  const rotateBy = useCallback((delta) => {
    setRotationPos((prev) => Math.round(prev) + delta);
  }, []);

  const jumpTo = useCallback(
    (targetIdx) => {
      setRotationPos((prev) => {
        const currentMod = ((Math.round(prev) % total) + total) % total;
        let diff = targetIdx - currentMod;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        return Math.round(prev) + diff;
      });
    },
    [total]
  );

  const toggleFlip = (idx) => {
    setFlippedCards((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      const ds = dragStateRef.current;
      if (!ds.active) return;
      const dx = e.clientX - ds.startX;
      ds.movedDistance = Math.max(ds.movedDistance, Math.abs(dx));
      // 220px drag = 1 full card step
      setRotationPos(ds.startRot - dx / 220);
    };

    const handlePointerUp = () => {
      const ds = dragStateRef.current;
      if (!ds.active) return;
      ds.active = false;
      setIsDragging(false);

      if (ds.movedDistance > 6) {
        suppressClickRef.current = true;
        setTimeout(() => {
          suppressClickRef.current = false;
        }, 80);
      }

      // Snap cleanly to the nearest card
      setRotationPos((prev) => Math.round(prev));
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    // Allow interactive buttons/links inside the card to behave naturally unless dragged
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startRot: rotationPos,
      movedDistance: 0,
    };
    setIsDragging(true);
  };

  const handleWheel = (e) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 280) return;
    const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (Math.abs(dominant) > 15) {
      wheelLockRef.current = now;
      rotateBy(dominant > 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') rotateBy(-1);
    if (e.key === 'ArrowRight') rotateBy(1);
  };

  const filteredTracks =
    filter === 'all' ? ALL_TRACKS : ALL_TRACKS.filter((t) => t.category === filter);

  return (
    <div>
      <section className="cards-hero">
        <div className="container">
          <span className="eyebrow-pill">
            <Sparkles size={14} /> 3D Interactive Learning Hub
          </span>
          <h1 className="hero-title" style={{ marginTop: '1rem' }}>
            Pick Your <span className="gradient-text">Stack</span>
          </h1>
          <p className="hero-subtitle" style={{ margin: '0 auto 1rem' }}>
            Drag left or right with your cursor, use arrow keys, or click any card to flip and start learning.
          </p>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.84rem',
              color: 'var(--cyan)',
              opacity: 0.9,
            }}
          >
            <MoveHorizontal size={16} /> Grab &amp; drag anywhere on the 3D cards
          </span>
        </div>
      </section>

      <section aria-label="3D Language Carousel">
        <div className="container">
          <div
            className="carousel-stage"
            onKeyDown={handleKeyDown}
            onWheel={handleWheel}
            tabIndex={0}
          >
            <div
              className={`carousel-container ${isDragging ? 'is-dragging' : ''}`}
              onPointerDown={handlePointerDown}
              onDragStart={(e) => e.preventDefault()}
            >
              <div className="carousel">
                {CAROUSEL_CARDS.map((card, idx) => {
                  let offset = idx - rotationPos;
                  while (offset > total / 2) offset -= total;
                  while (offset < -total / 2) offset += total;

                  const angle = (offset * 360) / total;
                  const rad = (angle * Math.PI) / 180;
                  const tx = Math.sin(rad) * 290;
                  const tz = Math.cos(rad) * 240;
                  const depth = (Math.cos(rad) + 1) / 2; // 0 (back) -> 1 (front)
                  const isFront = Math.abs(offset) < 0.35;
                  const scale = 0.68 + depth * 0.32;
                  const opacity = 0.24 + depth * 0.76;

                  return (
                    <div
                      key={card.language}
                      className={`memory-card ${flippedCards[idx] ? 'flipped' : ''} ${isDragging ? 'no-transition' : ''}`}
                      style={{
                        transform: `translateX(${tx.toFixed(1)}px) translateZ(${tz.toFixed(1)}px) rotateY(${angle.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                        opacity: opacity.toFixed(2),
                        zIndex: Math.round(depth * 20),
                      }}
                      onClick={() => {
                        if (suppressClickRef.current) return;
                        if (!isFront) {
                          jumpTo(idx);
                        } else {
                          toggleFlip(idx);
                        }
                      }}
                    >
                      <div className="card-inner">
                        <div className="card-front">
                          <span className="card-badge">
                            {card.type}: {card.language}
                          </span>
                          <h3>{card.language}</h3>
                          <span className="card-author">Created by {card.author}</span>
                          <div className="card-icon-showcase">{card.icon}</div>
                          <p className="card-preview-text">{card.preview}</p>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            style={{ width: '100%' }}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (suppressClickRef.current) return;
                              if (!isFront) jumpTo(idx);
                              toggleFlip(idx);
                            }}
                          >
                            Learn More
                          </button>
                        </div>

                        <div className="card-back">
                          <span className="card-badge">Overview</span>
                          <h3>About {card.language}</h3>
                          <p className="card-back-text">{card.about}</p>
                          <div className="card-back-actions">
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (suppressClickRef.current) return;
                                toggleFlip(idx);
                              }}
                            >
                              <RotateCcw size={14} /> Flip
                            </button>
                            <Link
                              to={card.learnLink}
                              className="btn btn-primary btn-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (suppressClickRef.current) e.preventDefault();
                              }}
                            >
                              Start <ArrowRight size={14} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="carousel-controls">
              <button
                type="button"
                className="carousel-arrow-btn"
                onClick={() => rotateBy(-1)}
                aria-label="Previous card"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="carousel-dots">
                {CAROUSEL_CARDS.map((c, idx) => (
                  <button
                    key={c.language}
                    type="button"
                    className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
                    onClick={() => jumpTo(idx)}
                    aria-label={`Select ${c.language}`}
                  />
                ))}
              </div>
              <button
                type="button"
                className="carousel-arrow-btn"
                onClick={() => rotateBy(1)}
                aria-label="Next card"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Explore All 8 Tracks</h2>
            <p className="section-subtitle">
              Filter by guided language academies or full career roadmaps.
            </p>
          </div>

          <div className="tab-bar" style={{ justifyContent: 'center', marginBottom: '2rem' }}>
            <button
              type="button"
              className={`tab-pill ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Tracks ({ALL_TRACKS.length})
            </button>
            <button
              type="button"
              className={`tab-pill ${filter === 'languages' ? 'active' : ''}`}
              onClick={() => setFilter('languages')}
            >
              Languages &amp; Tools (4)
            </button>
            <button
              type="button"
              className={`tab-pill ${filter === 'careers' ? 'active' : ''}`}
              onClick={() => setFilter('careers')}
            >
              Career Paths (4)
            </button>
          </div>

          <div className="grid-4">
            {filteredTracks.map((track) => (
              <Link key={track.to} to={track.to} style={{ textDecoration: 'none' }}>
                <TiltCard className="feature-card" style={{ height: '100%' }}>
                  <div className="feature-icon-box">{track.icon}</div>
                  <h3>{track.title}</h3>
                  <p style={{ marginBottom: 'auto' }}>{track.desc}</p>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: 'var(--cyan)',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      marginTop: '0.75rem',
                    }}
                  >
                    Open Track <ArrowRight size={15} />
                  </span>
                </TiltCard>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
