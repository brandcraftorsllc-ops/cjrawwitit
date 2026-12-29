import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { renderSeo } from '../utils/seo.js';

/** Swap the page's title and meta tags on client-side navigation. */
export function useSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.head.querySelectorAll('[data-seo]').forEach((node) => node.remove());
    const template = document.createElement('template');
    template.innerHTML = renderSeo(pathname);
    document.head.append(template.content);
  }, [pathname]);
}
