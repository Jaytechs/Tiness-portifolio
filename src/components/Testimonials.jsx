import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { TESTIMONIALS } from '../data/content.js';
import { EASE } from './ui.jsx';
import Reveal from './Reveal.jsx';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const current = TESTIMONIALS[index];

  const go = (next) => {
    setDir(next > index ? 1 : -1);
    setIndex((next + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="quotes" id="references" aria-label="References">
      <Reveal className="wrap quotes__inner">
        <span className="quotes__mark" aria-hidden="true">
          “
        </span>

        <div className="quotes__stage">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.blockquote
              key={current.name}
              className="quotes__body"
              initial={reduce ? false : { opacity: 0, x: dir * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? {} : { opacity: 0, x: dir * -28 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <p>{current.quote}</p>
              <footer>
                <img src={current.avatar} alt="" />
                <cite>
                  <strong>{current.name}</strong>
                  <span>{current.role}</span>
                </cite>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="quotes__dots" role="tablist" aria-label="Choose reference">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Reference ${i + 1}: ${item.name}`}
              className={i === index ? 'is-active' : ''}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
