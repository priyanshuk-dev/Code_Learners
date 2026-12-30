import { BookOpen, Code2, Globe, Layers, Server, Terminal, Video } from 'lucide-react';
import LanguagePageLayout from '../components/LanguagePageLayout';
import { JavaScriptIcon } from '../components/BrandIcons';

export default function JavaScriptLearn() {
  return (
    <LanguagePageLayout
      badge="Language Academy"
      title="Master"
      gradientTitle="JavaScript"
      subtitle="Set up Node.js LTS cleanly, write modern ES6+ JavaScript, and power interactive React interfaces and backend APIs."
      heroIcon={<JavaScriptIcon size={64} style={{ color: '#facc15' }} />}
      stackTags={['Node.js LTS', 'ES6+ / TypeScript', 'React + Vite', 'Express APIs', 'DOM & Async']}
      osGuides={{
        windows: {
          heading: 'Install Node.js & JavaScript Runtime on Windows',
          officialLabel: 'Download Node.js LTS',
          officialUrl: 'https://nodejs.org/en/download/',
          steps: [
            'Download the LTS (Long-Term Support) installer from nodejs.org or install via winget below.',
            'Run the installer and keep "Add to PATH" checked so node and npm work in any terminal.',
            'Restart your terminal and confirm with node -v and npm -v.',
          ],
          commandTitle: 'PowerShell (winget)',
          command: `winget install OpenJS.NodeJS.LTS\nnode -v\nnpm -v`,
        },
        macos: {
          heading: 'Install Node.js on macOS',
          officialLabel: 'Node.js Getting Started',
          officialUrl: 'https://nodejs.org/en/docs/guides/getting-started-guide/',
          steps: [
            'Install Homebrew if needed, then install Node.js LTS with brew install node.',
            'Optionally use nvm (Node Version Manager) when working across multiple projects.',
            'Confirm your installation in Terminal with node -v.',
          ],
          commandTitle: 'macOS Terminal (Homebrew)',
          command: `brew install node\nnode -v\nnpm -v`,
        },
        linux: {
          heading: 'Install Node.js on Linux',
          officialLabel: 'Node.js Download Options',
          officialUrl: 'https://nodejs.org/en/download/',
          steps: [
            'Use nvm (Node Version Manager) on Linux to get an up-to-date Node.js LTS version instead of old distro packages.',
            'Reload your shell, install the latest LTS release, and verify with node -v.',
            'Initialize your first project anytime with npm init -y.',
          ],
          commandTitle: 'Linux Terminal (nvm)',
          command: `curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash\nnvm install --lts\nnode -v`,
        },
      }}
      starterCode={{
        heading: 'Modern JavaScript Essentials',
        subtitle: 'Save this as app.js and run it in your terminal with node app.js.',
        filename: 'app.js',
        language: 'javascript',
        code: `async function loadLessons() {
  const topics = ["DOM Events", "Fetch API", "React Components"];
  return topics.map((topic, i) => \`#\${i + 1} \${topic}\`);
}

loadLessons().then((items) => console.log(items.join(" | ")));`,
      }}
      librariesTitle="Modern JavaScript Ecosystem"
      libraries={[
        {
          icon: <Code2 size={24} />,
          name: 'React & Vite',
          desc: 'Build blazingly fast component UIs with instant hot module replacement.',
          tags: ['JSX', 'Hooks', 'Fast HMR'],
        },
        {
          icon: <Server size={24} />,
          name: 'Node.js & Express',
          desc: 'Run JavaScript on the server to build REST APIs, WebSockets, and automation.',
          tags: ['REST', 'npm', 'Backend'],
        },
        {
          icon: <Layers size={24} />,
          name: 'TypeScript',
          desc: 'Add static types to JavaScript so you catch bugs right inside VS Code before running code.',
          tags: ['Type Safety', 'Autocomplete', 'Scalable'],
        },
      ]}
      resources={[
        {
          icon: <BookOpen size={24} />,
          title: 'Official Docs & Guides',
          links: [
            { label: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
            { label: 'JavaScript.info (Deep Dive)', url: 'https://javascript.info/' },
            { label: 'React Official Docs', url: 'https://react.dev/' },
            { label: 'Node.js Documentation', url: 'https://nodejs.org/docs/' },
          ],
        },
        {
          icon: <Terminal size={24} />,
          title: 'Code Patterns & Courses',
          links: [
            { label: 'freeCodeCamp JS Curriculum', url: 'https://www.freecodecamp.org/' },
            { label: '30 Seconds of Code', url: 'https://github.com/30-seconds/30-seconds-of-code' },
            { label: 'Airbnb JS Style Guide', url: 'https://github.com/airbnb/javascript' },
            { label: 'Codecademy JavaScript', url: 'https://www.codecademy.com/' },
          ],
        },
        {
          icon: <Video size={24} />,
          title: 'Top Video Educators',
          links: [
            { label: 'Traversy Media', url: 'https://www.youtube.com/c/TraversyMedia' },
            { label: 'Programming with Mosh', url: 'https://www.youtube.com/c/ProgrammingWithMosh' },
            { label: 'The Net Ninja', url: 'https://www.youtube.com/c/TheNetNinja' },
            { label: 'DevelopedByEd', url: 'https://www.youtube.com/@developedbyed' },
          ],
        },
      ]}
    />
  );
}
