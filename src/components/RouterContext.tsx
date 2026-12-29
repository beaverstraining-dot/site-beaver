import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
  getQueryParam: (key: string) => string | null;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  return rawPath.replace(/\/+$/, '') || '/';
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
  }));

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        pathname: normalizePath(window.location.pathname),
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (/^https?:\/\//i.test(to) || /^mailto:/i.test(to) || /^tel:/i.test(to)) {
      return;
    }

    const [pathPart, hashPart] = to.split('#');
    const [rawPathname, rawSearch] = (pathPart || '/').split('?');
    const nextPathname = normalizePath(rawPathname || '/');
    const nextSearch = rawSearch ? `?${rawSearch}` : '';
    const fullUrl = `${nextPathname}${nextSearch}${hashPart ? `#${hashPart}` : ''}`;

    window.history.pushState({}, '', fullUrl);
    setLocationState({ pathname: nextPathname, search: nextSearch });

    if (hashPart) {
      requestAnimationFrame(() => {
        const target = document.getElementById(hashPart);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const getQueryParam = useCallback(
    (key: string) => new URLSearchParams(locationState.search).get(key),
    [locationState.search]
  );

  const value = useMemo(
    () => ({
      pathname: locationState.pathname,
      search: locationState.search,
      navigate,
      getQueryParam,
    }),
    [locationState.pathname, locationState.search, navigate, getQueryParam]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

export function AppLink({
  to,
  children,
  className,
  onClick,
  ariaCurrent,
  title,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  ariaCurrent?: 'page' | undefined;
  title?: string;
}) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onClick?.();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} className={className} aria-current={ariaCurrent} title={title}>
      {children}
    </a>
  );
}
