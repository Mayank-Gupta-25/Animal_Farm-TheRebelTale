import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function useGsapContext<T extends HTMLElement = HTMLDivElement>(
  animationCallback: (ctx: gsap.Context) => void,
  deps: React.DependencyList = []
) {
  const scopeRef = useRef<T | null>(null);

  useEffect(() => {
    if (!scopeRef.current) return;
    const ctx = gsap.context(animationCallback, scopeRef);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}

