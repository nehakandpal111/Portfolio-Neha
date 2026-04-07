import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Projects = () => {
  return (
    <section id="projects" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <h2 className="section-title">Featured Engineering Projects</h2>
        
        <div style={style.grid}>
          {portfolioData.projects.map((project) => (
            <div key={project.id} className="card" style={style.card}>
              
              <div style={style.splitLayout}>
                <div style={style.mainContent}>
                  <h3 style={style.projectTitle}>{project.title}</h3>
                  
                  <div style={style.tags}>
                    {project.techStack.map((tech, idx) => (
                      <span key={idx} className="badge">{tech}</span>
                    ))}
                  </div>

                  <div style={style.imageContainer}>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      style={style.image} 
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = `data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22400%22%20viewBox%3D%220%200%20800%20400%22%3E%3Crect%20width%3D%22800%22%20height%3D%22400%22%20fill%3D%22%23f1f5f9%22%20%2F%3E%3Ctext%20x%3D%22400%22%20y%3D%22200%22%20font-family%3D%22sans-serif%22%20font-size%3D%2218%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%20dy%3D%22.3em%22%3EPreview%20Image%3A%20${encodeURIComponent(project.image)}%3C%2Ftext%3E%3C%2Fsvg%3E`;
                      }}
                    />
                  </div>

                  <div style={style.descGrid}>
                     <div>
                        <h4 style={style.descTitle}>Challenge</h4>
                        <p style={style.descText}>{project.problem}</p>
                     </div>
                     <div>
                        <h4 style={style.descTitle}>Outcome & Architecture</h4>
                        <p style={style.descText}>{project.solution}</p>
                     </div>
                  </div>
                  
                  <div style={style.descSection}>
                    <h4 style={style.descTitle}>Technical Implementation</h4>
                    <ul style={style.featureList}>
                      {project.features.map((feature, idx) => (
                        <li key={idx} style={{ marginBottom: '0.4rem' }}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div style={style.descSection}>
                    <h4 style={style.descTitle}>System Impact</h4>
                    <p style={style.descText} className="highlighted-impact"><strong>{project.impact}</strong></p>
                  </div>
                </div>
                
                {/* Recognition Side Panel */}
                <div style={style.sidePanel}>
                  <h4 style={style.panelTitle}>Project Recognition</h4>
                  <div style={style.panelContent}>
                    {project.recognitions.map((rec, i) => (
                      <div key={i} style={style.recItem}>
                        <div style={style.recAward}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: '#fbbf24', marginRight: '6px', flexShrink: 0 }}><path d="M12 15l-2 5l9-5z"></path><circle cx="12" cy="8" r="6"></circle></svg>
                          <span style={{flex: 1}}>{rec.award}</span>
                        </div>
                        <div style={style.recDesc}>{rec.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const style = {
  grid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4rem',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  splitLayout: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 3fr) 1fr',
    gap: '0',
  },
  mainContent: {
    padding: '2.5rem',
  },
  sidePanel: {
    backgroundColor: 'var(--bg-color)',
    borderLeft: '1px solid var(--border-color)',
    padding: '2.5rem 1.5rem',
    display: 'flex',
    flexDirection: 'column',
  },
  imageContainer: {
    width: '100%',
    height: 'auto', // Allow native scaling
    maxHeight: '600px', // INCREASED height for better visibility
    backgroundColor: 'var(--bg-color)',
    borderRadius: '12px',
    border: '1px solid var(--border-color)',
    padding: '1rem', // adds a nice padding so the image breathes
    marginTop: '1.5rem',
    marginBottom: '2rem',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  image: {
    width: '100%',
    maxHeight: '500px', // Gives the image plenty of room
    objectFit: 'contain', // contain ensures the FULL image is visible inside the box without clipping
    display: 'block',
  },
  projectTitle: {
    fontSize: '2rem',
    fontWeight: '800',
    marginBottom: '1rem',
    color: 'var(--text-main)',
  },
  tags: {
    marginBottom: '1rem',
  },
  descGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2rem',
    marginBottom: '1.5rem',
  },
  descSection: {
    marginBottom: '1.5rem',
  },
  descTitle: {
    fontSize: '0.9rem',
    color: 'var(--primary)',
    marginBottom: '0.5rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    fontWeight: '700',
  },
  descText: {
    color: 'var(--text-muted)',
    fontSize: '1rem',
    lineHeight: '1.6',
  },
  featureList: {
    color: 'var(--text-main)',
    fontSize: '0.95rem',
    marginLeft: '1.5rem',
    marginTop: '0.5rem',
  },
  panelTitle: {
    fontSize: '1rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: 'var(--text-main)',
    marginBottom: '1.5rem',
    paddingBottom: '0.5rem',
    borderBottom: '2px solid var(--border-color)',
  },
  panelContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  recItem: {
    backgroundColor: 'var(--bg-card)',
    padding: '1rem',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow-sm)',
  },
  recAward: {
    fontWeight: '700',
    fontSize: '0.9rem',
    color: 'var(--text-main)',
    marginBottom: '0.5rem',
    display: 'flex',
    alignItems: 'flex-start',
    lineHeight: '1.4'
  },
  recDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    paddingLeft: '22px',
    lineHeight: '1.5'
  }
};



export default Projects;
