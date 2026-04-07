import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  const { engineering, productExecution, businessOps, coreAligned } = portfolioData.skills;

  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">Execution & Expertise</h2>
        <p style={style.intro}>An integrative skill set balancing powerful technical architecture with product, project, and operational execution capabilities.</p>
        
        <div style={style.grid}>
          <div style={style.column}>
            <SkillCategory title="Technical & Full Stack Engineering" skills={engineering} />
            <SkillCategory title="Product, Analytics & Execution" skills={productExecution} />
            <SkillCategory title="Cross-Functional & Business Operations" skills={businessOps} />
          </div>
          
          <div style={style.coreColumn}>
            <div className="card" style={style.coreCard}>
              <h3 style={style.categoryTitle}>Core Competencies</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1rem', lineHeight: '1.6' }}>
                Highly transferable strengths aligned with driving growth, solving complex problems, and optimizing technical processes and products.
              </p>
              <div style={style.coreTagsGrid}>
                {coreAligned && coreAligned.map((skill, index) => (
                  <div key={index} style={style.coreItem}>
                    <svg style={style.checkIcon} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillCategory = ({ title, skills }) => (
  <div style={style.categoryBlock}>
    <h4 style={style.smallerTitle}>{title}</h4>
    <div style={style.badgeContainer}>
      {skills.map((skill, index) => (
         <span key={index} className="badge badge-primary">{skill}</span>
      ))}
    </div>
  </div>
);

const style = {
  intro: {
    color: 'var(--text-muted)',
    maxWidth: '800px',
    marginBottom: '3.5rem',
    fontSize: '1.1rem',
    lineHeight: '1.6'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(350px, 1fr) minmax(350px, 1fr)',
    gap: '3rem',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
  },
  categoryBlock: {
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '2rem',
  },
  smallerTitle: {
    fontSize: '1.25rem',
    marginBottom: '1.25rem',
    color: 'var(--text-main)',
    fontWeight: '700',
    letterSpacing: '-0.3px',
  },
  badgeContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.6rem',
  },
  coreColumn: {
    display: 'flex',
  },
  coreCard: {
    flex: 1,
    padding: '2.5rem',
    borderTop: '4px solid var(--primary)',
    display: 'flex',
    flexDirection: 'column',
  },
  categoryTitle: {
    marginBottom: '0.75rem',
    fontSize: '1.5rem',
    fontWeight: '800',
    color: 'var(--text-main)',
    letterSpacing: '-0.5px',
  },
  coreTagsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.15rem',
  },
  coreItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
    fontSize: '1.05rem',
    color: 'var(--text-main)',
    fontWeight: '600',
  },
  checkIcon: {
    color: 'var(--primary)',
    flexShrink: 0,
  }
};

export default Skills;
