import React, { useEffect } from 'react';

const ImageModal = ({ fileUrl, onClose }) => {
  useEffect(() => {
    if (fileUrl) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [fileUrl]);

  if (!fileUrl) return null;

  const isPdf = fileUrl.toLowerCase().endsWith('.pdf');

  return (
    <div style={style.overlay} onClick={onClose}>
      <button style={style.closeButton} onClick={onClose} aria-label="Close fullscreen">
         <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>

      <div style={style.contentWrapper} onClick={(e) => e.stopPropagation()}>
         {isPdf ? (
            <iframe 
                src={fileUrl} 
                style={style.pdfViewer} 
                title="Document Preview"
            />
         ) : (
            <img 
                src={fileUrl} 
                style={style.image} 
                alt="Fullscreen Preview" 
            />
         )}
      </div>
    </div>
  );
};

const style = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99999,
    padding: '2rem',
    cursor: 'zoom-out'
  },
  contentWrapper: {
    position: 'relative',
    maxWidth: '95vw',
    maxHeight: '95vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'default'
  },
  closeButton: {
    position: 'absolute',
    top: '25px',
    right: '35px',
    background: 'none',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
    padding: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: '50%',
    transition: 'background-color 0.2s',
    zIndex: 100000
  },
  image: {
    maxHeight: '90vh',
    maxWidth: '90vw',
    objectFit: 'contain',
    borderRadius: '8px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.6)',
  },
  pdfViewer: {
    width: '85vw',
    height: '85vh',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#fff',
  }
};

export default ImageModal;
