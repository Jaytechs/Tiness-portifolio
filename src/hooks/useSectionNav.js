import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function useSectionNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (event, hash) => {
      event.preventDefault();
      const id = hash.replace('#', '');
      const scroll = () => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      if (pathname !== '/') {
        navigate('/');
        window.setTimeout(scroll, 80);
      } else {
        scroll();
      }
      window.history.replaceState(null, '', `/#${id}`);
    },
    [navigate, pathname]
  );
}
