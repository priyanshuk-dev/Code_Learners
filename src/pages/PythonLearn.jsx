import { BookOpen, Cpu, Database, Globe, Terminal, Video } from 'lucide-react';
import LanguagePageLayout from '../components/LanguagePageLayout';
import InteractiveGuide from '../components/InteractiveGuide';
import { PythonIcon } from '../components/BrandIcons';

const PYTHON_MODULES = [
  {
    id: 'py-1',
    title: 'Your First Script & Running Code',
    duration: '5 min',
    explanation:
      'Before memorizing syntax, learn the loop every Python developer repeats: create a .py file, save it (Ctrl + S), and run it with python filename.py in the terminal.',
    mentalModel:
      'Python reads your file line by line from top to bottom like a recipe. If you forget to save the file first, Python runs the old saved version.',
    filename: 'hello.py',
    codeLanguage: 'python',
    code: `print("Step 1: Python is working!")\nprint(10 + 5)`,
    expectedOutput: `Step 1: Python is working!\n15`,
    lineByLine: [
      { snippet: 'print("Step 1: Python is working!")', meaning: 'Text inside quotes is called a string. print() displays it in the terminal.' },
      { snippet: 'print(10 + 5)', meaning: 'Without quotes, Python treats 10 + 5 as math and prints 15 instead of "10 + 5".' },
    ],
    commonMistake:
      'Running python hello.py from the wrong folder or forgetting to press Ctrl + S before running.',
    challenge: {
      prompt: 'Print your name on line 1 and print the result of 7 * 6 on line 2.',
      hint1: 'Use two separate print() calls—one with quotes for text, one without quotes for numbers.',
      hint2: 'Line 1: print("Your Name") and Line 2: print(7 * 6).',
      solution: `print("Priyanshu")\nprint(7 * 6)`,
    },
    quiz: {
      question: 'What does print("10 + 5") display in the terminal?',
      options: ['15', '10 + 5', 'An error', 'Nothing'],
      correctIndex: 1,
      explanation: 'Anything wrapped in quotes is treated as literal text (a string), not math.',
    },
  },
  {
    id: 'py-2',
    title: 'Variables, Types & f-Strings',
    duration: '6 min',
    explanation:
      'Variables are labeled boxes that store data so you can reuse and change values later. f-strings (f"...") let you drop variables straight inside readable sentences.',
    mentalModel:
      'Think of name = "Alex" as putting the word "Alex" inside a box with a sticky note labeled name.',
    filename: 'variables.py',
    codeLanguage: 'python',
    code: `learner = "Alex"\nlessons_done = 3\nis_ready = True\n\nprint(f"{learner} finished {lessons_done} lessons!")`,
    expectedOutput: `Alex finished 3 lessons!`,
    lineByLine: [
      { snippet: 'learner = "Alex"', meaning: 'A string (str) holds text inside quotes.' },
      { snippet: 'lessons_done = 3', meaning: 'An integer (int) holds whole numbers without quotes.' },
      { snippet: 'is_ready = True', meaning: 'A boolean (bool) is either True or False (capitalized in Python!).' },
      { snippet: 'print(f"{learner}...")', meaning: 'Putting f before quotes lets you insert variables inside {curly braces}.' },
    ],
    commonMistake:
      'Writing true instead of True (Python booleans must start with a capital T or F) or mixing text and numbers with + without converting str(num).',
    challenge: {
      prompt: 'Create variables language = "Python" and hours = 2, then print: "I practiced Python for 2 hours." using an f-string.',
      hint1: 'Start your string with f"..." and wrap the variable names inside { }.',
      hint2: 'print(f"I practiced {language} for {hours} hours.")',
      solution: `language = "Python"\nhours = 2\nprint(f"I practiced {language} for {hours} hours.")`,
    },
    quiz: {
      question: 'Which boolean value is valid in Python?',
      options: ['true', 'TRUE', 'True', '"True"'],
      correctIndex: 2,
      explanation: 'Python booleans are strictly capitalized as True and False without quotes.',
    },
  },
  {
    id: 'py-3',
    title: 'Decisions with If / Elif / Else',
    duration: '6 min',
    explanation:
      'Programs become smart when they make choices. Python uses indentation (4 spaces) instead of curly braces to group what happens inside each branch.',
    mentalModel:
      'Python checks conditions top to bottom and runs ONLY the first branch that evaluates to True.',
    filename: 'decisions.py',
    codeLanguage: 'python',
    code: `score = 85\n\nif score >= 90:\n    print("Grade: A")\nelif score >= 75:\n    print("Grade: B")\nelse:\n    print("Keep practicing!")`,
    expectedOutput: `Grade: B`,
    lineByLine: [
      { snippet: 'if score >= 90:', meaning: 'Ends with a colon : and checks if score is 90 or higher.' },
      { snippet: '    print("Grade: A")', meaning: 'Indented 4 spaces — only runs if the line above was True.' },
      { snippet: 'elif score >= 75:', meaning: '"Else if" — checked only when the first if was False.' },
      { snippet: 'else:', meaning: 'Fallback branch when none of the conditions above matched.' },
    ],
    commonMistake:
      'Forgetting the colon : at the end of if/elif/else, or using = (assignment) instead of == (comparison).',
    challenge: {
      prompt: 'Given age = 19, print "Allowed" if age >= 18, otherwise print "Too young".',
      hint1: 'Use if age >= 18: followed by else:.',
      hint2: 'Remember the colon : and 4 spaces of indentation under each line.',
      solution: `age = 19\nif age >= 18:\n    print("Allowed")\nelse:\n    print("Too young")`,
    },
    quiz: {
      question: 'Which operator checks whether two values are equal in Python?',
      options: ['=', '==', '===', ':='],
      correctIndex: 1,
      explanation: 'Single = assigns a value; double == compares two values for equality.',
    },
  },
  {
    id: 'py-4',
    title: 'Loops (Repeating Tasks Cleanly)',
    duration: '6 min',
    explanation:
      'Never copy-paste the same code 10 times. A for loop walks through items or number ranges automatically, saving hours of manual work.',
    mentalModel:
      'Think of a for loop as a conveyor belt handing your code one item at a time until the list finishes.',
    filename: 'loops.py',
    codeLanguage: 'python',
    code: `skills = ["Variables", "Loops", "Functions"]\n\nfor step, skill in enumerate(skills, start=1):\n    print(f"{step}. {skill}")`,
    expectedOutput: `1. Variables\n2. Loops\n3. Functions`,
    lineByLine: [
      { snippet: 'skills = [...]', meaning: 'A Python list holding 3 strings in order.' },
      { snippet: 'for step, skill in enumerate(skills, start=1):', meaning: 'enumerate() gives both the position number (starting at 1) and the item.' },
      { snippet: '    print(f"{step}. {skill}")', meaning: 'Runs once per item in the list.' },
    ],
    commonMistake:
      'Modifying a list while looping over it directly, or forgetting that range(1, 5) stops at 4 (the end number is excluded).',
    challenge: {
      prompt: 'Use range(1, 6) in a for loop to print numbers 1 through 5.',
      hint1: 'range(start, stop) stops one before stop, so range(1, 6) gives 1, 2, 3, 4, 5.',
      hint2: 'for n in range(1, 6): print(n)',
      solution: `for n in range(1, 6):\n    print(n)`,
    },
    quiz: {
      question: 'What numbers does range(1, 4) produce?',
      options: ['1, 2, 3, 4', '1, 2, 3', '0, 1, 2, 3', '1, 4'],
      correctIndex: 1,
      explanation: 'Python range(start, stop) includes start and excludes stop, so range(1, 4) yields 1, 2, 3.',
    },
  },
  {
    id: 'py-5',
    title: 'Functions (Reusable Building Blocks)',
    duration: '6 min',
    explanation:
      'Functions wrap reusable logic under a clean name so you can test and call it anywhere without repeating yourself.',
    mentalModel:
      'A function is a mini-machine: inputs (parameters) go in, work happens inside, and a result comes back via return.',
    filename: 'functions.py',
    codeLanguage: 'python',
    code: `def calculate_total(price, tax_rate=0.1):\n    return round(price * (1 + tax_rate), 2)\n\nfinal_price = calculate_total(50)\nprint(f"Total: \${final_price}")`,
    expectedOutput: `Total: $55.0`,
    lineByLine: [
      { snippet: 'def calculate_total(price, tax_rate=0.1):', meaning: 'Defines a function with a required price and optional default tax_rate.' },
      { snippet: '    return round(...)', meaning: 'Sends the calculated number back to whoever called the function.' },
      { snippet: 'final_price = calculate_total(50)', meaning: 'Captures the returned value in a variable.' },
    ],
    commonMistake:
      'Using print() inside a function instead of return — which leaves the caller holding None.',
    challenge: {
      prompt: 'Write a function square(num) that returns num * num, then print square(9).',
      hint1: 'Define with def square(num): and use return.',
      hint2: 'def square(num): return num * num',
      solution: `def square(num):\n    return num * num\n\nprint(square(9))`,
    },
    quiz: {
      question: 'What does a Python function return if it has no return statement?',
      options: ['0', 'False', 'None', 'An error'],
      correctIndex: 2,
      explanation: 'Without an explicit return, Python functions automatically return None.',
    },
  },
  {
    id: 'py-6',
    title: 'Mini-Project: CLI Task Tracker',
    duration: '10 min',
    explanation:
      'Combine lists, dictionaries, loops, and functions into a real working terminal task tracker you can run right on your PC.',
    mentalModel:
      'Every real backend app is built on three core operations: store items, list them cleanly, and update their status.',
    filename: 'todo_cli.py',
    codeLanguage: 'python',
    code: `tasks = []\n\ndef add_task(title):\n    tasks.append({"title": title, "done": False})\n\nadd_task("Install Python")\nadd_task("Build first CLI app")\ntasks[0]["done"] = True\n\nfor i, t in enumerate(tasks, 1):\n    mark = "✓" if t["done"] else " "\n    print(f"{i}. [{mark}] {t['title']}")`,
    expectedOutput: `1. [✓] Install Python\n2. [ ] Build first CLI app`,
    lineByLine: [
      { snippet: 'tasks = []', meaning: 'Starts with an empty list of task dictionaries.' },
      { snippet: 'tasks.append({"title": title, "done": False})', meaning: 'Adds a structured dictionary for each new task.' },
      { snippet: 'tasks[0]["done"] = True', meaning: 'Marks the first task (index 0) as completed.' },
    ],
    commonMistake:
      'Forgetting that list indexes start at 0, so the first item is tasks[0], not tasks[1].',
    challenge: {
      prompt: 'Extend this script by adding a function count_pending() that returns how many tasks still have done == False.',
      hint1: 'Loop through tasks and increment a counter whenever not t["done"].',
      hint2: 'sum(1 for t in tasks if not t["done"]) works cleanly in one line!',
      solution: `def count_pending():\n    return sum(1 for t in tasks if not t["done"])\n\nprint("Pending:", count_pending())`,
    },
    quiz: {
      question: 'Which index accesses the very first element of a Python list?',
      options: ['tasks[1]', 'tasks[0]', 'tasks[-1]', 'tasks.first'],
      correctIndex: 1,
      explanation: 'Python uses zero-based indexing, so index 0 is always the first element.',
    },
  },
];

