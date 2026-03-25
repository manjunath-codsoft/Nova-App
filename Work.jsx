import React from 'react';
import styles from './Work.module.css';

const projects = [
  {
    num: '01',
    title: 'Luminary',
    tag: 'Branding · Web',
    desc: 'Full identity redesign and digital platform for a luxury fashion label.',
    color: '#7c5cfc',
    bg: 'linear-gradient(135deg, #1a1030 0%, #2d1a5c 100%)',
  },
  {
    num: '02',
    title: 'Zenith App',
    tag: 'UI/UX · Mobile',
    desc: 'Productivity app for distributed teams — from concept to launch in 12 weeks.',
    color: '#fc5c7d',
    bg: 'linear-gradient(135deg, #1a0f15 0%, #3d1225 100%)',
  },
  {
    num: '03',
    title: 'Archi Studio',
    tag: 'Web · Motion',
    desc: 'Award-winning portfolio site for a Barcelona architecture firm.',
    color: '#5cf0fc',
    bg: 'linear-gradient(135deg, #0a1f22 0%, #0d3540 100%)',
  },
  {
    num: '04',
    title: 'Pulse Health',
    tag: 'Dashboard · Data',
    desc: 'Real-time health analytics dashboard used by 300+ clinics worldwide.',
    color: '#a8fc5c',
    bg: 'linear-gradient(135deg, #0f1a0a 0%, #1c3510 100%)',
  },
];

export default function Work() {
  return (
    <section className={styles.section} id="work">
      <div className={styles.header}>
        <span className={styles.label}>Selected Work</span>
        <h2 className={styles.title}>Projects that<br />made a mark</h2>
      </div>

      <div className={styles.grid}>
        {projects.map((p) => (
          <article key={p.num} className={styles.card} style={{ background: p.bg }}>
            <div className={styles.cardTop}>
              <span className={styles.num} style={{ color: p.color }}>{p.num}</span>
              <span className={styles.tag}>{p.tag}</span>
            </div>
            <h3 className={styles.cardTitle}>{p.title}</h3>
            <p className={styles.cardDesc}>{p.desc}</p>
            <div className={styles.cardLine} style={{ background: p.color }} />
            <a href="#contact" className={styles.cardLink} style={{ color: p.color }}>
              View case study →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
