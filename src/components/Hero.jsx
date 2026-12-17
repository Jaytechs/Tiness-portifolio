import { HERO } from '../data/content.js';
import { Pill, Sparkle } from './ui.jsx';
import Reveal from './Reveal.jsx';
import useSectionNav from '../hooks/useSectionNav.js';

export default function Hero() {
  const onSectionClick = useSectionNav();

  return (
    <section className="hero" id="home">
      <span className="hero__glow" aria-hidden="true" />
      <Sparkle className="hero__spark hero__spark--a" />
      <Sparkle className="hero__spark hero__spark--b" />
      <Sparkle className="hero__spark hero__spark--c" />

      <div className="wrap hero__grid">
        <div className="hero__copy">
          <Reveal as="p" className="eyebrow">
            {HERO.eyebrow} <Sparkle />
          </Reveal>

          <Reveal as="h1" className="hero__title" delay={0.05}>
            {HERO.titleLines[0]}
            <br />
            {HERO.titleLines[1]}
            <br />
            {HERO.titleLines[2]} <em>{HERO.titleAccent}</em>
          </Reveal>

          <Reveal as="p" className="hero__body" delay={0.12}>
            {HERO.body}
          </Reveal>

          <Reveal className="hero__actions" delay={0.18}>
            <Pill href="/#work" onClick={(e) => onSectionClick(e, '#work')}>
              {HERO.cta.label}
            </Pill>
            <a className="scroll-cue" href="/#work" onClick={(e) => onSectionClick(e, '#work')}>
              <span className="scroll-cue__dot" aria-hidden="true" />
              Scroll down
            </a>
          </Reveal>
        </div>

        <Reveal className="hero__media" y={30} delay={0.1}>
          <img src={HERO.image} alt={HERO.alt} />
        </Reveal>
      </div>

      <p className="hero__script" aria-hidden="true">
        <span>{HERO.script[0]}</span>
        <span>{HERO.script[1]}</span>
      </p>
    </section>
  );
}