const PYTHON_ERRORS = [
  {
    shortTitle: 'python not recognized',
    raw: `'python' is not recognized as an internal or external command`,
    plainMeaning: 'Windows cannot find Python because "Add python.exe to PATH" was unchecked during install.',
    fix: 'Re-run the Python installer, click Modify/Repair, and ensure "Add Python to environment variables" is checked—or run via winget install Python.Python.3.12 and reopen your terminal.',
  },
  {
    shortTitle: 'IndentationError',
    raw: `IndentationError: expected an indented block after 'if' statement`,
    plainMeaning: 'The line right after if / for / def / else needs 4 leading spaces so Python knows it belongs inside that block.',
    fix: 'Press Tab (4 spaces) before the code inside the block. Never mix tabs and spaces in the same file.',
  },
  {
    shortTitle: 'SyntaxError: invalid syntax',
    raw: `SyntaxError: expected ':'`,
    plainMeaning: 'You likely forgot the colon : at the end of if, elif, else, for, while, or def—or missed a closing quote/parenthesis on the previous line.',
    fix: 'Look at the line pointed to by the ^ caret AND the line right above it for missing :, ), or ".',
  },
  {
    shortTitle: 'TypeError: str + int',
    raw: `TypeError: can only concatenate str (not "int") to str`,
    plainMeaning: 'You tried gluing text and a number together using + like "Age: " + 20.',
    fix: 'Use an f-string instead: print(f"Age: {age}") — cleaner and automatically formats numbers.',
  },
];

