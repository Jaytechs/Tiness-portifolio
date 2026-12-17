import Hero from '../components/Hero.jsx';
import FeaturedWork from '../components/FeaturedWork.jsx';
import About from '../components/About.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Contact from '../components/Contact.jsx';
import { PageShell } from '../components/ui.jsx';

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <FeaturedWork />
      <About />
      <Testimonials />
      <Contact />
    </PageShell>
  );
}
