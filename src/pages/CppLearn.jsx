import { BookOpen, Cpu, Gauge, Layers, Terminal, Video } from 'lucide-react';
import LanguagePageLayout from '../components/LanguagePageLayout';
import InteractiveGuide from '../components/InteractiveGuide';
import { CppIcon } from '../components/BrandIcons';

const CPP_MODULES = [
  {
    id: 'cpp-1',
    title: 'Compile & Run Cycle (Two-Step Workflow)',
    duration: '5 min',
    explanation:
      'Unlike Python or JavaScript, C++ must be compiled into a native machine executable first before you run it. That extra 1-second compile step is why C++ runs blazingly fast.',
    mentalModel:
      'Compile once with g++ (translates human C++ into CPU instructions), then run the resulting program.',
    filename: 'main.cpp',
    codeLanguage: 'cpp',
    code: `#include <iostream>\n\nint main() {\n    std::cout << "Hello from modern C++!" << std::endl;\n    return 0;\n}`,
    expectedOutput: `Hello from modern C++!`,
    lineByLine: [
      { snippet: '#include <iostream>', meaning: 'Imports input/output tools so std::cout works.' },
      { snippet: 'int main() { ... }', meaning: 'Every C++ program starts executing right inside main().' },
      { snippet: 'std::cout << "..." << std::endl;', meaning: 'Sends text to the terminal screen.' },
      { snippet: 'return 0;', meaning: 'Tells your OS the program finished cleanly with zero errors.' },
    ],
    commonMistake:
      'Editing main.cpp and running ./main without re-compiling with g++ first—so you keep seeing the old output!',
    challenge: {
      prompt: 'Print two separate lines: your name on line 1, and "Learning C++20" on line 2.',
      hint1: 'Use \\n or std::endl between the two std::cout statements.',
      hint2: 'Don’t forget the semicolon ; at the end of every statement!',
      solution: `#include <iostream>\n\nint main() {\n    std::cout << "Priyanshu\\n";\n    std::cout << "Learning C++20\\n";\n    return 0;\n}`,
    },
    quiz: {
      question: 'Which function is the required starting point of every C++ program?',
      options: ['start()', 'init()', 'main()', 'run()'],
      correctIndex: 2,
      explanation: 'The operating system always begins running a C++ binary at main().',
    },
  },
  {
    id: 'cpp-2',
    title: 'Strong Types & Variables',
    duration: '6 min',
    explanation:
      'C++ asks you to declare what type of data a variable holds (int, double, bool, std::string). This lets the compiler catch bugs early and optimize memory.',
    mentalModel:
      'Declaring types is like choosing exact container sizes (int for whole numbers, double for decimals, std::string for text) before packing.',
    filename: 'types.cpp',
    codeLanguage: 'cpp',
    code: `#include <iostream>\n#include <string>\n\nint main() {\n    std::string course = "C++ Foundations";\n    int level = 2;\n    double gpa = 3.95;\n    std::cout << course << " - Level " << level << " (" << gpa << ")\\n";\n    return 0;\n}`,
    expectedOutput: `C++ Foundations - Level 2 (3.95)`,
    lineByLine: [
      { snippet: '#include <string>', meaning: 'Required header to use std::string text variables.' },
      { snippet: 'int level = 2;', meaning: 'Stores whole numbers (32-bit integer).' },
      { snippet: 'double gpa = 3.95;', meaning: 'Stores high-precision decimal numbers.' },
    ],
    commonMistake:
      'Using single quotes \'hello\' for strings—in C++, single quotes are ONLY for a single character like \'A\'; use double quotes "hello" for strings.',
    challenge: {
      prompt: 'Create int a = 12, int b = 5, and print a / b vs 12.0 / 5 to see integer division!',
      hint1: 'In C++, dividing two ints throws away the decimal remainder.',
      hint2: 'Use double result = 12.0 / 5; to preserve decimals.',
      solution: `#include <iostream>\nint main() {\n    int a = 12, b = 5;\n    std::cout << a / b << " vs " << (12.0 / b) << "\\n";\n    return 0;\n}`,
    },
    quiz: {
      question: 'What does 7 / 2 evaluate to in C++ when both are int?',
      options: ['3.5', '3', '4', 'Compiler error'],
      correctIndex: 1,
      explanation: 'Integer division truncates the decimal fraction, so 7 / 2 equals 3.',
    },
  },
  {
    id: 'cpp-3',
    title: 'Conditionals & Loops',
    duration: '6 min',
    explanation:
      'Control flow in C++ uses crisp curly braces { } for if/else branches, for loops, and range-based loops.',
    mentalModel:
      'Range-based for (auto x : list) gives you Python-like readability with full native C++ speed.',
    filename: 'control.cpp',
    codeLanguage: 'cpp',
    code: `#include <iostream>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        if (i % 2 == 0) {\n            std::cout << i << " is even\\n";\n        }\n    }\n    return 0;\n}`,
    expectedOutput: `2 is even\n4 is even`,
    lineByLine: [
      { snippet: 'for (int i = 1; i <= 5; i++)', meaning: 'Starts at 1, repeats while <= 5, adds 1 after each pass.' },
      { snippet: 'if (i % 2 == 0)', meaning: 'Checks if remainder when divided by 2 is 0 (even number).' },
    ],
    commonMistake:
      'Using <= vs < by mistake (off-by-one error), or writing if (i % 2 == 0); with a stray semicolon right after the condition!',
    challenge: {
      prompt: 'Print a countdown from 5 down to 1 using for (int i = 5; i >= 1; i--).',
      hint1: 'Use i-- instead of i++ to count backward.',
      hint2: 'Stop condition is i >= 1.',
      solution: `#include <iostream>\nint main() {\n    for (int i = 5; i >= 1; i--) {\n        std::cout << i << "...\\n";\n    }\n    return 0;\n}`,
    },
    quiz: {
      question: 'What happens if you accidentally write if (x > 10); { std::cout << "Big"; }?',
      options: [
        'It only prints when x > 10',
        '"Big" ALWAYS prints because the ; ends the if statement early',
        'It loops forever',
        'Nothing prints',
      ],
      correctIndex: 1,
      explanation: 'A semicolon directly after if (...) creates an empty statement, making the { ... } block run unconditionally!',
    },
  },
  {
    id: 'cpp-4',
    title: 'Functions & Pass by Reference (&)',
    duration: '7 min',
    explanation:
      'Functions organize your code cleanly. Passing big objects with const auto& (reference) avoids making slow unnecessary copies.',
    mentalModel:
      'Passing by value hands someone a photocopy; passing by reference (&) lets them read or update the original without copying.',
    filename: 'functions.cpp',
    codeLanguage: 'cpp',
    code: `#include <iostream>\n#include <string>\n\nvoid celebrate(const std::string& name) {\n    std::cout << "Great work, " << name << "!\\n";\n}\n\nint main() {\n    celebrate("Developer");\n    return 0;\n}`,
    expectedOutput: `Great work, Developer!`,
    lineByLine: [
      { snippet: 'void celebrate(...)', meaning: 'void means this function prints an action and returns no value.' },
      { snippet: 'const std::string& name', meaning: 'Reads name efficiently by reference without copying the string.' },
    ],
    commonMistake:
      'Defining a helper function AFTER main() without declaring its prototype above main() first.',
    challenge: {
      prompt: 'Write int maxOfTwo(int a, int b) that returns the larger integer and call it from main().',
      hint1: 'Use return (a > b) ? a : b; or a clean if/else.',
      hint2: 'Put maxOfTwo above main() so main() knows it exists.',
      solution: `#include <iostream>\nint maxOfTwo(int a, int b) {\n    return (a > b) ? a : b;\n}\nint main() {\n    std::cout << maxOfTwo(14, 29) << "\\n";\n    return 0;\n}`,
    },
    quiz: {
      question: 'Why use const std::string& as a function parameter?',
      options: [
        'It deletes the original string',
        'It avoids copying large strings while guaranteeing the function cannot modify it',
        'It converts strings to integers',
        'It only works on Windows',
      ],
      correctIndex: 1,
      explanation: 'const T& gives zero-copy speed AND compiler-enforced safety against accidental mutation.',
    },
  },
  {
    id: 'cpp-5',
    title: 'Modern STL: std::vector & Range Loops',
    duration: '7 min',
    explanation:
      'Skip fragile old C-style arrays! Modern C++ uses std::vector, which automatically grows, knows its own .size(), and cleans up memory safely.',
    mentalModel:
      'std::vector is C++’s supercharged, safe, resizable list.',
    filename: 'vectors.cpp',
    codeLanguage: 'cpp',
    code: `#include <iostream>\n#include <vector>\n#include <string>\n\nint main() {\n    std::vector<std::string> skills = {"Syntax", "Functions", "STL Vectors"};\n    skills.push_back("Algorithms");\n\n    for (const auto& s : skills) {\n        std::cout << "- " << s << "\\n";\n    }\n    return 0;\n}`,
    expectedOutput: `- Syntax\n- Functions\n- STL Vectors\n- Algorithms`,
    lineByLine: [
      { snippet: 'std::vector<std::string> skills', meaning: 'Creates a dynamic list that holds strings.' },
      { snippet: 'skills.push_back("Algorithms")', meaning: 'Appends a new item cleanly to the end.' },
      { snippet: 'for (const auto& s : skills)', meaning: 'Iterates safely over every element without manual indexes.' },
    ],
    commonMistake:
      'Accessing skills[skills.size()]—valid indexes stop at skills.size() - 1!',
    challenge: {
      prompt: 'Create a std::vector<int> scores = {80, 92, 75}, add 100 with push_back, and compute the sum.',
      hint1: 'Keep int total = 0; and add total += s; inside a range loop.',
      hint2: 'Print total after the loop ends.',
      solution: `#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> scores = {80, 92, 75};\n    scores.push_back(100);\n    int total = 0;\n    for (int s : scores) total += s;\n    std::cout << "Sum: " << total << "\\n";\n    return 0;\n}`,
    },
    quiz: {
      question: 'Which method adds a new element to the end of a std::vector?',
      options: ['append()', 'add()', 'push_back()', 'insert_last()'],
      correctIndex: 2,
      explanation: 'std::vector uses .push_back(value) to append an item to the end.',
    },
  },
  {
    id: 'cpp-6',
    title: 'Memory Safety: Smart Pointers Preview',
    duration: '8 min',
    explanation:
      'You do NOT need raw new/delete memory headaches in modern C++. Use std::unique_ptr or stack objects so memory frees automatically when scopes end (RAII).',
    mentalModel:
      'RAII means resources clean themselves up automatically the moment their variable leaves { }—zero memory leaks.',
    filename: 'smart_ptr.cpp',
    codeLanguage: 'cpp',
    code: `#include <iostream>\n#include <memory>\n#include <string>\n\nint main() {\n    auto title = std::make_unique<std::string>("CodeLearners C++20");\n    std::cout << *title << "\\n";\n    return 0; // Automatically freed here!\n}`,
    expectedOutput: `CodeLearners C++20`,
    lineByLine: [
      { snippet: '#include <memory>', meaning: 'Enables modern smart pointers like std::unique_ptr.' },
      { snippet: 'std::make_unique<std::string>(...)', meaning: 'Allocates safely with one single owner.' },
      { snippet: '*title', meaning: 'Dereferences the pointer to read the underlying string.' },
    ],
    commonMistake:
      'Using raw new without delete, which causes memory leaks. Always prefer stack variables or std::make_unique.',
    challenge: {
      prompt: 'Compile this file with warnings turned ON: g++ -std=c++20 -Wall -Wextra smart_ptr.cpp -o app',
      hint1: '-Wall -Wextra tells the compiler to catch subtle beginner mistakes early.',
      hint2: 'Always aim for 0 warnings when compiling!',
      solution: `g++ -std=c++20 -Wall -Wextra smart_ptr.cpp -o app && ./app`,
    },
    quiz: {
      question: 'Which compiler flags help catch hidden beginner mistakes in g++ / clang++?',
      options: ['-Wall -Wextra', '-O0 -quiet', '-hide-errors', '-fast'],
      correctIndex: 0,
      explanation: '-Wall and -Wextra enable valuable compiler warnings that catch uninitialized variables and logic bugs.',
    },
  },
];