export default function PythonLearn() {
  return (
    <LanguagePageLayout
      badge="Language Academy"
      title="Learn"
      gradientTitle="Python"
      subtitle="Install Python cleanly on Windows, macOS, or Linux, follow 6 interactive beginner lessons with error translations, and build your first project."
      heroIcon={<PythonIcon size={64} style={{ color: '#38bdf8' }} />}
      stackTags={['Python 3.12+', '6 Guided Lessons', 'pip & venv', 'Flask / FastAPI', 'Error Translator']}
      osGuides={{
        windows: {
          heading: 'Install Python on Windows 10 / 11',
          officialLabel: 'Download from python.org',
          officialUrl: 'https://www.python.org/downloads/',
          steps: [
            'Open the official python.org downloads page or install in one command using winget below.',
            'If using the GUI installer, check "Add python.exe to PATH" on the first screen before clicking Install Now.',
            'Open a new PowerShell window and verify the installation with python --version.',
          ],
          commandTitle: 'PowerShell (winget)',
          command: `winget install Python.Python.3.12\npython --version\npip --version`,
        },
        macos: {
          heading: 'Install Python on macOS',
          officialLabel: 'macOS Python Docs',
          officialUrl: 'https://docs.python.org/3/using/mac.html',
          steps: [
            'Install Homebrew (if not already installed) or download the Universal2 macOS installer from python.org.',
            'Run brew install python in Terminal so python3 and pip3 stay cleanly updated.',
            'Verify everything works by running python3 --version.',
          ],
          commandTitle: 'macOS Terminal (Homebrew)',
          command: `brew install python\npython3 --version\npip3 --version`,
        },
        linux: {
          heading: 'Install Python on Linux',
          officialLabel: 'Linux Python Docs',
          officialUrl: 'https://docs.python.org/3/using/unix.html',
          steps: [
            'Most Linux distros ship Python 3 pre-installed. Update your package index and install pip + venv support.',
            'Always create isolated virtual environments with python3 -m venv .venv per project.',
            'Verify your setup with python3 --version.',
          ],
          commandTitle: 'Ubuntu / Debian Terminal',
          command: `sudo apt update\nsudo apt install -y python3 python3-pip python3-venv\npython3 --version`,
        },
      }}
      guidedSection={
        <InteractiveGuide
          storageKey="python"
          languageName="Python"
          modules={PYTHON_MODULES}
          commonErrors={PYTHON_ERRORS}
        />
      }
      librariesTitle="Essential Python Libraries (Next Steps)"
      libraries={[
        {
          icon: <Globe size={24} />,
          name: 'Flask & FastAPI',
          desc: 'Lightweight and high-performance web frameworks for building REST APIs and backends.',
          tags: ['Web APIs', 'Routing', 'JSON'],
        },
        {
          icon: <Database size={24} />,
          name: 'Pandas & NumPy',
          desc: 'Fast tabular data analysis, CSV/Excel processing, and numerical computing.',
          tags: ['DataFrames', 'Vectors', 'Analytics'],
        },
        {
          icon: <Cpu size={24} />,
          name: 'PyTorch & Scikit-learn',
          desc: 'Train machine learning models and deep neural networks with clean Python APIs.',
          tags: ['AI / ML', 'Tensors', 'Models'],
        },
      ]}
      resources={[
        {
          icon: <BookOpen size={24} />,
          title: 'Official Docs & Tutorials',
          links: [
            { label: 'Official Python Tutorial', url: 'https://docs.python.org/3/tutorial/' },
            { label: 'Python Standard Library', url: 'https://docs.python.org/3/library/' },
            { label: 'Codecademy Python 3', url: 'https://www.codecademy.com/learn/learn-python-3' },
            { label: 'Awesome Python Directory', url: 'https://github.com/vinta/awesome-python' },
          ],
        },
        {
          icon: <Terminal size={24} />,
          title: 'Interactive Practice',
          links: [
            { label: 'Exercism Python Track', url: 'https://exercism.org/tracks/python' },
            { label: 'HackerRank Python', url: 'https://www.hackerrank.com/domains/python' },
            { label: 'Coursera Python Courses', url: 'https://www.coursera.org/courses?query=python' },
            { label: 'Udemy Python Topics', url: 'https://www.udemy.com/topic/python/' },
          ],
        },
        {
          icon: <Video size={24} />,
          title: 'Recommended Channels',
          links: [
            { label: 'Corey Schafer', url: 'https://www.youtube.com/c/Coreyms' },
            { label: 'Tech With Tim', url: 'https://www.youtube.com/c/TechWithTim' },
            { label: 'ProgrammingKnowledge', url: 'https://www.youtube.com/c/ProgrammingKnowledge' },
            { label: 'Python Reference', url: 'https://docs.python.org/3/reference/' },
          ],
        },
      ]}
    />
  );
}
