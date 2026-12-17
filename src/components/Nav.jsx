import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { NAV_LINKS, SECTION_IDS } from "../data/content.js";
import useActiveSection from "../hooks/useActiveSection.js";
import useSectionNav from "../hooks/useSectionNav.js";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const onSectionClick = useSectionNav();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="wrap nav__inner">
        <Link className="nav__logo" to="/" onClick={() => setOpen(false)}>
          Tiness<span>.</span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              onClick={(event) => {
                onSectionClick(event, link.href);
                setOpen(false);
              }}
              className={active === link.href.slice(1) ? "is-active" : ""}
              aria-current={active === link.href.slice(1) ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className="pill pill--solid nav__cta"
          href="/#contact"
          onClick={(e) => onSectionClick(e, "#contact")}
        >
          <span>Let’s talk</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="pill__arrow">
            <path d="M12 20s-7-4.6-7-9a4 4 0 017-2.6A4 4 0 0119 11c0 4.4-7 9-7 9z" />
          </svg>
        </a>

        <button
          type="button"
          className={`nav__burger ${open ? "is-open" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            className="nav__panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(event) => {
                  onSectionClick(event, link.href);
                  setOpen(false);
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              className="pill pill--solid"
              href="/#contact"
              onClick={(e) => {
                onSectionClick(e, "#contact");
                setOpen(false);
              }}
            >
              <span>Let’s talk</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
