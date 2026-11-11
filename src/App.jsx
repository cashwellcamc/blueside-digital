import { Routes, Route, Link } from 'react-router-dom';
import LeftPanel from './components/LeftPanel';
import RightPanel from './components/RightPanel';
import BlogPage from './pages/BlogPage';
import ArticlePage from './pages/ArticlePage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import PortfolioPage from './pages/PortfolioPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';

function HomePage() {
  return (
    <div className="shell ready">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <LeftPanel />
      <RightPanel />
    </div>
  );
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<ArticlePage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
      <footer className="global-footer">
        <nav className="global-footer-nav" aria-label="Footer navigation">
          {[
            { to: '/blog',          label: 'Blog' },
            { to: '/about',         label: 'About' },
            { to: '/portfolio',     label: 'Portfolio' },
            { to: '/case-studies',  label: 'Case Studies' },
            { to: '/contact',       label: 'Contact' },
          ].map(({ to, label }) => (
            <Link key={to} to={to} className="global-footer-link">{label}</Link>
          ))}
        </nav>
        <p className="global-footer-copy">© {new Date().getFullYear()} Blueside Digital. All rights reserved.</p>
      </footer>
    </>
  );
}
