import { useSyncExternalStore } from 'react';
import { useSearchParams } from 'react-router';

const subscribe = () => () => {};

/**
 * Query value that is null during hydration, because the prerendered HTML
 * is the same file for every query string.
 */
export function useHydratedSearchParam(name) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [params] = useSearchParams();
  return hydrated ? params.get(name) : null;
}
