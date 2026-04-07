import React, { useState } from 'react';
import ImageModal from './ImageModal';

const ResumePreview = () => {
  const [modalFile, setModalFile] = useState(null);

  const handleOpenResume = (e) => {
    e.preventDefault();
    setModalFile('/docs/Neha_Resume.pdf');
  };

  return (
    <section id="resume" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <h2 className="section-title">Resume Preview</h2>
        
        <div style={style.card} className="card">
          <div style={style.header}>
            <div>
              <h3 style={style.title}>Neha - Technical Developer Resume</h3>
              <p style={style.subtitle}>Updated version available for ATS scanning.</p>
            </div>
            <div style={style.actions}>
              <button onClick={handleOpenResume} className="btn btn-primary" style={{ display: 'flex', gap: '8px', border: 'none', fontFamily: 'inherit', cursor: 'pointer' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                View Full Resume
              </button>
            </div>
          </div>
          
          <div style={style.previewArea} onClick={handleOpenResume}>
            <div style={style.placeholder}>
              <div style={style.placeholderHeader}></div>
              <div style={style.placeholderLine}></div>
              <div style={style.placeholderLine}></div>
              <div style={{...style.placeholderLine, width: '60%'}}></div>
              
              <div style={style.placeholderBlock}></div>
              <div style={style.placeholderLine}></div>
              <div style={{...style.placeholderLine, width: '80%'}}></div>
              <div style={{...style.placeholderLine, width: '40%'}}></div>
            </div>
            
            <div style={style.overlay}>
               <button onClick={handleOpenResume} className="btn btn-outline" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', fontFamily: 'inherit', cursor: 'pointer' }}>
                 Open PDF Viewer
               </button>
            </div>
          </div>

        </div>
      </div>
      
      <ImageModal fileUrl={modalFile} onClose={() => setModalFile(null)} />
    </section>
  );
};

const style = {
  card: {
    maxWidth: '900px',
    margin: '0 auto',
    overflow: 'hidden',
  },
  header: {
    padding: '2rem',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  title: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--text-main)',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: 'var(--text-muted)',
    marginTop: '0.25rem',
  },
  actions: {},
  previewArea: {
    position: 'relative',
    height: '400px',
    backgroundColor: '#f1f5f9',
    overflow: 'hidden',
    padding: '3rem',
    cursor: 'pointer',
  },
  placeholder: {
    opacity: 0.5,
  },
  placeholderHeader: {
    height: '30px',
    width: '40%',
    backgroundColor: '#cbd5e1',
    marginBottom: '2rem',
    borderRadius: '4px',
  },
  placeholderLine: {
    height: '16px',
    width: '90%',
    backgroundColor: '#e2e8f0',
    marginBottom: '1rem',
    borderRadius: '4px',
  },
  placeholderBlock: {
    height: '40px',
    width: '30%',
    backgroundColor: '#cbd5e1',
    marginTop: '3rem',
    marginBottom: '1.5rem',
    borderRadius: '4px',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(to bottom, rgba(241, 245, 249, 0) 0%, rgba(241, 245, 249, 1) 100%)',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingBottom: '3rem',
  }
};

export default ResumePreview;
