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
import TiltCard from '../components/TiltCard';
import { VsCodeIcon } from '../components/BrandIcons';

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
      subtitle="Install Visual Studio Code properly, enable the `code` terminal command, and unlock pro shortcuts and extensions."
      heroIcon={<VsCodeIcon size={64} style={{ color: '#22d3ee' }} />}
      stackTags={['Command Palette', 'Integrated Terminal', 'Extensions', 'Git Integration', 'Format on Save']}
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
