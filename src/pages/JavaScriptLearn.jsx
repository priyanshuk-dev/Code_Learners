import { BookOpen, Code2, Layers, Server, Terminal, Video } from 'lucide-react';
import LanguagePageLayout from '../components/LanguagePageLayout';
import InteractiveGuide from '../components/InteractiveGuide';
import LiveJsSandbox from '../components/LiveJsSandbox';
import { JavaScriptIcon } from '../components/BrandIcons';

const JS_MODULES = [
  {
    id: 'js-1',
    title: 'Variables: const vs let',
    duration: '5 min',
    explanation:
      'Modern JavaScript uses const by default (cannot be reassigned) and let only when a value needs to change—avoid old var because it causes confusing scoping bugs.',
    mentalModel:
      'Use const like locking a label onto a value; switch to let only for counters, scores, or values that update over time.',
    filename: 'variables.js',
    codeLanguage: 'javascript',
    code: `const language = "JavaScript";\nlet progress = 10;\nprogress += 15;\n\nconsole.log(\`\${language} progress: \${progress}%\`);`,
    expectedOutput: `JavaScript progress: 25%`,
    lineByLine: [
      { snippet: 'const language = "JavaScript";', meaning: 'Declares a constant variable that stays "JavaScript".' },
      { snippet: 'let progress = 10;', meaning: 'Declares a mutable variable so we can increase it later.' },
      { snippet: 'progress += 15;', meaning: 'Shorthand for progress = progress + 15.' },
      { snippet: '`${language}...`', meaning: 'Template literals use backticks (`) to embed ${expressions}.' },
    ],
    commonMistake:
      'Using regular quotes "..." instead of backticks `...` when writing ${variable}, which prints ${variable} literally.',
    challenge: {
      prompt: 'Declare const site = "CodeLearners" and let day = 1, increment day to 2, and log "Day 2 on CodeLearners".',
      hint1: 'Use backticks ` ` with ${day} and ${site}.',
      hint2: 'let day = 1; day += 1; console.log(`Day ${day} on ${site}`);',
      solution: `const site = "CodeLearners";\nlet day = 1;\nday += 1;\nconsole.log(\`Day \${day} on \${site}\`);`,
    },
    quiz: {
      question: 'Which keyword should you use by default for variables in modern JavaScript?',
      options: ['var', 'const', 'dim', 'int'],
      correctIndex: 1,
      explanation: 'const prevents accidental reassignment bugs; reach for let only when a value must change.',
    },
  },
  {
    id: 'js-2',
    title: 'Conditionals & Strict Equality (===)',
    duration: '5 min',
    explanation:
      'JavaScript has both == (loose) and === (strict) equality. Always use === so JS never treats the number 5 and string "5" as identical.',
    mentalModel:
      '=== checks BOTH the value AND the type, eliminating weird type-coercion surprises.',
    filename: 'conditions.js',
    codeLanguage: 'javascript',
    code: `const role = "student";\nconst modulesCompleted = 4;\n\nif (role === "student" && modulesCompleted >= 3) {\n  console.log("Unlocked: Intermediate Track!");\n} else {\n  console.log("Complete 3 modules to unlock.");\n}`,
    expectedOutput: `Unlocked: Intermediate Track!`,
    lineByLine: [
      { snippet: 'role === "student"', meaning: 'Strict check: true only if role is the exact string "student".' },
      { snippet: '&&', meaning: 'Logical AND: both sides must be true.' },
      { snippet: '{ ... }', meaning: 'Curly braces group the lines that run when the condition passes.' },
    ],
    commonMistake:
      'Writing if (x = 5) instead of if (x === 5) — single = overwrites x instead of comparing!',
    challenge: {
      prompt: 'Check if const temp = 32 is >= 30. Log "Hot day" if true, else "Comfortable".',
      hint1: 'Use if (temp >= 30) { ... } else { ... }.',
      hint2: 'Remember curly braces around both branches.',
      solution: `const temp = 32;\nif (temp >= 30) {\n  console.log("Hot day");\n} else {\n  console.log("Comfortable");\n}`,
    },
    quiz: {
      question: 'What does 5 === "5" evaluate to in JavaScript?',
      options: ['true', 'false', 'undefined', 'NaN'],
      correctIndex: 1,
      explanation: '5 is a number and "5" is a string, so strict equality (===) returns false.',
    },
  },
  {
    id: 'js-3',
    title: 'Arrays & Modern Array Methods (.map / .filter)',
    duration: '7 min',
    explanation:
      'Arrays hold ordered lists of items. Instead of writing clunky manual loops every time, .map() transforms items and .filter() selects matching items.',
    mentalModel:
      '.filter() acts like a sieve keeping items that pass a test; .map() acts like a factory transforming every item into a new shape.',
    filename: 'arrays.js',
    codeLanguage: 'javascript',
    code: `const lessons = [\n  { title: "HTML", done: true },\n  { title: "CSS", done: true },\n  { title: "React", done: false },\n];\n\nconst pending = lessons.filter((item) => !item.done).map((item) => item.title);\nconsole.log("Next up:", pending);`,
    expectedOutput: `Next up: [ 'React' ]`,
    lineByLine: [
      { snippet: 'lessons.filter((item) => !item.done)', meaning: 'Keeps only objects where done is false.' },
      { snippet: '.map((item) => item.title)', meaning: 'Extracts just the title string from each remaining object.' },
    ],
    commonMistake:
      'Forgetting that .map() returns a NEW array—you need to save it in a variable (const result = arr.map(...)).',
    challenge: {
      prompt: 'Given const nums = [2, 5, 8, 11], use .filter() to keep numbers > 6.',
      hint1: 'Pass an arrow function (n) => n > 6 into nums.filter(...).',
      hint2: 'const big = nums.filter((n) => n > 6); console.log(big);',
      solution: `const nums = [2, 5, 8, 11];\nconst big = nums.filter((n) => n > 6);\nconsole.log(big);`,
    },
    quiz: {
      question: 'Which array method keeps only elements that pass a true/false test?',
      options: ['.map()', '.filter()', '.push()', '.join()'],
      correctIndex: 1,
      explanation: '.filter() returns a new array containing only items for which your callback returns true.',
    },
  },
  {
    id: 'js-4',
    title: 'Arrow Functions & Reusable Logic',
    duration: '6 min',
    explanation:
      'Functions let you package logic once and call it anywhere. Arrow functions (=>) are the crisp modern standard used heavily in React and Node.js.',
    mentalModel:
      'const add = (a, b) => a + b means: take inputs a and b, and hand back a + b.',
    filename: 'functions.js',
    codeLanguage: 'javascript',
    code: `const formatMinutes = (mins) => {\n  const hours = Math.floor(mins / 60);\n  const rem = mins % 60;\n  return \`\${hours}h \${rem}m\`;\n};\n\nconsole.log(formatMinutes(135));`,
    expectedOutput: `2h 15m`,
    lineByLine: [
      { snippet: 'const formatMinutes = (mins) => { ... }', meaning: 'Arrow function accepting one parameter named mins.' },
      { snippet: 'mins % 60', meaning: 'Modulo (%) gives the remainder after dividing by 60.' },
      { snippet: 'return `${hours}h ${rem}m`;', meaning: 'Hands the formatted string back to the caller.' },
    ],
    commonMistake:
      'Adding { } curly braces to an arrow function and forgetting the return keyword inside them.',
    challenge: {
      prompt: 'Write an arrow function doubleIt = (n) => n * 2 and log doubleIt(21).',
      hint1: 'Single-expression arrow functions without { } return automatically.',
      hint2: 'const doubleIt = (n) => n * 2; console.log(doubleIt(21));',
      solution: `const doubleIt = (n) => n * 2;\nconsole.log(doubleIt(21));`,
    },
    quiz: {
      question: 'What does const fn = (x) => { x * 2 } return when called as fn(5)?',
      options: ['10', 'undefined', '5', 'SyntaxError'],
      correctIndex: 1,
      explanation: 'When you add { } curly braces, you must write return x * 2 explicitly; otherwise it returns undefined.',
    },
  },
  {
    id: 'js-5',
    title: 'Async / Await & Fetching APIs',
    duration: '7 min',
    explanation:
      'Web apps talk to servers over the network without freezing the page. async/await makes waiting for network responses look as clean as synchronous code.',
    mentalModel:
      'await pauses just that async function until the Promise finishes, while the rest of the page stays 100% responsive.',
    filename: 'fetch_demo.js',
    codeLanguage: 'javascript',
    code: `async function getProfile(username) {\n  const res = await fetch(\`https://api.github.com/users/\${username}\`);\n  if (!res.ok) throw new Error("User not found");\n  const data = await res.json();\n  return data.login;\n}`,
    expectedOutput: `"priyanshuk-dev"`,
    lineByLine: [
      { snippet: 'async function getProfile(...)', meaning: 'Marks the function so you can use await inside it.' },
      { snippet: 'await fetch(...)', meaning: 'Sends the HTTP request and waits for headers.' },
      { snippet: 'if (!res.ok) throw new Error(...)', meaning: 'Checks HTTP status (200–299) before parsing JSON.' },
      { snippet: 'await res.json()', meaning: 'Parses the response body from JSON text into a JS object.' },
    ],
    commonMistake:
      'Forgetting await before fetch() or res.json(), which logs Promise { <pending> } instead of your actual data.',
    challenge: {
      prompt: 'Wrap an async fetch call in try { ... } catch (err) { console.error(err.message); } so network failures never crash your app.',
      hint1: 'Put both await lines inside try { ... }.',
      hint2: 'In catch (err), log a friendly fallback message.',
      solution: `async function loadSafe(url) {\n  try {\n    const r = await fetch(url);\n    return await r.json();\n  } catch (err) {\n    console.log("Network error:", err.message);\n  }\n}`,
    },
    quiz: {
      question: 'Why do we check if (!res.ok) after fetch()?',
      options: [
        'fetch() only catches network failures, not 404/500 HTTP errors',
        'It makes JSON parse faster',
        'JavaScript requires it to compile',
        'It closes the browser tab',
      ],
      correctIndex: 0,
      explanation: 'fetch() does not reject on HTTP 404 or 500 statuses; checking res.ok catches server errors cleanly.',
    },
  },
  {
    id: 'js-6',
    title: 'Interactive DOM & Events (Browser Power)',
    duration: '8 min',
    explanation:
      'In the browser, JavaScript listens for clicks, typing, and form submits, then updates the page instantly without reloading.',
    mentalModel:
      'Select an element -> Listen for an event -> Update state or text.',
    filename: 'dom_counter.js',
    codeLanguage: 'javascript',
    code: `let clicks = 0;\nconst button = document.querySelector("#like-btn");\n\nbutton?.addEventListener("click", () => {\n  clicks += 1;\n  button.textContent = \`Likes: \${clicks}\`;\n});`,
    expectedOutput: `Button text updates: "Likes: 1", "Likes: 2"...`,
    lineByLine: [
      { snippet: 'document.querySelector("#like-btn")', meaning: 'Finds the element with id="like-btn" in the HTML.' },
      { snippet: 'button?.addEventListener("click", ...)', meaning: 'Runs your callback every time the user clicks the button.' },
      { snippet: 'button.textContent = ...', meaning: 'Safely updates the visible button text.' },
    ],
    commonMistake:
      'Running querySelector before the HTML loads (getting null), or calling handleClick() with () inside addEventListener instead of passing handleClick.',
    challenge: {
      prompt: 'Try editing the Live JavaScript Playground right below! Write a loop or function and click "Run Code" to inspect live output.',
      hint1: 'Use console.log() inside the playground below to print any variable or array.',
      hint2: 'Try introducing a typo on purpose to see the Friendly Error Translator in action!',
      solution: `const greet = (name) => \`Hello, \${name}!\`;\nconsole.log(greet("Builder"));`,
    },
    quiz: {
      question: 'Which property safely inserts plain text into a DOM element?',
      options: ['textContent', 'href', 'valueOf', 'setAttribute'],
      correctIndex: 0,
      explanation: 'textContent updates plain text cleanly without executing raw HTML strings.',
    },
  },
];

