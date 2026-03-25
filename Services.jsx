import React from 'react';
import styles from './Services.module.css';

const services = [
  { icon: '◈', title: 'Brand Identity', desc: 'Logo, visual system, guidelines — a complete identity that speaks without words.' },
  { icon: '◉', title: 'Web Design', desc: 'Pixel-perfect interfaces built for conversion and unforgettable first impressions.' },
  { icon: '◍', title: 'Development', desc: 'React, Next.js and beyond — performant, scalable, and beautifully coded.' },
  { icon: '◎', title: 'Motion & 3D', desc: 'Animation and interactive 3D that brings brands to life on every screen.' },
  { icon: '▣', title: 'Strategy', desc: 'Research-driven digital strategy that aligns design with real business goals.' },
  { icon: '◆', title: 'SEO & Growth', desc: 'Visibility, reach and measurable growth — built into everything we ship.' },
];

export default function Services() {
  return (
    <section className={styles.section} id="services">
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.label}>What we do</span>
          <h2 className={styles.title}>End-to-end<br />digital craft</h2>
          <p className={styles.body}>
            From early-stage startups to global brands, we offer a full suite
            of creative and technical services to help you grow.
          </p>
          <a href="#contact" className={styles.btn}>Work with us</a>
        </div>

        <div className={styles.grid}>
          {services.map(s => (
            <div key={s.title} className={styles.card}>
              <span className={styles.icon}>{s.icon}</span>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
