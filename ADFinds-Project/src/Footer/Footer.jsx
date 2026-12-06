import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            AbuDhabiFinds
          </div>

          <div className={styles.social}>
            <span className={styles.socialLabel}>Media</span>
            <div className={styles.socialIcons}>
              <a href="https://www.instagram.com/abudhabi.finds/" target="_blank"><i className="ri-instagram-line"></i></a>
              <a href="https://www.tiktok.com/@abudhabi.finds" target="_blank"><i className="ri-tiktok-fill"></i></a>
              <a href=""><i className="ri-facebook-circle-fill"></i></a>
            </div>
          </div>

          <div className={styles.links}>
            <Link to="/" onClick={() => handleScrollTo('home')}>Home</Link>
            <Link to="/about" onClick={() => handleScrollTo('about')}>About</Link>
            <Link to="/ebook" onClick={() => handleScrollTo('ebook')}>Ebook</Link>
            <Link to="/contact" onClick={() => handleScrollTo('contact')}>Contact</Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © 2026 AbuDhabi Finds. All rights reserved.{' '}
            <span aria-hidden="true" style={{ opacity: 0.45, margin: '0 0.3rem' }}>·</span>{' '}
            <a
              href="https://daydream.ae"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'none', opacity: 0.72 }}
            >
              Built by Daydream
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