const CPP_ERRORS = [
  {
    shortTitle: 'g++ not found',
    raw: `g++: The term 'g++' is not recognized`,
    plainMeaning: 'Your C++ compiler is not installed or its bin folder was not added to your system PATH.',
    fix: 'On Windows, install MSYS2, run pacman -S mingw-w64-ucrt-x86_64-gcc, add C:\\msys64\\ucrt64\\bin to PATH, and restart your terminal.',
  },
  {
    shortTitle: "expected ';'",
    raw: `error: expected ';' before 'return'`,
    plainMeaning: 'You forgot a semicolon ; at the end of the line RIGHT ABOVE the line number shown.',
    fix: 'Check the line immediately preceding the reported error and add the missing ;.',
  },
  {
    shortTitle: 'undefined reference to main',
    raw: `undefined reference to 'WinMain' / 'main'`,
    plainMeaning: 'You either forgot to save the file (Ctrl + S) before compiling, or forgot to write int main().',
    fix: 'Save your .cpp file first (check for the unsaved dot in VS Code’s tab), confirm int main() exists, then run g++ again.',
  },
  {
    shortTitle: 'cout was not declared',
    raw: `error: 'cout' was not declared in this scope`,
    plainMeaning: 'C++ places standard utilities inside the std namespace.',
    fix: 'Add #include <iostream> at the top and write std::cout instead of bare cout.',
  },
];

