import { useState, useEffect } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import CodeBlock from './CodeBlock';
import TiltCard from './TiltCard';

export default function InteractiveGuide({
  storageKey,
  languageName,
  modules,
  commonErrors,
  sandboxSlot,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [completed, setCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem(`cl_progress_${storageKey}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [showLineBreakdown, setShowLineBreakdown] = useState(false);
  const [hintTier, setHintTier] = useState(0);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [activeErrorIdx, setActiveErrorIdx] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(`cl_progress_${storageKey}`, JSON.stringify(completed));
    } catch {
      // ignore storage quota restrictions
    }
  }, [completed, storageKey]);

  const current = modules[activeIdx];
  const completedCount = modules.filter((m) => completed[m.id]).length;
  const percent = Math.round((completedCount / modules.length) * 100);

  const selectModule = (idx) => {
    setActiveIdx(idx);
    setShowLineBreakdown(false);
    setHintTier(0);
    setSelectedQuiz(null);
  };

  const toggleCompleteAndNext = () => {
    setCompleted((prev) => ({ ...prev, [current.id]: true }));
    if (activeIdx < modules.length - 1) {
      selectModule(activeIdx + 1);
    }
  };

  const toggleCurrentComplete = () => {
    setCompleted((prev) => ({ ...prev, [current.id]: !prev[current.id] }));
  };

  const currentError = commonErrors[activeErrorIdx];

  return (
    <section id="guided-curriculum" className="page-section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-pill" style={{ marginBottom: '0.85rem' }}>
            <BookOpen size={14} /> Step-by-Step Interactive Guide
          </span>
          <h2 className="section-title">Learn {languageName} From Zero</h2>
          <p className="section-subtitle">
            Structured hands-on lessons built around plain-English mental models, expected outputs, tiered hints, and instant error translations.
          </p>
        </div>

        {/* Progress Header */}
        <div className="glass-card guide-progress-card">
          <div className="guide-progress-top">
            <div>
              <span style={{ fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                Your {languageName} Progress
              </span>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {completedCount} of {modules.length} modules completed
              </p>
            </div>
            <span className="eyebrow-pill">{percent}% Complete</span>
          </div>
          <div className="guide-progress-track" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
            <div className="guide-progress-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>

        {/* Two-Column Spatial Workspace */}
        <div className="guide-workspace">
          <aside className="glass-card guide-sidebar" aria-label="Lesson Modules">
            <div className="guide-sidebar-title">Curriculum Roadmap</div>
            <div className="guide-module-list">
              {modules.map((mod, idx) => {
                const isDone = Boolean(completed[mod.id]);
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    className={`guide-module-btn ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                    onClick={() => selectModule(idx)}
                  >
                    <span className="guide-module-num">
                      {isDone ? <CheckCircle2 size={16} /> : String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="guide-module-meta">
                      <span className="guide-module-name">{mod.title}</span>
                      <span className="guide-module-time">{mod.duration}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="glass-card guide-lesson-pane">
            <div className="guide-lesson-header">
              <div>
                <span className="card-badge" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>
                  Module {activeIdx + 1} of {modules.length} • {current.duration}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
                  {current.title}
                </h3>
              </div>
              <button
                type="button"
                className={`btn btn-sm ${completed[current.id] ? 'btn-primary' : 'btn-secondary'}`}
                onClick={toggleCurrentComplete}
              >
                <CheckCircle2 size={15} />
                {completed[current.id] ? 'Completed' : 'Mark Done'}
              </button>
            </div>

            <p className="guide-explanation">{current.explanation}</p>

            {/* Mental Model Callout */}
            <div className="guide-callout mental-model">
              <Lightbulb size={18} style={{ color: 'var(--amber)', flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Mental Model:</strong> {current.mentalModel}
              </div>
            </div>

            {/* Code + Expected Output Split */}
            <div className="guide-code-split">
              <CodeBlock
                title={current.filename}
                language={current.codeLanguage}
                code={current.code}
              />
              <div className="output-terminal">
                <div className="output-terminal-header">
                  <Terminal size={14} style={{ color: 'var(--emerald)' }} />
                  <span>Expected Output</span>
                </div>
                <pre className="output-terminal-body">{current.expectedOutput}</pre>
              </div>
            </div>

            {/* Line-by-line Explain Code Drawer */}
            <div className="guide-explain-box">
              <button
                type="button"
                className="guide-explain-toggle"
                onClick={() => setShowLineBreakdown((prev) => !prev)}
                aria-expanded={showLineBreakdown}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Sparkles size={16} style={{ color: 'var(--cyan)' }} />
                  Explain This Code Line by Line
                </span>
                {showLineBreakdown ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {showLineBreakdown && (
                <ul className="guide-breakdown-list">
                  {current.lineByLine.map((item) => (
                    <li key={item.snippet}>
                      <code>{item.snippet}</code>
                      <span>{item.meaning}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Common Beginner Trap */}
            <div className="guide-callout mistake">
              <AlertTriangle size={18} style={{ color: '#fb923c', flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Common Beginner Mistake:</strong> {current.commonMistake}
              </div>
            </div>

            {/* Practice Challenge + 3-Tier Graduated Hints */}
            <div className="guide-challenge-box">
              <div className="guide-challenge-header">
                <Wrench size={17} style={{ color: 'var(--cyan)' }} />
                <h4>Try It Yourself Challenge</h4>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '0.9rem' }}>
                {current.challenge.prompt}
              </p>

              <div className="tab-bar" style={{ marginBottom: hintTier > 0 ? '0.9rem' : 0 }}>
                <button
                  type="button"
                  className={`tab-pill ${hintTier >= 1 ? 'active' : ''}`}
                  onClick={() => setHintTier((t) => (t === 1 ? 0 : 1))}
                >
                  Hint 1: Idea
                </button>
                <button
                  type="button"
                  className={`tab-pill ${hintTier >= 2 ? 'active' : ''}`}
                  onClick={() => setHintTier((t) => (t === 2 ? 1 : 2))}
                >
                  Hint 2: Structure
                </button>
                <button
                  type="button"
                  className={`tab-pill ${hintTier >= 3 ? 'active' : ''}`}
                  onClick={() => setHintTier((t) => (t === 3 ? 2 : 3))}
                >
                  {hintTier >= 3 ? 'Hide Solution' : 'Reveal Solution'}
                </button>
              </div>

              {hintTier >= 1 && (
                <div className="hint-panel">
                  <p>
                    <strong>Idea:</strong> {current.challenge.hint1}
                  </p>
                  {hintTier >= 2 && (
                    <p style={{ marginTop: '0.5rem' }}>
                      <strong>Structure:</strong> {current.challenge.hint2}
                    </p>
                  )}
                  {hintTier >= 3 && (
                    <div style={{ marginTop: '0.75rem' }}>
                      <CodeBlock
                        title="Suggested Solution"
                        language={current.codeLanguage}
                        code={current.challenge.solution}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quick Check Mini-Quiz */}
            <div className="guide-quiz-box">
              <div className="guide-challenge-header">
                <HelpCircle size={17} style={{ color: 'var(--violet)' }} />
                <h4>Quick Check</h4>
              </div>
              <p style={{ fontWeight: 600, marginBottom: '0.85rem' }}>{current.quiz.question}</p>
              <div className="guide-quiz-options">
                {current.quiz.options.map((opt, idx) => {
                  const answered = selectedQuiz !== null;
                  const isPicked = selectedQuiz === idx;
                  const isCorrect = idx === current.quiz.correctIndex;
                  let stateClass = '';
                  if (answered && isCorrect) stateClass = 'correct';
                  else if (answered && isPicked && !isCorrect) stateClass = 'wrong';
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`quiz-opt-btn ${stateClass}`}
                      onClick={() => setSelectedQuiz(idx)}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && <CheckCircle2 size={16} />}
                    </button>
                  );
                })}
              </div>
              {selectedQuiz !== null && (
                <div
                  className={`form-status ${selectedQuiz === current.quiz.correctIndex ? 'success' : 'info'}`}
                  style={{ marginTop: '0.85rem' }}
                >
                  {selectedQuiz === current.quiz.correctIndex ? 'Correct! ' : 'Almost — '}
                  {current.quiz.explanation}
                </div>
              )}
            </div>

            <div className="guide-lesson-footer">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={activeIdx === 0}
                onClick={() => selectModule(activeIdx - 1)}
              >
                Previous Module
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={toggleCompleteAndNext}
              >
                {activeIdx < modules.length - 1 ? (
                  <>
                    Complete &amp; Next <ArrowRight size={15} />
                  </>
                ) : (
                  <>
                    Finish All Modules <CheckCircle2 size={15} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {sandboxSlot}

        {/* Friendly Error Translator */}
        <div style={{ marginTop: '3.5rem' }}>
          <div className="section-header" style={{ marginBottom: '2rem' }}>
            <h3 className="section-title" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
              Beginner Error Translator
            </h3>
            <p className="section-subtitle">
              Stuck on a scary red error message? Click it below to see what it actually means and how to fix it in 30 seconds.
            </p>
          </div>

          <div className="tab-bar" style={{ justifyContent: 'center' }}>
            {commonErrors.map((err, idx) => (
              <button
                key={err.raw}
                type="button"
                className={`tab-pill ${activeErrorIdx === idx ? 'active' : ''}`}
                onClick={() => setActiveErrorIdx(idx)}
              >
                {err.shortTitle}
              </button>
            ))}
          </div>

          <TiltCard className="glass-card" style={{ padding: '2rem', maxWidth: 920, margin: '0 auto' }} maxTilt={3}>
            <div className="error-translator-grid">
              <div>
                <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: '#f87171', fontWeight: 700, marginBottom: '0.45rem' }}>
                  What the terminal says
                </div>
                <pre className="error-raw-box">{currentError.raw}</pre>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--emerald)', fontWeight: 700, marginBottom: '0.45rem' }}>
                  What it means &amp; how to fix it
                </div>
                <p style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: '0.5rem' }}>
                  {currentError.plainMeaning}
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {currentError.fix}
                </p>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
