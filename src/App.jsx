import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Cards from './pages/Cards';
import About from './pages/About';
import Contact from './pages/Contact';
import WebDevelopment from './pages/WebDevelopment';
import MobileApps from './pages/MobileApps';
import CloudComputing from './pages/CloudComputing';
import AiMl from './pages/AiMl';
import PythonLearn from './pages/PythonLearn';
import JavaScriptLearn from './pages/JavaScriptLearn';
import CppLearn from './pages/CppLearn';
import VscodeLearn from './pages/VscodeLearn';

const ThreeBackground = lazy(() => import('./components/ThreeBackground'));

export default function App() {
  return (
    <Router>
      <div className="app-shell">
        <Suspense fallback={null}>
          <ThreeBackground />
        </Suspense>
        <ScrollToTop />
        <div className="app-content">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cards" element={<Cards />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/web-development" element={<WebDevelopment />} />
              <Route path="/mobile-apps" element={<MobileApps />} />
              <Route path="/cloud-computing" element={<CloudComputing />} />
              <Route path="/ai-ml" element={<AiMl />} />
              <Route path="/python-learn" element={<PythonLearn />} />
              <Route path="/javascript-learn" element={<JavaScriptLearn />} />
              <Route path="/cpp-learn" element={<CppLearn />} />
              <Route path="/vscode-learn" element={<VscodeLearn />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}
