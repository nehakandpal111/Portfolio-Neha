import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  const { email, linkedin, github } = portfolioData.personal;

  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-title" style={{ textAlign: 'center' }}>Let's Connect</h2>
        
        <div style={style.container}>
          <div style={style.infoBox} className="card">
            
            <p style={style.text}>
              I am currently open to new opportunities as a <strong>Full Stack Developer / Technical Developer</strong>. 
              <br/>Whether you have a technical role, a collaborative project, or just a question, I’m eager to connect and build something impactful.
            </p>
            
            <div style={style.linksList}>
              <a href={`mailto:${email}`} style={style.linkItem} className="btn btn-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px' }}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                Send Email
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" style={style.linkItem} className="btn btn-outline">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px' }}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                LinkedIn
              </a>
              <a href={github} target="_blank" rel="noopener noreferrer" style={style.linkItem} className="btn btn-outline">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px' }}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                GitHub
              </a>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

const style = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  infoBox: {
    padding: '4rem',
    textAlign: 'center',
    borderTop: '4px solid var(--primary)',
  },
  text: {
    color: 'var(--text-muted)',
    fontSize: '1.2rem',
    marginBottom: '3rem',
    lineHeight: '1.7',
  },
  linksList: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1.5rem',
    flexWrap: 'wrap',
  },
  linkItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '0.75rem 2rem',
    fontSize: '1.05rem',
  }
};

export default Contact;
