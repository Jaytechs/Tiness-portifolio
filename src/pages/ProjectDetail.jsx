import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { findProject, nextProject } from '../data/content.js';
import { EASE, PageShell, Sparkle } from '../components/ui.jsx';
import Reveal from '../components/Reveal.jsx';
import NotFound from './NotFound.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = findProject(slug);
  const reduce = useReducedMotion();

  if (!project) return <NotFound />;

  const upNext = nextProject(slug);

  return (
    <PageShell>
      <article className="project">
        <div className="wrap">
          <Link className="back-link" to="/#work">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 12H5M11 6l-6 6 6 6" />
            </svg>
            All experience
          </Link>

          <header className="project__head">
            <Reveal as="p" className="eyebrow">
              {project.year} <Sparkle />
            </Reveal>
            <Reveal as="h1" className="project__title" delay={0.05}>
              {project.title}
            </Reveal>
            <Reveal as="p" className="project__summary" delay={0.1}>
              {project.summary}
            </Reveal>
          </header>

          <motion.div
            className="project__cover"
            initial={reduce ? false : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <img src={project.cover} alt={project.title} />
          </motion.div>

          <dl className="project__meta">
            {[
              ['Organisation', project.org],
              ['Role', project.role],
              ['Period', project.period],
              ['Tools', project.stack.join(', ')],
            ].map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="project__body">
            <div className="prose">
              <Reveal as="h2">Context</Reveal>
              <Reveal as="p">{project.brief}</Reveal>

              <Reveal as="h2">What I did</Reveal>
              <Reveal as="ol" className="prose__steps">
                {project.approach.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </Reveal>

              <Reveal as="h2">Outcome</Reveal>
              <Reveal as="ul" className="prose__list">
                {project.outcome.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </Reveal>
            </div>

            <Reveal as="aside" className="project__metrics" y={30}>
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="project__gallery">
            {project.gallery.map((src, i) => (
              <Reveal key={src} delay={i * 0.05}>
                <img src={src} alt={`${project.title} — detail ${i + 1}`} loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>

        <Link className="next-project" to={`/work/${upNext.slug}`}>
          <span className="wrap next-project__inner">
            <span>
              <small>Next</small>
              <strong>{upNext.title}</strong>
            </span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
          </span>
        </Link>
      </article>
    </PageShell>
  );
}
