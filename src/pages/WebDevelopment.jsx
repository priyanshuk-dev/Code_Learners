import {
  BookOpen,
  Code2,
  Database,
  Globe,
  Layers,
  Layout,
  Server,
  Terminal,
  Video,
} from 'lucide-react';
import TrackPageLayout from '../components/TrackPageLayout';
import { JavaScriptIcon, PythonIcon } from '../components/BrandIcons';

export default function WebDevelopment() {
  return (
    <TrackPageLayout
      badge="Career Track"
      title="Web"
      gradientTitle="Development"
      subtitle="Master frontend interfaces, backend APIs, databases, and cloud deployment to ship full-stack web applications."
      pillars={[
        { icon: <Layout size={16} />, label: 'Frontend & Backend' },
        { icon: <Globe size={16} />, label: 'Responsive Design' },
        { icon: <Layers size={16} />, label: 'Modern Frameworks' },
      ]}
      stackTags={['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'REST APIs', 'TypeScript', 'Git']}
      technologies={[
        {
          icon: <Layout size={24} />,
          name: 'HTML5 & CSS3',
          desc: 'Semantic structure, accessibility, Flexbox, CSS Grid, and responsive layouts across all screen sizes.',
          tags: ['Semantic HTML', 'Flexbox & Grid', 'Glassmorphism', 'A11y'],
        },
        {
          icon: <JavaScriptIcon size={24} />,
          name: 'JavaScript & TypeScript',
          desc: 'DOM manipulation, async fetch calls, ES modules, and type-safe application logic.',
          tags: ['ES6+', 'Async/Await', 'Fetch API', 'TypeScript'],
        },
        {
          icon: <Code2 size={24} />,
          name: 'React & Vite',
          desc: 'Component architecture, hooks, client-side routing, and fast production bundling.',
          tags: ['Components', 'Hooks', 'React Router', 'State'],
        },
        {
          icon: <Server size={24} />,
          name: 'Node.js & Express',
          desc: 'Build scalable REST APIs, authentication flows, and server-side business logic.',
          tags: ['REST APIs', 'Middleware', 'Auth', 'JSON'],
        },
        {
          icon: <PythonIcon size={24} />,
          name: 'Python (Flask / Django)',
          desc: 'Rapid backend development with clean routing, templates, and strong ecosystem libraries.',
          tags: ['Flask', 'FastAPI', 'Django', 'ORMs'],
        },
        {
          icon: <Database size={24} />,
          name: 'SQL & NoSQL Databases',
          desc: 'Model relational schemas in PostgreSQL or flexible documents in MongoDB.',
          tags: ['PostgreSQL', 'MongoDB', 'Migrations', 'Indexing'],
        },
      ]}
      roles={[
        {
          icon: <Layout size={24} />,
          title: 'Frontend Developer',
          bullets: [
            'Build accessible, responsive interfaces with React and modern CSS',
            'Optimize Core Web Vitals, bundle sizes, and 60 FPS animations',
            'Integrate REST and GraphQL APIs cleanly with state management',
          ],
        },
        {
          icon: <Server size={24} />,
          title: 'Backend Developer',
          bullets: [
            'Design secure REST APIs, authentication, and rate limiting',
            'Manage relational & NoSQL databases with clean queries',
            'Handle background jobs, caching, and deployment pipelines',
          ],
        },
        {
          icon: <Layers size={24} />,
          title: 'Full-Stack Engineer',
          bullets: [
            'Own features end-to-end from UI components to database tables',
            'Configure CI/CD, environment variables, and cloud hosting',
            'Collaborate across design, testing, and production monitoring',
          ],
        },
      ]}
      roadmap={[
        {
          title: 'Web Fundamentals (Weeks 1–4)',
          items: [
            'Semantic HTML5 forms, landmarks, and accessibility basics',
            'Modern CSS layouts using Flexbox, Grid, and responsive media queries',
            'Git & GitHub version control workflow',
          ],
        },
        {
          title: 'JavaScript & React (Weeks 5–10)',
          items: [
            'DOM events, async/await, and Fetch API integration',
            'React components, props, state, hooks, and React Router',
            'Build 2–3 interactive portfolio projects',
          ],
        },
        {
          title: 'Backend, Databases & Deployment (Weeks 11–16)',
          items: [
            'Build a REST API with Node.js/Express or Python/Flask',
            'Persist data in PostgreSQL or MongoDB with user auth',
            'Deploy frontend on Netlify/Vercel and backend on Render/Railway',
          ],
        },
      ]}
      resources={[
        {
          icon: <BookOpen size={24} />,
          title: 'Official Docs & Free Curricula',
          links: [
            { label: 'MDN Web Docs', url: 'https://developer.mozilla.org/' },
            { label: 'freeCodeCamp', url: 'https://www.freecodecamp.org/' },
            { label: 'The Odin Project', url: 'https://www.theodinproject.com/' },
            { label: 'React Official Docs', url: 'https://react.dev/' },
          ],
        },
        {
          icon: <Terminal size={24} />,
          title: 'Practice Challenges',
          links: [
            { label: 'Frontend Mentor', url: 'https://www.frontendmentor.io/' },
            { label: 'Codewars', url: 'https://www.codewars.com/' },
            { label: 'LeetCode', url: 'https://leetcode.com/' },
            { label: 'HackerRank', url: 'https://www.hackerrank.com/' },
          ],
        },
        {
          icon: <Video size={24} />,
          title: 'Top Video Channels',
          links: [
            { label: 'Traversy Media', url: 'https://www.youtube.com/c/TraversyMedia' },
            { label: 'Web Dev Simplified', url: 'https://www.youtube.com/c/WebDevSimplified' },
            { label: 'The Net Ninja', url: 'https://www.youtube.com/c/TheNetNinja' },
            { label: 'Frontend Masters', url: 'https://frontendmasters.com/' },
          ],
        },
      ]}
      marketStats={[
        { value: '1.9B+', label: 'Websites Worldwide' },
        { value: '63%', label: 'Devs Using JS/TS' },
        { value: 'Full-Stack', label: 'Highest Startup Demand' },
        { value: '100%', label: 'Remote-Friendly Field' },
      ]}
    />
  );
}
