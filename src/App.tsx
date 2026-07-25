import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Seo } from './components/Seo';
import { ScrollToTop } from './components/ScrollToTop';
import './App.css';

const Home = lazy(() => import('./pages/Home').then((module) => ({ default: module.Home })));
const About = lazy(() => import('./pages/About').then((module) => ({ default: module.About })));
const Skills = lazy(() => import('./pages/Skills').then((module) => ({ default: module.Skills })));
const Projects = lazy(() =>
  import('./pages/Projects').then((module) => ({ default: module.Projects })),
);
const DevOpsConsulting = lazy(() =>
  import('./pages/DevOpsConsulting').then((module) => ({
    default: module.DevOpsConsulting,
  })),
);
const ProjectDetail = lazy(() =>
  import('./pages/ProjectDetail').then((module) => ({ default: module.ProjectDetail })),
);
const Contact = lazy(() =>
  import('./pages/Contact').then((module) => ({ default: module.Contact })),
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((module) => ({ default: module.NotFound })),
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-bg-page text-neutral-200 font-sans">
        <Seo />
        <ScrollToTop />
        <Navbar />
        <Suspense
          fallback={
            <main className="pt-16">
              <div
                className="container-custom min-h-[calc(100vh-4rem)] py-24 font-mono text-sm text-neutral-500"
                role="status"
              >
                Loading page...
              </div>
            </main>
          }
        >
          <main className="pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/devops-consulting" element={<DevOpsConsulting />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
