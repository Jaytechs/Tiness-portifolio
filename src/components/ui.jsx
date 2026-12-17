import { motion } from 'framer-motion';

export function Sparkle({ className = '' }) {
  return (
    <span className={`sparkle ${className}`} aria-hidden="true">
      ✦
    </span>
  );
}

export function Pill({ href, children, variant = 'solid', ...rest }) {
  return (
    <a className={`pill pill--${variant}`} href={href} {...rest}>
      <span>{children}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="pill__arrow">
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}

export function CircleButton({ direction = 'next', onClick, disabled, label }) {
  return (
    <button
      type="button"
      className="circle-btn"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {direction === 'next' ? <path d="M4 12h15M13 6l6 6-6 6" /> : <path d="M20 12H5M11 6l-6 6 6 6" />}
      </svg>
    </button>
  );
}

const PATHS = {
  code: 'M9 18l-6-6 6-6M15 6l6 6-6 6',
  pen: 'M4 20l4-1 10-10-3-3L5 16l-1 4zM14 6l3 3',
  device: 'M4 5h16v11H4zM9 20h6M12 16v4',
  heart: 'M12 20s-7-4.6-7-9a4 4 0 017-2.6A4 4 0 0119 11c0 4.4-7 9-7 9z',
  mail: 'M3 6h18v12H3zM3 6l9 7 9-7',
  pin: 'M12 21s7-6.1 7-11a7 7 0 10-14 0c0 4.9 7 11 7 11z',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
};

export function Icon({ name, className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name] ?? PATHS.code} />
    </svg>
  );
}

export const EASE = [0.22, 0.61, 0.36, 1];

export function PageShell({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {children}
    </motion.main>
  );
}