export default function CppLearn() {
  return (
    <LanguagePageLayout
      badge="Language Academy"
      title="Master"
      gradientTitle="C++"
      subtitle="Install GCC, Clang, or MSVC properly on your OS, master modern C++20 through 6 step-by-step modules, and decode compiler errors fast."
      heroIcon={<CppIcon size={64} style={{ color: '#60a5fa' }} />}
      stackTags={['C++17 / C++20', '6 Guided Lessons', 'STL Vectors', 'RAII & Smart Pointers', 'Error Translator']}
      osGuides={{
        windows: {
          heading: 'Install C++ Compiler on Windows 10 / 11',
          officialLabel: 'MinGW-w64 / MSYS2',
          officialUrl: 'https://www.mingw-w64.org/',
          steps: [
            'Install MSYS2 via winget (recommended for clean g++ + gdb) OR install Visual Studio Build Tools for MSVC.',
            'Inside MSYS2 UCRT64 terminal, install the mingw-w64-ucrt-x86_64-gcc toolchain and add C:\\msys64\\ucrt64\\bin to Windows PATH.',
            'Verify in a new PowerShell window by running g++ --version.',
          ],
          commandTitle: 'PowerShell + MSYS2 UCRT64',
          command: `winget install MSYS2.MSYS2\n# Then inside MSYS2 UCRT64 terminal:\npacman -S --needed base-devel mingw-w64-ucrt-x86_64-toolchain\ng++ --version`,
        },
        macos: {
          heading: 'Install C++ Tools on macOS',
          officialLabel: 'Apple Xcode CLI Tools',
          officialUrl: 'https://developer.apple.com/documentation/xcode/',
          steps: [
            'Open Terminal and install Apple Command Line Tools, which includes Apple Clang (clang++).',
            'Optionally install GNU GCC or CMake via Homebrew if a project specifically requires g++.',
            'Verify your compiler with clang++ --version.',
          ],
          commandTitle: 'macOS Terminal',
          command: `xcode-select --install\nclang++ --version`,
        },
        linux: {
          heading: 'Install C++ Compiler on Linux',
          officialLabel: 'GCC Official Docs',
          officialUrl: 'https://gcc.gnu.org/install/',
          steps: [
            'Install the build-essential package (includes g++, gcc, and make) plus gdb for debugging.',
            'Compile any C++ file with -std=c++20 -Wall -Wextra flags enabled for clean warnings.',
            'Verify with g++ --version.',
          ],
          commandTitle: 'Ubuntu / Debian Terminal',
          command: `sudo apt update\nsudo apt install -y build-essential gdb cmake\ng++ --version`,
        },
      }}
      guidedSection={
        <InteractiveGuide
          storageKey="cpp"
          languageName="C++"
          modules={CPP_MODULES}
          commonErrors={CPP_ERRORS}
        />
      }
      librariesTitle="Core C++ Ecosystem & Tooling"
      libraries={[
        {
          icon: <Layers size={24} />,
          name: 'C++ Standard Library (STL)',
          desc: 'Battle-tested containers (vector, unordered_map), iterators, and fast sorting algorithms.',
          tags: ['std::vector', 'Algorithms', 'Smart Pointers'],
        },
        {
          icon: <Gauge size={24} />,
          name: 'CMake & Ninja',
          desc: 'Cross-platform build system standard used across C++ libraries, games, and engines.',
          tags: ['Build System', 'Cross-Platform', 'Targets'],
        },
        {
          icon: <Cpu size={24} />,
          name: 'Boost & Modern Frameworks',
          desc: 'High-performance networking (Asio), math, and real-time graphics libraries.',
          tags: ['Systems', 'Game Dev', 'Low Latency'],
        },
      ]}
      resources={[
        {
          icon: <BookOpen size={24} />,
          title: 'Best C++ References',
          links: [
            { label: 'LearnCpp.com (Best Beginner Guide)', url: 'https://www.learncpp.com/' },
            { label: 'cppreference.com', url: 'https://en.cppreference.com/w/' },
            { label: 'ISO C++ Foundation', url: 'https://isocpp.org/' },
            { label: 'Visual Studio Build Tools', url: 'https://visualstudio.microsoft.com/visual-cpp-build-tools/' },
          ],
        },
        {
          icon: <Terminal size={24} />,
          title: 'Projects & Practice',
          links: [
            { label: 'Exercism C++ Track', url: 'https://exercism.org/tracks/cpp' },
            { label: 'Build Your Own X', url: 'https://github.com/codecrafters-io/build-your-own-x' },
            { label: 'Awesome C++ List', url: 'https://github.com/fffaraz/awesome-cpp' },
            { label: 'Codecademy C++', url: 'https://www.codecademy.com/learn/learn-c-plus-plus' },
          ],
        },
        {
          icon: <Video size={24} />,
          title: 'Recommended Video Series',
          links: [
            { label: 'The Cherno (C++ Series)', url: 'https://www.youtube.com/@TheCherno' },
            { label: 'Caleb Curry C++', url: 'https://www.youtube.com/c/CalebCurry' },
            { label: 'ProgrammingKnowledge', url: 'https://www.youtube.com/c/ProgrammingKnowledge' },
            { label: 'Coursera C++ Courses', url: 'https://www.coursera.org/courses?query=c%2B%2B' },
          ],
        },
      ]}
    />
  );
}