const JS_ERRORS = [
  {
    shortTitle: 'ReferenceError: not defined',
    raw: `ReferenceError: userName is not defined`,
    plainMeaning: 'You used a variable named userName before declaring it with const or let (or misspelled it).',
    fix: 'Check exact capitalization (JavaScript is case-sensitive: userName !== username) and declare const userName = "..." above where you use it.',
  },
  {
    shortTitle: 'TypeError: reading undefined',
    raw: `TypeError: Cannot read properties of undefined (reading 'name')`,
    plainMeaning: 'You wrote user.name, but user is currently undefined (often because API data has not arrived yet).',
    fix: 'Use optional chaining user?.name or check if (user) before reading nested properties.',
  },
  {
    shortTitle: 'SyntaxError: Unexpected token',
    raw: `SyntaxError: Unexpected token '}'`,
    plainMeaning: 'There is a mismatched parenthesis ), quote ", or curly brace } nearby.',
    fix: 'Use VS Code’s built-in rainbow bracket colors to match every { with a } and every ( with a ).',
  },
  {
    shortTitle: 'node not recognized',
    raw: `'node' is not recognized as an internal or external command`,
    plainMeaning: 'Node.js is either not installed yet or your terminal was open before installing it.',
    fix: 'Install Node.js LTS from nodejs.org (or winget install OpenJS.NodeJS.LTS), then close and reopen your terminal.',
  },
];

export default function JavaScriptLearn() {
  return (
    <LanguagePageLayout
      badge="Language Academy"
      title="Master"
      gradientTitle="JavaScript"
      subtitle="Set up Node.js LTS, learn modern ES6+ JavaScript step by step, and test code live right inside the browser playground."
      heroIcon={<JavaScriptIcon size={64} style={{ color: '#facc15' }} />}
      stackTags={['Node.js LTS', 'Live JS Playground', '6 Guided Lessons', 'React + Vite', 'Error Translator']}
      osGuides={{
        windows: {
          heading: 'Install Node.js & JavaScript Runtime on Windows',
          officialLabel: 'Download Node.js LTS',
          officialUrl: 'https://nodejs.org/en/download/',
          steps: [
            'Download the LTS (Long-Term Support) installer from nodejs.org or install via winget below.',
            'Keep "Add to PATH" checked so node and npm work in any terminal.',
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
      guidedSection={
        <InteractiveGuide
          storageKey="javascript"
          languageName="JavaScript"
          modules={JS_MODULES}
          commonErrors={JS_ERRORS}
          sandboxSlot={<LiveJsSandbox />}
        />
      }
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
