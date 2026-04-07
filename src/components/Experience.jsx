import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Experience = () => {
  const { experience } = portfolioData;

  if (!experience || experience.length === 0) return null;

  return (
    <section id="experience" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        
        <div style={style.timeline}>
          {experience.map((exp, idx) => (
            <div key={idx} className="card" style={style.expCard}>
              <div style={style.headerWrapper}>
                <div style={style.titleArea}>
                  <h3 style={style.role}>{exp.role}</h3>
                  <div style={style.companyWrapper}>
                    <h4 style={style.company}>{exp.company}</h4>
                    <span className="badge badge-primary" style={style.badge}>{exp.period}</span>
                  </div>
                </div>
              </div>
              
              <p style={style.description}>{exp.description}</p>
              
              <ul style={style.highlightList}>
                {exp.highlights.map((item, i) => (
                  <li key={i} style={style.highlightItem}>
                    <span style={style.bullet}></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const style = {
  timeline: {
    maxWidth: '900px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
  },
  expCard: {
    padding: '2.5rem',
    borderLeft: '4px solid var(--primary)',
  },
  headerWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1.5rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  titleArea: {
    flex: 1,
  },
  role: {
    fontSize: '1.4rem',
    fontWeight: '800',
    color: 'var(--text-main)',
    marginBottom: '0.6rem',
    letterSpacing: '-0.3px',
  },
  companyWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  company: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'var(--primary)',
  },
  badge: {
    fontSize: '0.8rem',
    fontWeight: '700',
    margin: 0,
  },
  description: {
    fontSize: '1.05rem',
    color: 'var(--text-muted)',
    marginBottom: '2rem',
    lineHeight: '1.6',
    fontWeight: '500',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '1.5rem',
  },
  highlightList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  highlightItem: {
    position: 'relative',
    paddingLeft: '1.5rem',
    color: 'var(--text-muted)',
    lineHeight: '1.6',
    fontSize: '0.95rem',
  },
  bullet: {
    position: 'absolute',
    left: '0',
    top: '8px',
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary)',
  }
};

export default Experience;
