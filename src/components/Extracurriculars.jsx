import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import ImageModal from './ImageModal';

const Extracurriculars = () => {
  const [modalFile, setModalFile] = useState(null);
  const { certificates, timeline, gallery } = portfolioData.creative;

  return (
    <section id="extracurriculars">
      <div className="container">
        <h2 className="section-title">Creative & Extracurricular Work</h2>
        <p style={style.intro}>
          Beyond programming, I actively engage in creative and interdisciplinary pursuits. These experiences enhance my design thinking and out-of-the-box approaches to complex problem solving.
        </p>
        
        <div style={style.layoutGrid}>
          
          <div style={style.columnLeft}>
             
             <h3 style={style.columnTitle}>Artistic Recognitions</h3>
             <div style={style.certsGrid}>
               {certificates.map((cert, idx) => (
                 <div key={idx} className="card" style={style.certCard}>
                   
                   <div style={style.certImageContainer} onClick={() => setModalFile(cert.image)}>
                      <img 
                        src={cert.image} 
                        alt={cert.title} 
                        style={{...style.certImage, cursor: 'pointer'}} 
                        onError={(e) => {
                          e.target.onerror = null; 
                          if(!e.target.src.includes('.jpg') && !e.target.src.includes('.png') && !e.target.src.includes('.jpeg')) {
                              e.target.src = cert.image + '.jpg';
                          } else {
                              e.target.src = `data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22200%22%20height%3D%22150%22%20fill%3D%22%23f8fafc%22%20viewBox%3D%220%200%20200%20150%22%3E%3Crect%20width%3D%22200%22%20height%3D%22150%22%20fill%3D%22%23e2e8f0%22%2F%3E%3Ctext%20x%3D%22100%22%20y%3D%2275%22%20font-family%3D%22sans-serif%22%20font-size%3D%2212%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3E${cert.title}%3C%2Ftext%3E%3C%2Fsvg%3E`;
                          }
                        }}
                      />
                   </div>

                   <div style={style.certText}>
                     <h4 style={style.certTitle}>{cert.title}</h4>
                     <p style={style.certDesc}>{cert.desc}</p>
                   </div>
                 </div>
               ))}
             </div>

             <h3 style={{...style.columnTitle, marginTop: '4rem'}}>Key Engagements</h3>
             <ul style={style.timelineList}>
               {timeline.map((item, idx) => (
                 <li key={idx} style={style.timelineItem}>
                   <span style={style.timelineDot}></span>
                   {item}
                 </li>
               ))}
             </ul>

          </div>

          <div style={style.columnRight}>
             <h3 style={style.columnTitle}>Artwork Gallery</h3>
             <div style={style.galleryGrid}>
               {gallery.map((img, idx) => (
                 <div key={idx} className="card" style={style.galleryImageWrapper} onClick={() => setModalFile(img)}>
                    <img 
                      src={img} 
                      alt={`Artwork ${idx + 1}`} 
                      style={{...style.galleryImage, cursor: 'pointer'}} 
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = `data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22%23f8fafc%22%20viewBox%3D%220%200%20200%20200%22%3E%3Crect%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22%23f1f5f9%22%2F%3E%3Ctext%20x%3D%22100%22%20y%3D%22100%22%20font-family%3D%22sans-serif%22%20font-size%3D%2212%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3EArt%20${idx+1}%3C%2Ftext%3E%3C%2Fsvg%3E`;
                      }}
                    />
                 </div>
               ))}
             </div>
          </div>
          
        </div>
      </div>
      
      <ImageModal fileUrl={modalFile} onClose={() => setModalFile(null)} />
    </section>
  );
};

const style = {
  intro: {
    color: 'var(--text-muted)',
    marginBottom: '4rem',
    fontSize: '1.1rem',
    maxWidth: '800px',
    lineHeight: '1.6'
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(350px, 1.2fr) minmax(300px, 1.5fr)',
    gap: '4rem',
  },
  columnLeft: {
    display: 'flex',
    flexDirection: 'column',
  },
  columnRight: {
    display: 'flex',
    flexDirection: 'column',
  },
  columnTitle: {
    fontSize: '1.3rem',
    fontWeight: '800',
    marginBottom: '2rem',
    color: 'var(--text-main)',
    borderBottom: '2px solid var(--border-color)',
    paddingBottom: '0.75rem',
  },
  certsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '1.5rem',
  },
  certCard: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  certImageContainer: {
    width: '100%',
    height: '140px',
    backgroundColor: '#f1f5f9',
    borderBottom: '1px solid var(--border-color)',
  },
  certImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  certText: {
    padding: '1.25rem',
  },
  certTitle: {
    fontSize: '0.95rem',
    fontWeight: '700',
    color: 'var(--text-main)',
    marginBottom: '0.5rem',
    lineHeight: '1.3'
  },
  certDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    lineHeight: '1.5'
  },
  timelineList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  timelineItem: {
    position: 'relative',
    paddingLeft: '1.5rem',
    fontSize: '1.05rem',
    color: 'var(--text-main)',
    fontWeight: '500',
  },
  timelineDot: {
    position: 'absolute',
    left: 0,
    top: '8px',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary)',
  },
  galleryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: '1.5rem',
  },
  galleryImageWrapper: {
    aspectRatio: '1', 
    overflow: 'hidden',
    border: '1px solid var(--border-color)',
  },
  galleryImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease',
  }
};

export default Extracurriculars;
