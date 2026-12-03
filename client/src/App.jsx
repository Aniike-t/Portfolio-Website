import React, { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import './App.css';
import Header from './components/Header.jsx';
import { MdLocationOn, MdEmail } from 'react-icons/md';
import WordSlider from './components/WordSlider';
import ProjectsSection from './components/ProjectSection.jsx';
import AboutMe from './components/About.jsx';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import ProjectDetailPage from './components/ProjectDetailPage';
import ScrollToTop from './components/ScrollToTop';
import Analytics from './components/Analytics.jsx';
import Experience from './components/Experience.jsx';
import GamingSection from './components/GamingSection.jsx';
import GrepNowSection from './components/GrepNowSection.jsx';
import GitHubActivity from './components/GitHubActivity';
import ContactSection from './components/ContactSection';
import ScrollIndicator from './components/ScrollIndicator';
import WebsitesSection from './components/WebsitesSection.jsx';
import GramuseApp from './websites/Gramuse/GramuseApp.jsx';
import AureluneApp from './websites/Aurelune/AureluneApp.jsx';
import SEO from './components/SEO.jsx';

const PortfolioLayout = () => {
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      wrapper,
      content,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: true,
    });

    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
    });
    resizeObserver.observe(content);

    return () => {
      resizeObserver.disconnect();
      lenis.destroy();
    };
  }, []);

  return (
    <div className="app">
      <Header />
      <Analytics />

      <main id="main-content" className="scroll-container" ref={wrapperRef}>
        <div ref={contentRef}>
        {/* HERO SECTION */}
        <section id="home" className="section home" aria-label="Introduction">
          <div className="hero-accent-circle" aria-hidden="true"></div>
          <div className="content fade-in">
            <span className="header-aniket">Hello, I'm Aniket Mahajan</span>
            <h1 className="Profession-name">
              Full Stack NLP Developer
            </h1>

            <div className="google-dots-hero" aria-hidden="true">
              <div className="dot dot-blue"></div>
              <div className="dot dot-red"></div>
              <div className="dot dot-yellow"></div>
              <div className="dot dot-green"></div>
            </div>

            <div className="footer-info">
              <a href="mailto:aniketvm1104@gmail.com" className="footer-btn" aria-label="Send email to Aniket">
                <MdEmail size={20} aria-hidden="true" />
                <span>Contact</span>
              </a>
              <div className="footer-btn" aria-label="Location: India">
                <MdLocationOn size={20} aria-hidden="true" />
                <span>India</span>
              </div>
              <a
                href="https://github.com/Aniike-t"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-btn"
                aria-label="View Aniket's GitHub profile"
              >
                <FaGithub size={20} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/aniket-mahajan-275305243/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-btn"
                aria-label="View Aniket's LinkedIn profile"
              >
                <FaLinkedin size={20} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="section about" aria-label="About Me and Technical Skills">
          <div className="content">
            <AboutMe />
          </div>
        </section>

        {/* PORTFOLIO SECTION */}
        <section id="projects" className="section portfolio" aria-label="Projects and Experiments">
          <div className="content">
            <ProjectsSection />
          </div>
        </section>

        {/* WEBSITES SHOWCASE SECTION */}
        <section id="websites" className="section bg-secondary" aria-label="Interactive Websites Showcase">
          <div className="content">
            <WebsitesSection />
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="section contactsection" aria-label="Work Experience and GitHub Activity">
          <div className="content" id="experience-section">
            <Experience />
            <GitHubActivity />
          </div>
        </section>

        {/* GAMING SECTION */}
        <section id="hobbies" className="section bg-secondary" aria-label="Games and Hobbies">
          <div className="content">
            <GamingSection />
          </div>
        </section>

        <GrepNowSection />

        <section id="contact" className="section contact-final" aria-label="Contact and Collaboration">
          <div className="content">
            <ContactSection />
          </div>
        </section>
        </div>
      </main>
      <ScrollIndicator />
    </div>
  );
};

function App() {
  const location = useLocation();

  useEffect(() => {
    // Only run cursor logic on desktop
    if (window.innerWidth <= 768) return;

    const cursor = document.getElementById('cursor');
    if (!cursor) return;

    // Hide custom cursor on website subpages
    if (location.pathname.startsWith('/websites/')) {
      cursor.style.display = 'none';
      document.body.style.cursor = 'auto';
      return;
    } else {
      cursor.style.display = 'block';
      document.body.style.cursor = 'none';
    }

    let mouseX = 0, mouseY = 0, currX = 0, currY = 0;

    const move = e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add('active');
      if (cursor.timeout) clearTimeout(cursor.timeout);
      cursor.timeout = setTimeout(() => {
        cursor.classList.remove('active');
      }, 100);
    };

    const mouseDown = () => cursor.classList.add('clicked');
    const mouseUp = () => cursor.classList.remove('clicked');

    const animate = () => {
      currX += (mouseX - currX) * 0.15;
      currY += (mouseY - currY) * 0.15;
      cursor.style.left = currX + 'px';
      cursor.style.top = currY + 'px';
      requestAnimationFrame(animate);
    };

    const interactives = document.querySelectorAll('.footer-btn, .tech-badge, .project-item, .back-link, .github-button, a, button');

    const onMouseEnter = () => cursor.classList.add('active');
    const onMouseLeave = () => cursor.classList.remove('active');

    interactives.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    });

    document.addEventListener('mousemove', move);
    document.addEventListener('mousedown', mouseDown);
    document.addEventListener('mouseup', mouseUp);
    animate();

    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mousedown', mouseDown);
      document.removeEventListener('mouseup', mouseUp);
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
      if (cursor.timeout) clearTimeout(cursor.timeout);
    };
  }, [location.pathname]);

  return (
    <>
      <SEO />
      <div className="custom-cursor" id="cursor"></div>
      <ScrollToTop />
      <Routes>
        <Route path="/project/:projectId" element={<ProjectDetailPage />} />
        <Route path="/websites/gramuse" element={<GramuseApp />} />
        <Route path="/websites/aurelune" element={<AureluneApp />} />
        <Route path="/" element={<PortfolioLayout />} />
        <Route path="/*" element={<PortfolioLayout />} />
      </Routes>
    </>
  );
}

export default App;
