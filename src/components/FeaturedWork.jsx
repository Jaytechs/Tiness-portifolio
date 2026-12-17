import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/content.js';
import { CircleButton, Sparkle } from './ui.jsx';
import Reveal from './Reveal.jsx';

export default function FeaturedWork() {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      el.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  const nudge = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.work-card');
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Reveal as="p" className="eyebrow">
              Experience <Sparkle />
            </Reveal>
            <Reveal as="h2" className="section-title" delay={0.05}>
              Where I’ve worked and what it <em>delivered.</em>
            </Reveal>
          </div>
          <Reveal as="a" className="text-link" href="#work" delay={0.1}>
            All experience
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
          </Reveal>
        </div>

        <div className="work__rail">
          <ul className="work__track" ref={trackRef}>
            {PROJECTS.map((project, i) => (
              <motion.li
                className="work-card"
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <Link className="work-card__link" to={`/work/${project.slug}`}>
                  <div className="work-card__media">
                    <img src={project.cover} alt={project.title} loading="lazy" />
                  </div>
                  <div className="work-card__meta">
                    <span className="work-card__index">{project.id}</span>
                    <span className="work-card__text">
                      <strong>{project.title}</strong>
                      <span>{project.category}</span>
                    </span>
                    <span className="work-card__year">{project.year}</span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>

          <div className="work__nav">
            <CircleButton direction="prev" label="Previous experience" onClick={() => nudge(-1)} disabled={edges.start} />
            <CircleButton direction="next" label="Next experience" onClick={() => nudge(1)} disabled={edges.end} />
          </div>
        </div>
      </div>
    </section>
  );
}
