import { useEffect, useState, useRef, useMemo } from "react";
import { portfolioData } from "./data/portfolioData";
import "./styles.css";

const formatNumber = (value) => String(value).padStart(2, "0");

// Custom Hook for 3D Tilt Effect
function TiltCard({ children, className }) {
  const cardRef = useRef(null);
  
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 15;
    const y = (e.clientY - top - height / 2) / -15;
    cardRef.current.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `rotateY(0deg) rotateX(0deg)`;
    cardRef.current.style.transition = `transform 0.5s ease-out`;
  };

  const handleMouseEnter = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transition = `none`;
  };

  return (
    <div 
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
    >
      {children}
    </div>
  );
}

function App() {
  const portfolio = portfolioData;
  const projects = useMemo(() => portfolio.projects || [], [portfolio]);
  const skills = useMemo(() => portfolio.skills || [], [portfolio]);

  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const handleMouseOver = (e) => {
      if (e.target.tagName.toLowerCase() === 'a' || e.target.tagName.toLowerCase() === 'button' || e.target.closest('a') || e.target.closest('button')) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };
    window.addEventListener("mouseover", handleMouseOver);
    return () => window.removeEventListener("mouseover", handleMouseOver);
  }, []);

  const initials = portfolio.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <div 
        className="cursor-glow" 
        style={{ left: mousePos.x, top: mousePos.y }}
      />
      <div 
        className="cursor-dot" 
        style={{ 
          left: mousePos.x, 
          top: mousePos.y,
          transform: `translate(-50%, -50%) scale(${hovered ? 0 : 1})`
        }}
      />
      <div 
        className="cursor-ring" 
        style={{ 
          left: mousePos.x, 
          top: mousePos.y,
          transform: `translate(-50%, -50%) scale(${hovered ? 1.5 : 1})`,
          borderColor: hovered ? 'var(--accent-2)' : 'rgba(0, 229, 255, 0.5)'
        }}
      />

      <div className="container">
        <header>
          <div className="logo">
            <span />
            {portfolio.name}
          </div>
          <nav>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section className="hero">
          <p className="tagline">System Online // {portfolio.title}</p>
          <h1><span className="gradient-text">Architecting</span> the future.</h1>
          <p className="hero-description">
            {portfolio.about} Location: {portfolio.location}.
          </p>
        </section>

        <section id="work" className="projects">
          <h2 className="section-title">
            <span className="number">01</span>
            <span className="gradient-text">Selected Builds</span>
          </h2>

          <div className="project-grid">
            {projects.map((project, index) => (
              <TiltCard key={project.title} className="project-card">
                <div className="project-inner">
                  <div className="project-head">
                    <span className="project-num">{formatNumber(index + 1)}</span>
                    <div className="project-links">
                      {project.repoUrl && (
                        <a href={project.repoUrl} target="_blank" rel="noreferrer" title="Source Code">
                          {'< >'}
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" title="Live Site">
                          {'↗'}
                        </a>
                      )}
                    </div>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack?.map((item) => (
                      <span key={`${project.title}-${item}`}>{item}</span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>
      </div>

      <section className="skills-marquee-container">
        <div className="skills-marquee">
          {/* Double array for seamless loop */}
          {[...skills, ...skills, ...skills].map((skill, index) => (
            <span key={`${skill}-${index}`} className="skill-item">{skill}</span>
          ))}
        </div>
      </section>

      <div className="container">
        <section id="contact" className="contact-section">
          <h2>Let's build something <span className="gradient-text">insane</span>.</h2>
          <a href={`mailto:${portfolio.email}`} className="btn-crazy">
            Initialize Sequence
          </a>
        </section>
      </div>
    </>
  );
}

export default App;
