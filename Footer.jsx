import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <a href="#hero" className={styles.logo}>
            <span className={styles.dot} />
            NOVA
          </a>
          <p className={styles.tagline}>
            Creative studio for brands that want to be remembered.
          </p>
        </div>
        <div className={styles.divider} />
        <div className={styles.bottom}>
          <span className={styles.copy}>© {new Date().getFullYear()} Nova Studio. All rights reserved.</span>
          <div className={styles.links}>
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
