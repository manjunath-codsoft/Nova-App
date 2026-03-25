import React, { useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = () => {
    if (form.name && form.email && form.message) setSent(true);
  };

  return (
    <section className={styles.section} id="contact">
      <div className={styles.glow} />
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.label}>Get in touch</span>
          <h2 className={styles.title}>Let's build<br />something great</h2>
          <p className={styles.sub}>
            Ready to elevate your brand? We'd love to hear about your project.
          </p>
          <div className={styles.info}>
            <a href="mailto:hello@novastudio.co" className={styles.email}>
              hello@novastudio.co
            </a>
            <div className={styles.socials}>
              {['Twitter', 'LinkedIn', 'Dribbble', 'GitHub'].map(s => (
                <a key={s} href="#contact" className={styles.social}>{s}</a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.formWrap}>
          {sent ? (
            <div className={styles.success}>
              <span className={styles.successIcon}>✓</span>
              <h3>Message sent!</h3>
              <p>We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <div className={styles.form}>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Your name</label>
                  <input name="name" value={form.name} onChange={handle} placeholder="Alex Johnson" />
                </div>
                <div className={styles.field}>
                  <label>Email</label>
                  <input name="email" type="email" value={form.email} onChange={handle} placeholder="alex@example.com" />
                </div>
              </div>
              <div className={styles.field}>
                <label>Tell us about your project</label>
                <textarea name="message" value={form.message} onChange={handle} rows={5} placeholder="I'm looking to redesign my brand and build a new website..." />
              </div>
              <button className={styles.btn} onClick={submit}>
                Send message
                <span className={styles.arrow}>→</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
