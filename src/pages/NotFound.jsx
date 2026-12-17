import { Link } from 'react-router-dom';
import { PageShell, Sparkle } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <PageShell>
      <section className="notfound wrap">
        <p className="eyebrow">
          Error 404 <Sparkle />
        </p>
        <h1 className="section-title section-title--lg">
          This page isn’t <em>on file.</em>
        </h1>
        <p className="about__body">The link is broken or the entry moved. Let’s get you back.</p>
        <Link className="pill pill--solid" to="/">
          <span>Back home</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="pill__arrow">
            <path d="M4 12h15M13 6l6 6-6 6" />
          </svg>
        </Link>
      </section>
    </PageShell>
  );
}
