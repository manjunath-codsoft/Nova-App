import React from 'react';
import styles from './About.module.css';

const testimonials = [
  {
    quote: "Nova completely transformed our online presence. The attention to detail was extraordinary.",
    name: "Sarah Chen",
    role: "CEO, Luminary",
    initials: "SC",
    color: "#7c5cfc",
  },
  {
    quote: "Working with this team was effortless. They delivered beyond every expectation we had.",
    name: "Marcus Webb",
    role: "Founder, Zenith",
    initials: "MW",
    color: "#fc5c7d",
  },
  {
    quote: "Our conversions grew 240% after the redesign. The ROI was immediate and undeniable.",
    name: "Layla Osei",
    role: "CMO, Pulse Health",
    initials: "LO",
    color: "#5cf0fc",
  },
];

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <div>
            <span className={styles.label}>About us</span>
            <h2 className={styles.title}>A studio obsessed<br />with quality</h2>
          </div>
          <p className={styles.bio}>
            Founded in 2016, Nova is an independent creative studio based in New York.
            We're a small, senior team that cares deeply about craft — every pixel,
            every line of code, every word. We don't take on more than we can do brilliantly.
          </p>
        </div>

        <div className={styles.marqueeWrap}>
          <div className={styles.marquee}>
            {['Branding','UI/UX','Motion','Strategy','React','Next.js','Webflow','Figma','Three.js','Shopify'].map(t => (
              <span key={t} className={styles.tag}>{t}</span>
            ))}
            {['Branding','UI/UX','Motion','Strategy','React','Next.js','Webflow','Figma','Three.js','Shopify'].map(t => (
              <span key={t + '2'} className={styles.tag}>{t}</span>
            ))}
          </div>
        </div>

        <div className={styles.testimonials}>
          {testimonials.map(t => (
            <div key={t.name} className={styles.card}>
              <div className={styles.quote}>&ldquo;{t.quote}&rdquo;</div>
              <div className={styles.author}>
                <div className={styles.avatar} style={{ background: t.color + '25', border: `1px solid ${t.color}50` }}>
                  <span style={{ color: t.color }}>{t.initials}</span>
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
