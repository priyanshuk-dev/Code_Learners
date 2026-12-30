import { BookOpen, Cpu, Gauge, Layers, Terminal, Video } from 'lucide-react';
import LanguagePageLayout from '../components/LanguagePageLayout';
import { CppIcon } from '../components/BrandIcons';

export default function CppLearn() {
  return (
    <LanguagePageLayout
      badge="Language Academy"
      title="Master"
      gradientTitle="C++"
      subtitle="Install GCC, Clang, or MSVC properly on your OS, compile modern C++20 code, and master STL, memory, and performance."
      heroIcon={<CppIcon size={64} style={{ color: '#60a5fa' }} />}
      stackTags={['C++17 / C++20', 'GCC / Clang / MSVC', 'STL Containers', 'CMake', 'Algorithms']}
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
      starterCode={{
        heading: 'Compile & Run Your First C++20 Program',
        subtitle: 'Save as main.cpp, then run: g++ -std=c++20 main.cpp -o main && ./main',
        filename: 'main.cpp',
        language: 'cpp',
        code: `#include <iostream>
#include <vector>
#include <string>

int main() {
    std::vector<std::string> skills = {"Pointers", "STL Vectors", "Algorithms"};
    for (const auto& skill : skills) {
        std::cout << "Mastering: " << skill << "\\n";
    }
    return 0;
}`,
      }}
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
