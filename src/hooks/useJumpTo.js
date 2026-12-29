import { useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';

// Section to scroll to once the homepage has rendered.
let pendingJump = null;

const scrollToSection = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

/** Scroll to a homepage section, going to the homepage first when needed. */
export function useJumpTo() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (id) => {
      if (pathname === '/') {
        scrollToSection(id);
        return;
      }
      pendingJump = id;
      navigate('/');
    },
    [navigate, pathname],
  );
}

/** Finishes a jump that started on another page. Used once, in SiteLayout. */
export function usePendingJump() {
  const { key } = useLocation();
  useEffect(() => {
    if (!pendingJump) return;
    scrollToSection(pendingJump);
    pendingJump = null;
  }, [key]);
}
