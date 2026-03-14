import React, { useEffect } from 'react';
import './App.css';

import aiAssistantImg from './assets/ai-assistant.png';
import nebulakicksImg from './assets/nebulakicks.png';
import feroxtravelerImg from './assets/feroxtraveler.png';

import avatarImg from './assets/avatar.jpg';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));

    // Cursor Trail Logic
    const dots = [];
    const dotCount = 10;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let rafId;

    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement('div');
      dot.className = i === 0 ? 'cursor-dot cursor-dot-main' : 'cursor-dot';
      document.body.appendChild(dot);
      dots.push({ 
        element: dot, 
        x: mouseX, 
        y: mouseY,
      });
    }

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      let curX = mouseX;
      let curY = mouseY;

      dots.forEach((dot, index) => {
        // Snappy lead dot, smoother trailing dots
        const smoothing = index === 0 ? 0.25 : 0.15;
        
        dot.x += (curX - dot.x) * smoothing;
        dot.y += (curY - dot.y) * smoothing;
        
        const scale = index === 0 ? 1 : 1 - (index / dotCount) * 0.7;
        const opacity = index === 0 ? 1 : 0.6 - (index / dotCount) * 0.5;
        
        dot.element.style.transform = `translate(${dot.x}px, ${dot.y}px) translate(-50%, -50%) scale(${scale})`;
        dot.element.style.opacity = opacity;
        
        curX = dot.x;
        curY = dot.y;
      });
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
      dots.forEach(dot => dot.element.remove());
    };
  }, []);

  return (
    <div className="portfolio">
      <div className="hero-bg-visual"></div>
      <nav className="navbar">
        <div className="nav-logo">ARJUNLAL.K</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#work">Works</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-content text-reveal">
            <p className="hero-tagline">Software Engineer & Freelancer</p>
            <h1 className="heading-xl">Crafting digital experiences that matter.</h1>
            <p className="hero-description text-secondary">
              Turning complex logic into elegant, functional software. Based in Kerala, India.
            </p>
            <div className="hero-cta">
              <a href="#work" className="btn btn-primary">View My Work</a>
            </div>
          </div>
        </section>

        <section id="work" className="work-section">
          <h2 className="heading-lg animate-on-scroll">Featured Projects</h2>
          <div className="projects-grid">
            <ProjectCard 
              title="AI Assistant (Hologram)"
              category="AI & Future Interface"
              description="A futuristic AI assistant with voice and camera integration."
              link="https://github.com/arjuxlal/AI-Assistant"
              image={aiAssistantImg}
            />
            <ProjectCard 
              title="NebulaKicks"
              category="E-Commerce Platform"
              description="A premium shopping experience for high-end sneakers."
              link="https://github.com/arjuxlal/NebulaKicks"
              image={nebulakicksImg}
            />
            <ProjectCard 
              title="FeroxTraveler"
              category="Travel Solution"
              description="Simplifying travel planning with a modern interface."
              link="https://github.com/arjuxlal/FeroxTraveler"
              image={feroxtravelerImg}
            />
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="about-grid">
            <div className="about-image-container animate-on-scroll">
              <img src={avatarImg} alt="Arjunlal K" />
            </div>
            <div className="about-text animate-on-scroll">
              <span className="about-label">About Me</span>
              <h2 className="heading-lg">Beyond the work</h2>
              <p>
                I'm Arjunlal.K, a passionate Software Engineer based in Kerala, India. I specialize in building digital solutions that are both functional and visually stunning. With 6 months of freelance experience, I've had the pleasure of working on diverse projects that challenge my creativity and technical skills.
              </p>
              <br />
              <p>
                When I'm not designing or coding, you'll find me exploring the beautiful landscapes of Kerala, trekking, or tinkering with new AI tools. I believe that every line of code tells a story, and I'm here to make sure those stories are impactful.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section animate-on-scroll">
          <h2 className="heading-xl">Let's build something great.</h2>
          <div className="contact-info">
            <a href="mailto:arjunlal543k210@gmail.com" className="email-link">arjunlal543k210@gmail.com</a>
            <div className="social-links">
              <a href="https://github.com/arjuxlal">GitHub</a>
              <a href="https://www.linkedin.com/in/arjun-lal-8a793b322">LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 ARJUNLAL.K. All rights reserved.</p>
        <p className="scroll-note">Thanks for scrolling!</p>
      </footer>
    </div>
  );
}

function ProjectCard({ title, category, description, link, image }) {
  return (
    <div className="project-card animate-on-scroll">
      <div className="project-image">
        {image && <img src={image} alt={title} />}
      </div>
      <div className="project-info">
         <span className="project-category">{category}</span>
         <h3 className="project-title">{title}</h3>
         <p className="project-desc">{description}</p>
         <a href={link} className="project-link" target="_blank" rel="noopener noreferrer">View Project →</a>
      </div>
    </div>
  );
}

export default App;
