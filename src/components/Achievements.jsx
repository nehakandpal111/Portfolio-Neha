import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import ImageModal from './ImageModal';

const Achievements = () => {
  const [activeTab, setActiveTab] = useState('topWins');
  const [modalFile, setModalFile] = useState(null);
  
  const { topWins, highlightCertificate, participationImages, academic, exhibitions } = portfolioData.achievements;
  
  const renderTopWins = () => (
    <div style={style.grid}>
      {topWins.map((item, idx) => (
        <div key={idx} className="card" style={{...style.card, borderTop: '4px solid var(--primary)'}}>
          
          <div style={style.imageContainer} onClick={() => setModalFile(item.image)}>
             <img 
               src={item.image}
               alt={item.title}
               style={{...style.winsImage, cursor: 'pointer'}}
               onError={(e) => {
                 e.target.onerror = null; 
                 e.target.src = `data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22200%22%20fill%3D%22%23f8fafc%22%20viewBox%3D%220%200%20300%20200%22%3E%3Crect%20width%3D%22300%22%20height%3D%22200%22%20fill%3D%22%23f1f5f9%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22100%22%20font-family%3D%22sans-serif%22%20font-size%3D%2214%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3E${encodeURIComponent(item.title)}%3C%2Ftext%3E%3C%2Fsvg%3E`;
               }}
             />
          </div>

          <div style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={style.cardHeader}>
              <h4 style={style.title}>{item.title}</h4>
              <span className="badge badge-primary" style={style.awardBadge}>{item.award}</span>
            </div>
            <p style={style.description}>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderParticipation = () => (
    <div>
      <div className="card" style={style.highlightWrap}>
        <div style={style.highlightImgBox} onClick={() => setModalFile(highlightCertificate.image)}>
           <img 
              src={highlightCertificate.image} 
              alt={highlightCertificate.title} 
              style={{...style.smallWinsImage, cursor: 'pointer'}} 
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = `data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22200%22%20fill%3D%22%23f8fafc%22%20viewBox%3D%220%200%20300%20200%22%3E%3Crect%20width%3D%22300%22%20height%3D%22200%22%20fill%3D%22%23f1f5f9%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22100%22%20font-family%3D%22sans-serif%22%20font-size%3D%2216%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EInspire%20Award%3C%2Ftext%3E%3C%2Fsvg%3E`;
              }}
           />
        </div>
        <div style={{ padding: '1.5rem', flex: '1 1 250px' }}>
           <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '0.4rem', color: 'var(--text-main)' }}>{highlightCertificate.title}</h3>
           <p style={{ color: 'var(--text-muted)', lineHeight: '1.5', fontSize: '0.95rem' }}>{highlightCertificate.description}</p>
        </div>
      </div>
      
      <div style={{ ...style.grid, gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
        {participationImages.map((img, idx) => (
          <div key={idx} className="card" style={style.galleryItem} onClick={() => setModalFile(img)}>
             <img 
                src={img} 
                alt={`Participation Certificate ${idx + 1}`} 
                style={{...style.galleryImage, cursor: 'pointer'}} 
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = `data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22200%22%20fill%3D%22%23f8fafc%22%20viewBox%3D%220%200%20300%20200%22%3E%3Crect%20width%3D%22300%22%20height%3D%22200%22%20fill%3D%22%23f1f5f9%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22100%22%20font-family%3D%22sans-serif%22%20font-size%3D%2212%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3E${img.split('/').pop()}%3C%2Ftext%3E%3C%2Fsvg%3E`;
                }}
              />
          </div>
        ))}
      </div>
    </div>
  );

  const renderList = (items) => (
    <div className="card" style={{ padding: '2.5rem' }}>
      <ul style={style.bulletList}>
        {items.map((item, idx) => (
          <li key={idx} style={style.bulletItem}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: 'var(--primary)', marginTop: '2px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span style={{ fontSize: '1.05rem', fontWeight: '500', color: 'var(--text-main)' }}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section id="achievements">
      <div className="container">
        <h2 className="section-title">Achievements & Recognition</h2>
        
        <div style={style.tabs}>
          <button className={`btn ${activeTab === 'topWins' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('topWins')}>
            Top Wins
          </button>
          <button className={`btn ${activeTab === 'participation' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('participation')}>
            Participation & Exposure
          </button>
          <button className={`btn ${activeTab === 'academic' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('academic')}>
            Academic Distinction
          </button>
          <button className={`btn ${activeTab === 'exhibitions' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('exhibitions')}>
            Innovation Exhibitions
          </button>
        </div>
        
        <div className="tab-content animate-fade-in" key={activeTab}>
          {activeTab === 'topWins' && renderTopWins()}
          {activeTab === 'participation' && renderParticipation()}
          {activeTab === 'academic' && renderList(academic)}
          {activeTab === 'exhibitions' && renderList(exhibitions)}
        </div>
      </div>
      
      <ImageModal fileUrl={modalFile} onClose={() => setModalFile(null)} />
    </section>
  );
};

const style = {
  tabs: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'flex-start',
    marginBottom: '3rem',
    flexWrap: 'wrap',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '2.5rem',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    overflow: 'hidden'
  },
  highlightWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginBottom: '2.5rem',
    border: '1px solid var(--primary)', 
    maxWidth: '700px',
  },
  highlightImgBox: {
    flex: '0 0 220px', 
    backgroundColor: '#f1f5f9',
    height: '160px', 
    borderRight: '1px solid var(--border-color)'
  },
  smallWinsImage: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    padding: '0.5rem',
  },
  imageContainer: {
    width: '100%',
    height: '220px',
    borderBottom: '1px solid var(--border-color)',
    backgroundColor: '#f1f5f9'
  },
  winsImage: {
    width: '100%',
    height: '100%',
    objectFit: 'contain', 
    boxShadow: 'inset 0 -1px 4px rgba(0,0,0,0.05)'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '1.25rem',
    fontWeight: '700',
    flex: 1,
    paddingRight: '1rem',
    lineHeight: '1.3'
  },
  awardBadge: {
    margin: 0,
    whiteSpace: 'nowrap',
    fontWeight: '700',
  },
  description: {
    color: 'var(--text-muted)',
    fontSize: '0.95rem',
    lineHeight: '1.6',
    flexGrow: 1,
  },
  galleryItem: {
    overflow: 'hidden',
    cursor: 'pointer',
    aspectRatio: '4/3', 
    padding: '0.5rem', 
    backgroundColor: 'var(--bg-card)'
  },
  galleryImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover', 
    borderRadius: '4px',
    transition: 'transform 0.2s',
  },
  bulletList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  bulletItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1rem',
  }
};

export default Achievements;
