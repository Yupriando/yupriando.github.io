import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { experiences, publications } from '../data';
import Reveal from './ui/Reveal';
import SectionHead from './ui/SectionHead';
import '../styles/experience.css';
import Icon from './ui/Icon';

export default function Experience() {
  const listRef = useRef(null);
  // garis rantai jangkar tumbuh mengikuti scroll
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });

  return (
    <section className="zone" id="experience">
      <div className="container">
        <SectionHead idx="04" zone="abyssopelagic_zone · 6,000 m" note="pitch black, your cursor is now a flashlight" title="Experience" />

        {publications.length > 0 && (
          <div className="pubs" id="publications">
            <h3 className="pubs-head mono">
              <Icon name="file" /> Publications
            </h3>
            {publications.map((pub) => (
              <Reveal key={pub.doi} y={24}>
                <article className="glass pub-card">
                  <div className="pub-meta">
                    <span className="pub-badge mono">{pub.publisher}</span>
                    <span className="tl-date mono">{pub.venueShort}</span>
                  </div>
                  <h4 className="pub-title">
                    <a href={pub.url} target="_blank" rel="noopener">
                      {pub.title}
                    </a>
                  </h4>
                  <p className="pub-authors">
                    {pub.authors.map((a, i) => (
                      <span key={a}>
                        {a === pub.me ? <strong>{a}</strong> : a}
                        {i < pub.authors.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>
                  <p className="pub-venue">
                    {pub.venue}, {pub.location}, pp. {pub.pages}
                  </p>
                  {pub.summary && <p className="pub-summary">{pub.summary}</p>}
                  {pub.tags && (
                    <ul className="tags">
                      {pub.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                  <div className="pub-links">
                    <a className="btn btn-small btn-primary" href={pub.url} target="_blank" rel="noopener">
                      Read on IEEE Xplore ↗
                    </a>
                    <a className="pub-doi mono" href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener">
                      DOI: {pub.doi}
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
            <h3 className="pubs-head mono">
              <Icon name="anchor" /> Experience
            </h3>
          </div>
        )}

        <ol className="timeline" ref={listRef}>
          <span className="tl-track" aria-hidden="true" />
          <motion.span className="tl-progress" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
          <span className="tl-anchor" aria-hidden="true"><Icon name="anchor" /></span>

          {experiences.map((exp, i) => (
            <Reveal as="li" className="tl-item" key={exp.role + exp.date} x={-40} y={0} delay={i * 0.05}>
              <motion.span
                className="tl-node"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.2 }}
              />
              <motion.div className="glass tl-card" whileHover={{ x: 6 }}>
                <span className="tl-date mono">{exp.date}</span>
                <h3>
                  {exp.role} <span className="at">@ {exp.at}</span>
                </h3>
                {exp.points?.length > 0 && (
                  <ul>
                    {exp.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
                {exp.tags && (
                  <ul className="tags">
                    {exp.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
