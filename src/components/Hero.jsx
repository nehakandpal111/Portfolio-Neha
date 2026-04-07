import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
  const { name, title, summary } = portfolioData.personal;

  return (
    <section id="hero" style={style.heroSection}>
      <div className="container" style={style.heroLayout}>
        <div className="hero-content animate-fade-in" style={style.textContent}>
          <div style={style.statusTag}>
            <span style={style.statusDot}></span>
            Actively building scalable web applications
          </div>
          <h1 style={style.title}>
            Hi, I'm {name}.
          </h1>
          <h2 style={style.subtitle}>{title}</h2>
          <p style={style.summary}>{summary}</p>
          
          <div style={style.keywords}>
            {['React', 'Node.js', 'API Integration', 'Full Stack'].map((kw, i) => (
              <span key={i} style={style.keyword}>{kw}</span>
            ))}
          </div>
          
          <div style={style.buttons}>
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="/docs/Neha_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline">View Resume</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
        
        <div className="hero-image animate-fade-in" style={{ animationDelay: '0.2s', flex: '1 1 350px', display: 'flex', justifyContent: 'center' }}>
          <div style={style.imageWrapper}>
            <img 
              src="/projects/profile-photo.JPG" 
              alt="Profile" 
              style={style.image} 
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22%23e2e8f0%22%20%2F%3E%3Cpath%20d%3D%22M200%20200a50%2050%200%201%200%200-100%2050%2050%200%200%200%200%20100zm0%2025c-55.2%200-100%2033.6-100%2075v25h200v-25c0-41.4-44.8-75-100-75z%22%20fill%3D%22%2394a3b8%22%2F%3E%3C%2Fsvg%3E";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const style = {
  heroSection: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    paddingTop: '80px',
  },
  heroLayout: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap-reverse',
    gap: '3rem',
  },
  textContent: {
    flex: '1 1 500px',
  },
  statusTag: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '0.4rem 0.8rem',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    borderRadius: '999px',
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    marginBottom: '1.5rem',
    fontWeight: '500',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    backgroundColor: '#10b981', /* Green dot */
    borderRadius: '50%',
    marginRight: '8px',
  },
  title: {
    fontSize: '3.5rem',
    fontWeight: '800',
    marginBottom: '0.5rem',
    letterSpacing: '-1px',
    color: 'var(--text-main)',
  },
  subtitle: {
    fontSize: '1.75rem',
    color: 'var(--primary)',
    marginBottom: '1.5rem',
    fontWeight: '600',
  },
  summary: {
    fontSize: '1.1rem',
    color: 'var(--text-muted)',
    marginBottom: '1.5rem',
    maxWidth: '600px',
    lineHeight: '1.7',
  },
  keywords: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginBottom: '2.5rem',
  },
  keyword: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    padding: '4px 10px',
    borderLeft: '2px solid var(--border-color)',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  },
  buttons: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  imageWrapper: {
    width: '350px',
    height: '350px',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-lg)',
    border: '1px solid var(--border-color)',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  }
};

export default Hero;
