import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { resolveHashLocation, type ResolvedRoute } from '../utils/routes';

interface RouterContextValue {
  route: ResolvedRoute;
  path: string;
  query: URLSearchParams;
  isMalformed: boolean;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState<{
    route: ResolvedRoute;
    path: string;
    query: URLSearchParams;
    isMalformed: boolean;
  }>(() => resolveHashLocation(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setLoc(resolveHashLocation(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((to: string) => {
    const target = to.startsWith('/') ? to : `/${to}`;
    const nextHash = `#${target}`;
    if (window.location.hash === nextHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = nextHash;
  }, []);

  const value = useMemo(
    () => ({
      route: loc.route,
      path: loc.path,
      query: loc.query,
      isMalformed: loc.isMalformed,
      navigate,
    }),
    [loc.route, loc.path, loc.query, loc.isMalformed, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onClick?.(e);
    navigate(to);
  };
  return (
    <a href={`#${to}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
