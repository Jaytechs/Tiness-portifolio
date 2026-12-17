import {
  ABOUT,
  CREDENTIALS,
  EDUCATION,
  SERVICES,
  SKILL_TAGS,
} from "../data/content.js";
import { Icon, Pill, Sparkle } from "./ui.jsx";
import Reveal from "./Reveal.jsx";
import useSectionNav from "../hooks/useSectionNav.js";

export default function About() {
  const onSectionClick = useSectionNav();

  return (
    <section className="about" id="about">
      <div className="wrap about__grid">
        <Reveal className="about__collage">
          <img
            className="about__img about__img--a"
            src={ABOUT.imageA.src}
            alt={ABOUT.imageA.alt}
            loading="lazy"
          />
          <img
            className="about__img about__img--b"
            src={ABOUT.imageB.src}
            alt={ABOUT.imageB.alt}
            loading="lazy"
          />
          <Sparkle className="about__spark" />
        </Reveal>

        <div className="about__copy">
          <Reveal as="p" className="eyebrow">
            {ABOUT.eyebrow} <Sparkle />
          </Reveal>
          <Reveal as="h2" className="section-title" delay={0.05}>
            {ABOUT.title[0]}
            <br />
            {ABOUT.title[1]} <em>{ABOUT.titleAccent}</em>
          </Reveal>
          <Reveal as="p" className="about__body" delay={0.1}>
            {ABOUT.body}
          </Reveal>
          <Reveal delay={0.15}>
            <Pill
              href="/#contact"
              variant="outline"
              onClick={(e) => onSectionClick(e, "#contact")}
            >
              {ABOUT.cta.label}
            </Pill>
          </Reveal>
        </div>

        <div className="about__aside" id="skills">
          <Reveal as="dl" className="about__edu">
            <h3 className="about__label">Education</h3>
            {EDUCATION.map((item) => (
              <div key={item.qualification}>
                <dt>{item.period}</dt>
                <dd>
                  {item.qualification}
                  <span>{item.institution}</span>
                </dd>
              </div>
            ))}
          </Reveal>

          <Reveal as="ul" className="about__edu about__edu--list" delay={0.05}>
            <h3 className="about__label">Certificates</h3>
            {CREDENTIALS.map((item) => (
              <li key={item.label}>
                <span>{item.period}</span>
                {item.label}
              </li>
            ))}
          </Reveal>

          <ul className="about__services">
            {SERVICES.map((service, i) => (
              <Reveal
                as="li"
                className="service"
                key={service.title}
                delay={i * 0.06}
              >
                <span className="service__icon">
                  <Icon name={service.icon} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal as="ul" className="skill-tags" delay={0.1}>
            {SKILL_TAGS.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
