import { useState } from 'react';
import { Play, RotateCcw, Terminal } from 'lucide-react';

const DEFAULT_CODE = `// Edit this JavaScript and click "Run Code"
const skills = ["Variables", "Loops", "Functions"];

for (let i = 0; i < skills.length; i++) {
  console.log(\`Step \${i + 1}: Mastering \${skills[i]}\`);
}

console.log("Ready to build!");`;

function translateJsError(err) {
  const msg = err?.message || String(err);
  if (err instanceof ReferenceError) {
    return `You used a variable or function name that hasn't been created yet (${msg}). Check spelling or define it with let/const first.`;
  }
  if (err instanceof SyntaxError) {
    return `There is a typo in punctuation — check for a missing quote ", bracket ), or curly brace } (${msg}).`;
  }
  if (err instanceof TypeError) {
    return `You tried to do something on an incompatible or undefined value (${msg}). Check what data type your variable holds.`;
  }
  return msg;
}

export default function LiveJsSandbox() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [logs, setLogs] = useState(['Click "Run Code" to see live output here.']);
  const [errorInfo, setErrorInfo] = useState(null);

  const runCode = () => {
    const captured = [];
    setErrorInfo(null);
    const customConsole = {
      log: (...args) => {
        captured.push(
          args
            .map((arg) => (typeof arg === 'object' ? JSON.stringify(arg) : String(arg)))
            .join(' ')
        );
      },
    };

    try {
      const fn = new Function('console', code);
      fn(customConsole);
      setLogs(captured.length ? captured : ['(Code ran cleanly with no console.log output)']);
    } catch (err) {
      setLogs(captured);
      setErrorInfo({
        raw: `${err.name}: ${err.message}`,
        friendly: translateJsError(err),
      });
    }
  };

  return (
    <div className="glass-card" style={{ padding: '2rem', marginTop: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>
            Live JavaScript Playground
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Experiment right in your browser — break things safely and read instant friendly error feedback.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setCode(DEFAULT_CODE);
              setErrorInfo(null);
              setLogs(['Click "Run Code" to see live output here.']);
            }}
          >
            <RotateCcw size={14} /> Reset
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={runCode}>
            <Play size={14} /> Run Code
          </button>
        </div>
      </div>

      <div className="guide-code-split">
        <textarea
          aria-label="Live JavaScript editor"
          className="sandbox-editor"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
        />

        <div className="output-terminal">
          <div className="output-terminal-header">
            <Terminal size={14} style={{ color: 'var(--cyan)' }} />
            <span>Console Output</span>
          </div>
          <pre className="output-terminal-body">
            {logs.join('\n')}
          </pre>
          {errorInfo && (
            <div className="sandbox-error-box">
              <strong>{errorInfo.raw}</strong>
              <p>{errorInfo.friendly}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
