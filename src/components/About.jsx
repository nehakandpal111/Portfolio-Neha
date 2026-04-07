import React from 'react';
import { portfolioData } from '../data/portfolioData';

const About = () => {
  const { aboutFacts } = portfolioData;

  return (
    <section id="about" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div style={style.aboutLayout}>
          
          <div style={style.textContent}>
            <p style={style.paragraph}>
              I am a <strong>Tech-driven, Product-aware, and Execution-focused</strong> professional. With a strong foundation in Computer Science, my unique hybrid skill set allows me to bridge the gap between complex software engineering, user-centric product thinking, and operational execution.
            </p>
            <p style={style.paragraph}>
              My hands-on experience ranges from developing robust full stack web applications and designing <strong>KPI-focused dashboards</strong>, to driving <strong>experimentation, A/B testing</strong>, and supporting cross-functional innovation programs. By acting as a nexus between development and strategy, I ensure that technical solutions map perfectly to real-world business objectives and user needs.
            </p>
            <p style={style.paragraph}>
              Whether I am coordinating campaigns, defining product experiments, or securely integrating REST APIs, my approach remains the same: I deliver reliable, scalable, and data-driven results designed to foster long-term growth and technical excellence.
            </p>
            
            <div style={style.factGrid}>
              {aboutFacts && aboutFacts.map((fact, idx) => (
                <div key={idx} style={style.factCard}>
                  <span style={style.factLabel}>{fact.label}</span>
                  <span style={style.factValue}>{fact.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={style.imageContainer}>
             <img 
                src="/projects/profile-photo.JPG" 
                alt="Profile" 
                style={style.image} 
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22350%22%20viewBox%3D%220%200%20300%20350%22%3E%3Crect%20width%3D%22300%22%20height%3D%22350%22%20fill%3D%22%23e2e8f0%22%20%2F%3E%3Cpath%20d%3D%22M150%20175a40%2040%200%201%200%200-80%2040%2040%200%200%200%200%2080zm0%2020c-44.2%200-80%2026.9-80%2060v20h160v-20c0-33.1-35.8-60-80-60z%22%20fill%3D%22%2394a3b8%22%2F%3E%3C%2Fsvg%3E";
                }}
              />
          </div>

        </div>
      </div>
    </section>
  );
};

const style = {
  aboutLayout: {
    display: 'flex',
    gap: '4rem',
    alignItems: 'center',
    flexWrap: 'wrap-reverse',
  },
  textContent: {
    flex: '2 1 500px',
  },
  paragraph: {
    marginBottom: '1.5rem',
    fontSize: '1.05rem',
    color: 'var(--text-muted)',
    lineHeight: '1.7',
  },
  factGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '1rem',
    marginTop: '2.5rem',
  },
  factCard: {
    backgroundColor: 'var(--bg-color)',
    border: '1px solid var(--border-color)',
    padding: '1rem 1.5rem',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
  },
  factLabel: {
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: 'var(--primary)',
    marginBottom: '0.35rem',
    fontWeight: '600',
  },
  factValue: {
    fontSize: '1rem',
    fontWeight: '600',
    color: 'var(--text-main)',
    lineHeight: '1.3'
  },
  imageContainer: {
    flex: '1 1 300px',
    display: 'flex',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    maxWidth: '350px',
    borderRadius: '16px',
    boxShadow: 'var(--shadow-lg)',
    border: '1px solid var(--border-color)',
  }
};

export default About;
