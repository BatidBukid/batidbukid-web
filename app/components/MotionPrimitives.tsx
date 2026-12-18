"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";

let sharedObserver: IntersectionObserver | null = null;
const observerCallbacks = new WeakMap<Element, () => void>();

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = observerCallbacks.get(entry.target);
            if (cb) {
              cb();
              observerCallbacks.delete(entry.target);
            }
            obs.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: "0px 0px -6% 0px",
        threshold: 0.08,
      },
    );
  }
  return sharedObserver;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Enables progressive scroll-reveal styles once JS hydrates so SSR/no-JS
 * users always see complete, readable content.
 */
export function MotionBootstrap() {
  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion()) {
      root.classList.add("reduced-motion");
      return;
    }
    root.classList.add("motion-ready");
  }, []);

  return null;
}

export type RevealVariant =
  | "up"
  | "down"
  | "left"
  | "right"
  | "scale"
  | "fade"
  | "mask";

interface RevealProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  children: ReactNode;
}

export function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  duration,
  className,
  style,
  children,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      const frame = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      const frame = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const obs = getSharedObserver();
    if (!obs) {
      const frame = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(frame);
    }

    observerCallbacks.set(el, () => setRevealed(true));
    obs.observe(el);

    return () => {
      observerCallbacks.delete(el);
      obs.unobserve(el);
    };
  }, []);

  const mergedStyle: CSSProperties = {
    ...style,
    ["--reveal-delay" as string]: `${delay}ms`,
    ...(duration ? { ["--reveal-duration" as string]: `${duration}ms` } : {}),
  };

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      data-revealed={revealed ? "true" : "false"}
      className={className}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Tag>
  );
}

interface SpotlightCardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  reveal?: RevealVariant;
  delay?: number;
  children: ReactNode;
}

/**
 * Clean card wrapper with simple scroll-reveal entrance (no cursor glow).
 */
export function SpotlightCard({
  as: Tag = "article",
  reveal = "up",
  delay = 0,
  className,
  children,
  ...rest
}: SpotlightCardProps) {
  return (
    <Reveal
      as={Tag}
      variant={reveal}
      delay={delay}
      className={className}
      {...rest}
    >
      {children}
    </Reveal>
  );
}

/**
 * Subtle GPU-composited scroll parallax layer for hero background depth.
 */
export function ParallaxLayer({
  className,
  speed = 0.12,
  maxOffset = 56,
  children,
}: {
  className?: string;
  speed?: number;
  maxOffset?: number;
  children?: ReactNode;
}) {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el || prefersReducedMotion()) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const offset = Math.max(-maxOffset, Math.min(maxOffset, y * speed));
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0) scale(1.03)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [maxOffset, speed]);

  return (
    <div ref={layerRef} className={className} aria-hidden="true">
      {children}
    </div>
  );
}
