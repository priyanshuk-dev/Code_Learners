import { useState } from 'react';
import {
  BookOpen,
  Code2,
  GitBranch,
  Keyboard,
  Puzzle,
  Search,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import LanguagePageLayout from '../components/LanguagePageLayout';
import InteractiveGuide from '../components/InteractiveGuide';
import TiltCard from '../components/TiltCard';
import { VsCodeIcon } from '../components/BrandIcons';

const VSCODE_MODULES = [
  {
    id: 'vsc-1',
    title: 'Open a Folder (Not Just a Single File)',
    duration: '4 min',
    explanation:
      'The #1 beginner mistake in VS Code is opening one lonely file instead of your project folder. Always open the folder so Explorer, the terminal, and relative paths work automatically.',
    mentalModel:
      'Think of File → Open Folder as setting your "home base" so VS Code’s terminal starts right inside your project.',
    filename: 'terminal',
    codeLanguage: 'bash',
    code: `mkdir my-first-project\ncd my-first-project\ncode .`,
    expectedOutput: `Opens VS Code anchored inside my-first-project/`,
    lineByLine: [
      { snippet: 'mkdir my-first-project', meaning: 'Creates a clean new project folder.' },
      { snippet: 'cd my-first-project', meaning: 'Moves your terminal inside that folder.' },
      { snippet: 'code .', meaning: 'The dot (.) tells VS Code to open the current folder.' },
    ],
    commonMistake:
      'Opening 5 random files from Downloads—leading to broken imports and terminal "file not found" errors.',
    challenge: {
      prompt: 'Open any folder in VS Code, press Ctrl + ` (backtick) to open the integrated terminal, and run pwd (or cd on Windows) to verify your path.',
      hint1: 'Backtick (`) is the key right above Tab and left of 1.',
      hint2: 'You can also click Terminal → New Terminal from the top menu.',
      solution: `Ctrl + \`   # Opens integrated terminal inside your folder`,
    },
    quiz: {
      question: 'What does running "code ." in your terminal do?',
      options: [
        'Deletes all files',
        'Opens the current folder in VS Code',
        'Runs Python automatically',
        'Installs Node.js',
      ],
      correctIndex: 1,
      explanation: 'In terminal commands, "." represents your current directory, so "code ." opens it in VS Code.',
    },
  },
  {
    id: 'vsc-2',
    title: 'Auto Save & Format on Save',
    duration: '5 min',
    explanation:
      'Beginners constantly hit "why didn’t my code change?" because they forgot to save their edited tab (marked by a white dot). Turn on Auto Save and Format On Save right away.',
    mentalModel:
      'A white dot on the editor tab means "unsaved changes"—your terminal or browser cannot see unsaved edits.',
    filename: 'settings.json',
    codeLanguage: 'json',
    code: `{\n  "files.autoSave": "afterDelay",\n  "editor.formatOnSave": true,\n  "editor.tabSize": 2,\n  "editor.bracketPairColorization.enabled": true\n}`,
    expectedOutput: `Clean auto-saved & auto-indented code on every edit`,
    lineByLine: [
      { snippet: '"files.autoSave": "afterDelay"', meaning: 'Saves edits automatically 1 second after you stop typing.' },
      { snippet: '"editor.formatOnSave": true', meaning: 'Beautifies messy indentation whenever you save.' },
      { snippet: '"editor.bracketPairColorization.enabled": true', meaning: 'Colors matching (), [], {} brackets natively—no extension needed!' },
    ],
    commonMistake:
      'Installing old deprecated "Bracket Pair Colorizer" extensions when VS Code already has this built in faster natively.',
    challenge: {
      prompt: 'Press Ctrl + , (Cmd + , on Mac) to open Settings, search "format on save", and enable the checkbox.',
      hint1: 'You can also open JSON settings via Command Palette → "Preferences: Open User Settings (JSON)".',
      hint2: 'Pair Format On Save with Prettier as your Default Formatter.',
      solution: `"editor.defaultFormatter": "esbenp.prettier-vscode"`,
    },
    quiz: {
      question: 'What does a white dot on a VS Code file tab mean?',
      options: [
        'The file has an error',
        'The file has unsaved changes',
        'Git committed the file',
        'The file is read-only',
      ],
      correctIndex: 1,
      explanation: 'A dot on the tab indicates unsaved changes—save with Ctrl + S (or enable Auto Save) before running your code.',
    },
  },
  {
    id: 'vsc-3',
    title: 'Command Palette & Quick Open Mastery',
    duration: '5 min',
    explanation:
      'Stop hunting through 10 nested menus. With two shortcuts (Ctrl + P and Ctrl + Shift + P), you can open any file or trigger any setting in under 1 second.',
    mentalModel:
      'Ctrl + P finds FILES; Ctrl + Shift + P finds COMMANDS.',
    filename: 'shortcuts.txt',
    codeLanguage: 'text',
    code: `Ctrl + P         -> Jump to any file by typing part of its name\nCtrl + Shift + P -> Run ANY VS Code command or setting\nCtrl + \\         -> Split your screen to view two files side by side`,
    expectedOutput: `Instant navigation without touching your mouse`,
    lineByLine: [
      { snippet: 'Ctrl + P', meaning: 'Fuzzy-searches filenames (typing "pyl" opens PythonLearn.jsx).' },
      { snippet: 'Ctrl + Shift + P', meaning: 'Opens commands prefixed with ">".' },
      { snippet: 'Ctrl + \\', meaning: 'Splits the editor so you can compare HTML/CSS or code/tests.' },
    ],
    commonMistake:
      'Manually expanding dozens of folders in the sidebar when Ctrl + P jumps straight there.',
    challenge: {
      prompt: 'Press Ctrl + Shift + P, type "Theme", and preview "Color Theme" with your arrow keys!',
      hint1: 'On macOS, replace Ctrl with Cmd.',
      hint2: 'Press Enter to apply or Esc to cancel.',
      solution: `Ctrl + Shift + P -> Preferences: Color Theme`,
    },
    quiz: {
      question: 'Which shortcut opens ANY file in your project by typing part of its name?',
      options: ['Ctrl + F', 'Ctrl + P', 'Ctrl + B', 'F2'],
      correctIndex: 1,
      explanation: 'Ctrl + P (Cmd + P on Mac) opens Quick Open to jump straight to any file.',
    },
  },
  {
    id: 'vsc-4',
    title: 'Built-in Git Source Control Workflow',
    duration: '6 min',
    explanation:
      'Never lose your code again! VS Code’s Source Control tab (3rd icon on the left) lets you review every single line you edited, commit snapshots, and push to GitHub visually.',
    mentalModel:
      'Stage (+) selects files for your snapshot → Commit saves the snapshot locally → Sync/Push backs it up to GitHub.',
    filename: 'git_workflow.sh',
    codeLanguage: 'bash',
    code: `git status\ngit add .\ngit commit -m "Describe what you changed"\ngit push origin main`,
    expectedOutput: `Your code is safely backed up on GitHub!`,
    lineByLine: [
      { snippet: 'git status', meaning: 'Shows which files you modified or added.' },
      { snippet: 'git add .', meaning: 'Stages all changed files for the next commit.' },
      { snippet: 'git commit -m "..."', meaning: 'Creates a permanent restore point with a message.' },
      { snippet: 'git push origin main', meaning: 'Uploads your commits to GitHub so you never lose your code.' },
    ],
    commonMistake:
      'Working for weeks without committing or pushing to GitHub—always push after each working feature!',
    challenge: {
      prompt: 'Click the Source Control icon (Ctrl + Shift + G) in VS Code to inspect diffs before committing.',
      hint1: 'Green lines mean added code; red lines mean removed code.',
      hint2: 'Never commit node_modules/ — keep it inside .gitignore.',
      solution: `Always verify .gitignore includes node_modules and dist before git add .`,
    },
    quiz: {
      question: 'Which file prevents VS Code and Git from uploading huge folders like node_modules to GitHub?',
      options: ['package.json', '.gitignore', 'README.md', 'index.html'],
      correctIndex: 1,
      explanation: '.gitignore tells Git which folders/files (like node_modules and .env secrets) to ignore.',
    },
  },
];

const VSCODE_ERRORS = [
  {
    shortTitle: 'code command not found',
    raw: `zsh: command not found: code`,
    plainMeaning: 'macOS or Windows does not have the VS Code "code" CLI shortcut linked into PATH yet.',
    fix: 'Open VS Code -> Press Cmd/Ctrl + Shift + P -> run: Shell Command: Install "code" command in PATH (or re-run Windows installer with "Add to PATH" checked).',
  },
  {
    shortTitle: 'Code changes did not update',
    raw: `(Old output keeps appearing in terminal/browser)`,
    plainMeaning: 'You edited the file in VS Code without saving it first (look for the white dot on the tab).',
    fix: 'Press Ctrl + S (Cmd + S on Mac), or turn on File -> Auto Save so every edit saves automatically.',
  },
  {
    shortTitle: 'Wrong Python / Node interpreter',
    raw: `ModuleNotFoundError: No module named '...'`,
    plainMeaning: 'VS Code is pointing to your global Python instead of your project’s .venv virtual environment.',
    fix: 'Press Ctrl + Shift + P -> "Python: Select Interpreter" -> pick the one inside ./.venv!',
  },
  {
    shortTitle: 'Git shows 5,000+ changes',
    raw: `5,000+ untracked files in Source Control`,
    plainMeaning: 'You initialized Git before creating a .gitignore file, so Git is tracking node_modules or .venv.',
    fix: 'Add node_modules, dist, and .venv to a .gitignore file in your project root.',
  },
];

const SHORTCUTS = [
  { key: 'Ctrl + P', mac: 'Cmd + P', desc: 'Quick Open any file in your workspace' },
  { key: 'Ctrl + Shift + P', mac: 'Cmd + Shift + P', desc: 'Open Command Palette (every VS Code action)' },
  { key: 'Ctrl + `', mac: 'Ctrl + `', desc: 'Toggle the integrated terminal' },
  { key: 'Ctrl + \\', mac: 'Cmd + \\', desc: 'Split editor side-by-side' },
  { key: 'Ctrl + /', mac: 'Cmd + /', desc: 'Toggle line comment' },
  { key: 'Ctrl + B', mac: 'Cmd + B', desc: 'Toggle Explorer sidebar' },
  { key: 'Ctrl + Shift + F', mac: 'Cmd + Shift + F', desc: 'Search across all files in project' },
  { key: 'Alt + Click', mac: 'Option + Click', desc: 'Place multiple cursors for parallel edits' },
  { key: 'F2', mac: 'F2', desc: 'Smart rename symbol across all imports' },
];

const EXTENSIONS = [
  {
    icon: <Sparkles size={22} />,
    name: 'Prettier',
    desc: 'Auto-formats JS, TS, CSS, HTML, and JSON consistently every time you save.',
  },
  {
    icon: <Code2 size={22} />,
    name: 'ESLint',
    desc: 'Catches JavaScript/React bugs and unused variables in real time as you type.',
  },
  {
    icon: <GitBranch size={22} />,
    name: 'GitLens',
    desc: 'Inline commit history, blame annotations, and visual branch comparisons.',
  },
  {
    icon: <Zap size={22} />,
    name: 'Live Server',
    desc: 'Spin up a local auto-reloading server for plain HTML/CSS/JS pages in one click.',
  },
  {
    icon: <Terminal size={22} />,
    name: 'Error Lens',
    desc: 'Highlights warnings and syntax errors inline at the end of the line so nothing hides.',
  },
  {
    icon: <Puzzle size={22} />,
    name: 'Path Intellisense',
    desc: 'Autocompletes relative file paths and asset imports accurately.',
  },
];

const TRICKS = [
  {
    title: 'Zen Mode (Ctrl + K Z)',
    desc: 'Hide distractions and focus purely on your code. Press Esc twice to exit.',
  },
  {
    title: 'Built-in Bracket Pair Colorization',
    desc: 'Already built directly into modern VS Code — enable it in Settings without extra extensions.',
  },
  {
    title: 'Format on Save',
    desc: 'Enable "Editor: Format On Save" in Settings so indentation stays effortless.',
  },
  {
    title: 'Select Next Occurrence (Ctrl + D)',
    desc: 'Highlight a word and press Ctrl + D (Cmd + D on Mac) to edit matching variables together.',
  },
];

function VscodeExtras() {
  const [shortcutFilter, setShortcutFilter] = useState('');
  const [osMode, setOsMode] = useState('win');

  const visibleShortcuts = SHORTCUTS.filter(
    (s) =>
      s.key.toLowerCase().includes(shortcutFilter.toLowerCase()) ||
      s.mac.toLowerCase().includes(shortcutFilter.toLowerCase()) ||
      s.desc.toLowerCase().includes(shortcutFilter.toLowerCase())
  );

  return (
    <>
      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Essential Keyboard Shortcuts</h2>
            <p className="section-subtitle">
              Switch between Windows/Linux and macOS bindings or search any command below.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.75rem',
            }}
          >
            <div className="tab-bar" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`tab-pill ${osMode === 'win' ? 'active' : ''}`}
                onClick={() => setOsMode('win')}
              >
                <Keyboard size={15} /> Windows / Linux
              </button>
              <button
                type="button"
                className={`tab-pill ${osMode === 'mac' ? 'active' : ''}`}
                onClick={() => setOsMode('mac')}
              >
                <Keyboard size={15} /> macOS
              </button>
            </div>

            <div className="form-input-wrap" style={{ minWidth: 260, maxWidth: 340 }}>
              <Search size={16} style={{ color: 'var(--cyan)' }} />
              <input
                type="search"
                placeholder="Filter shortcuts (e.g. terminal, split)..."
                aria-label="Filter shortcuts"
                value={shortcutFilter}
                onChange={(e) => setShortcutFilter(e.target.value)}
              />
            </div>
          </div>

          <div className="grid-3">
            {visibleShortcuts.map((item) => (
              <TiltCard key={item.key} className="feature-card">
                <span className="shortcut-key">{osMode === 'win' ? item.key : item.mac}</span>
                <p>{item.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Must-Have Extensions</h2>
            <p className="section-subtitle">
              Keep your editor fast and helpful with these high-signal extensions.
            </p>
          </div>
          <div className="grid-3">
            {EXTENSIONS.map((ext) => (
              <TiltCard key={ext.name} className="feature-card">
                <div className="feature-icon-box">{ext.icon}</div>
                <h3>{ext.name}</h3>
                <p>{ext.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Pro Productivity Tricks</h2>
          </div>
          <div className="grid-2">
            {TRICKS.map((trick) => (
              <TiltCard key={trick.title} className="feature-card">
                <h3 style={{ color: 'var(--cyan)' }}>{trick.title}</h3>
                <p>{trick.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function VscodeLearn() {
  return (
    <LanguagePageLayout
      badge="Editor Academy"
      title="Master"
      gradientTitle="VS Code"
      subtitle="Install Visual Studio Code properly, follow our interactive beginner workflow guide, and master pro shortcuts and extensions."
      heroIcon={<VsCodeIcon size={64} style={{ color: '#22d3ee' }} />}
      stackTags={['4 Guided Modules', 'Shortcuts Trainer', 'Auto Save & Format', 'Git Source Control', 'Extensions']}
      osGuides={{
        windows: {
          heading: 'Install VS Code on Windows 10 / 11',
          officialLabel: 'Download VS Code',
          officialUrl: 'https://code.visualstudio.com/download',
          steps: [
            'Download the Windows User Installer from code.visualstudio.com or install via winget below.',
            'During setup, check "Add to PATH" and "Open with Code" in Explorer context menu.',
            'Launch VS Code from any project folder by typing code . in PowerShell.',
          ],
          commandTitle: 'PowerShell (winget)',
          command: `winget install Microsoft.VisualStudioCode\ncode --version`,
        },
        macos: {
          heading: 'Install VS Code on macOS',
          officialLabel: 'macOS Setup Docs',
          officialUrl: 'https://code.visualstudio.com/docs/setup/mac',
          steps: [
            'Download VS Code for macOS (or install via brew install --cask visual-studio-code) and move Visual Studio Code.app into Applications.',
            'Open VS Code, press Cmd + Shift + P, and run: Shell Command: Install "code" command in PATH.',
            'Test in Terminal by running code --version.',
          ],
          commandTitle: 'macOS Terminal (Homebrew)',
          command: `brew install --cask visual-studio-code\ncode --version`,
        },
        linux: {
          heading: 'Install VS Code on Linux',
          officialLabel: 'Linux Setup Docs',
          officialUrl: 'https://code.visualstudio.com/docs/setup/linux',
          steps: [
            'Download the official .deb (Ubuntu/Debian) or .rpm (Fedora) package from code.visualstudio.com, or install via Snap.',
            'Install the package so automatic updates stay wired to your package manager.',
            'Verify with code --version in your terminal.',
          ],
          commandTitle: 'Ubuntu / Debian Terminal',
          command: `sudo snap install code --classic\ncode --version`,
        },
      }}
      guidedSection={
        <InteractiveGuide
          storageKey="vscode"
          languageName="VS Code"
          modules={VSCODE_MODULES}
          commonErrors={VSCODE_ERRORS}
        />
      }
      extraSection={<VscodeExtras />}
      resources={[
        {
          icon: <BookOpen size={24} />,
          title: 'Official VS Code Guides',
          links: [
            { label: 'VS Code Official Docs', url: 'https://code.visualstudio.com/docs' },
            { label: 'Windows Setup Guide', url: 'https://code.visualstudio.com/docs/setup/windows' },
            { label: 'macOS Setup Guide', url: 'https://code.visualstudio.com/docs/setup/mac' },
            { label: 'Linux Setup Guide', url: 'https://code.visualstudio.com/docs/setup/linux' },
          ],
        },
        {
          icon: <Puzzle size={24} />,
          title: 'Extensions & Marketplace',
          links: [
            { label: 'VS Code Marketplace', url: 'https://marketplace.visualstudio.com/vscode' },
            { label: 'Prettier Formatter', url: 'https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode' },
            { label: 'ESLint Extension', url: 'https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint' },
            { label: 'GitLens Extension', url: 'https://marketplace.visualstudio.com/items?itemName=eamodio.gitlens' },
          ],
        },
        {
          icon: <Keyboard size={24} />,
          title: 'Keyboard Cheat Sheets',
          links: [
            { label: 'Windows Shortcuts PDF', url: 'https://code.visualstudio.com/shortcuts/keyboard-shortcuts-windows.pdf' },
            { label: 'macOS Shortcuts PDF', url: 'https://code.visualstudio.com/shortcuts/keyboard-shortcuts-macos.pdf' },
            { label: 'Linux Shortcuts PDF', url: 'https://code.visualstudio.com/shortcuts/keyboard-shortcuts-linux.pdf' },
            { label: 'VS Code Tips & Tricks', url: 'https://code.visualstudio.com/docs/getstarted/tips-and-tricks' },
          ],
        },
      ]}
    />
  );
}
