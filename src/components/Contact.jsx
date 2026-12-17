import { CONTACT } from '../data/content.js';
import { Icon, Sparkle } from './ui.jsx';
import Reveal from './Reveal.jsx';
import ContactForm from './ContactForm.jsx';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact__grid">
        <div className="contact__copy">
          <Reveal as="p" className="eyebrow">
            {CONTACT.eyebrow} <Sparkle />
          </Reveal>
          <Reveal as="h2" className="section-title section-title--lg" delay={0.05}>
            {CONTACT.title[0]}
            <br />
            <em>{CONTACT.titleAccent}</em> <Sparkle />
          </Reveal>
          <Reveal as="p" className="contact__note" delay={0.1}>
            {CONTACT.note}
          </Reveal>

          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>

          <Reveal as="ul" className="contact__details" delay={0.2}>
            {CONTACT.details.map((detail) => (
              <li key={detail.label}>
                <span className="contact__icon">
                  <Icon name={detail.icon} />
                </span>
                {detail.href ? <a href={detail.href}>{detail.label}</a> : <span>{detail.label}</span>}
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal className="contact__media" y={30}>
          <img src={CONTACT.image} alt="Pink blossoms and candles on a table" loading="lazy" />
        </Reveal>
      </div>
    </section>
  );
}
