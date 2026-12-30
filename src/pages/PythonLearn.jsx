import { BookOpen, Cpu, Database, Globe, Sparkles, Terminal, Video } from 'lucide-react';
import LanguagePageLayout from '../components/LanguagePageLayout';
import { PythonIcon } from '../components/BrandIcons';

export default function PythonLearn() {
  return (
    <LanguagePageLayout
      badge="Language Academy"
      title="Learn"
      gradientTitle="Python"
      subtitle="Install Python cleanly on Windows, macOS, or Linux, run your first script in minutes, and explore web, automation, and AI libraries."
      heroIcon={<PythonIcon size={64} style={{ color: '#38bdf8' }} />}
      stackTags={['Python 3.12+', 'pip & venv', 'Flask / FastAPI', 'Pandas & PyTorch', 'Automation']}
      osGuides={{
        windows: {
          heading: 'Install Python on Windows 10 / 11',
          officialLabel: 'Download from python.org',
          officialUrl: 'https://www.python.org/downloads/',
          steps: [
            'Open the official python.org downloads page or install in one command using winget below.',
            'If using the GUI installer, check "Add python.exe to PATH" on the first screen before clicking Install Now.',
            'Open PowerShell or Command Prompt and verify the installation with python --version.',
          ],
          commandTitle: 'PowerShell (winget)',
          command: `winget install Python.Python.3.12\npython --version\npip --version`,
        },
        macos: {
          heading: 'Install Python on macOS',
          officialLabel: 'macOS Python Docs',
          officialUrl: 'https://docs.python.org/3/using/mac.html',
          steps: [
            'Install Homebrew (if not already installed) or download the official Universal2 macOS installer from python.org.',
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
      starterCode={{
        heading: 'Your First Python Program',
        subtitle: 'Create a virtual environment, save this file as hello.py, and run python hello.py.',
        filename: 'hello.py',
        language: 'python',
        code: `languages = ["Python", "JavaScript", "C++"]

for index, lang in enumerate(languages, start=1):
    print(f"{index}. Learning {lang} step by step")`,
      }}
      librariesTitle="Essential Python Libraries"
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
