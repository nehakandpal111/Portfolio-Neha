import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import ImageModal from './ImageModal';

const Patents = () => {
  const [modalFile, setModalFile] = useState(null);

  return (
    <section id="patents" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <h2 className="section-title">Patents & Innovation</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3.5rem', fontSize: '1.1rem', maxWidth: '800px' }}>
          Technical solutions addressing real-world safety and infrastructure challenges through inventive system design. My filed patents reflect a deep understanding of combining physical sensor data with predictive algorithms.
        </p>

        <div style={style.grid}>
          {portfolioData.patents.map((patent) => (
            <div key={patent.id} className="card" style={style.card}>
              
              <div style={style.cardContent}>
                <div style={style.header}>
                  <h3 style={style.title}>{patent.title}</h3>
                  <span className="badge badge-primary" style={style.statusBadge}>{patent.status}</span>
                </div>
                <p style={style.description}>{patent.description}</p>
              </div>

              <div style={style.imageContainer} onClick={() => setModalFile(patent.image)}>
                <img 
                  src={patent.image} 
                  alt={patent.title} 
                  style={{...style.image, cursor: 'pointer'}} 
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22500%22%20height%3D%22350%22%20viewBox%3D%220%200%20500%20350%22%3E%3Crect%20width%3D%22500%22%20height%3D%22350%22%20fill%3D%22%23f1f5f9%22%20%2F%3E%3Cpath%20d%3D%22M200%2050h100v200H200z%22%20fill%3D%22%23fff%22%20stroke%3D%22%23cbd5e1%22%20stroke-width%3D%222%22%2F%3E%3Cpath%20d%3D%22M215%2080h70M215%20110h70M215%20140h40%22%20stroke%3D%22%23cbd5e1%22%20stroke-width%3D%222%22%2F%3E%3Ctext%20x%3D%22250%22%20y%3D%22180%22%20font-family%3D%22sans-serif%22%20font-size%3D%2216%22%20font-weight%3D%22bold%22%20fill%3D%22%2394a3b8%22%20text-anchor%3D%22middle%22%3E" + encodeURIComponent(patent.title.substring(0,25)) + "...%3C%2Ftext%3E%3C%2Fsvg%3E";
                  }}
                />
              </div>

            </div>
          ))}

          <div className="card" style={{...style.card, borderStyle: 'dashed', borderColor: 'var(--border-color)', backgroundColor: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '350px'}}>
            <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>+ Innovation Work In Progress</p>
          </div>
        </div>
      </div>
      
      <ImageModal fileUrl={modalFile} onClose={() => setModalFile(null)} />
    </section>
  );
};

const style = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '3rem',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    overflow: 'hidden',
  },
  cardContent: {
    padding: '2.5rem',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    marginBottom: '1rem',
  },
  title: {
    fontSize: '1.4rem',
    fontWeight: '800',
    marginBottom: '1rem',
    lineHeight: '1.4',
    color: 'var(--text-main)',
  },
  statusBadge: {
    marginBottom: '1rem',
  },
  description: {
    color: 'var(--text-muted)',
    fontSize: '1.05rem',
    lineHeight: '1.6',
    flexGrow: 1,
  },
  imageContainer: {
    width: '100%',
    height: '350px', 
    backgroundColor: '#f8fafc',
    borderTop: '1px solid var(--border-color)',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'top', 
  }
};

export default Patents;
