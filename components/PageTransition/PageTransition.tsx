"use client";

import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import styles from "./styles.module.css";

type TransitionContextValue = {
  startTransition: (href: string) => void;
};

const TransitionContext = createContext<TransitionContextValue>({
  startTransition: () => {},
});

export const usePageTransition = () => useContext(TransitionContext);

export default function PageTransitionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const revealBarRef = useRef<HTMLDivElement>(null);
  const pendingRoute = useRef<string | null>(null);
  const closingTimeline = useRef<gsap.core.Timeline | null>(null);
  const revealTimeline = useRef<gsap.core.Timeline | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (
      !overlayRef.current ||
      !topBarRef.current ||
      !bottomBarRef.current ||
      !revealBarRef.current
    ) {
      return;
    }

    gsap.set(overlayRef.current, { pointerEvents: "none" });
    gsap.set([topBarRef.current, bottomBarRef.current], { height: 0 });
    gsap.set(revealBarRef.current, {
      scaleY: 0,
      transformOrigin: "bottom center",
    });

    return () => {
      closingTimeline.current?.kill();
      revealTimeline.current?.kill();
    };
  }, []);

  const startTransition = useCallback(
    (href: string) => {
      if (
        !overlayRef.current ||
        !topBarRef.current ||
        !bottomBarRef.current ||
        !revealBarRef.current ||
        isAnimating ||
        href === pathname
      ) {
        return;
      }

      setIsAnimating(true);
      pendingRoute.current = href;

      closingTimeline.current?.kill();
      closingTimeline.current = gsap
        .timeline({
          defaults: { duration: 1.0, ease: "power4.in" },
          onComplete: () => router.push(href),
        })
        .set(overlayRef.current, { pointerEvents: "auto" })
        .set(revealBarRef.current, {
          scaleY: 0,
          transformOrigin: "bottom center",
        })
        .to(topBarRef.current, { height: "50vh" }, 0)
        .to(bottomBarRef.current, { height: "50vh" }, 0);
    },
    [isAnimating, pathname, router]
  );

  useEffect(() => {
    if (
      !isAnimating ||
      !overlayRef.current ||
      !revealBarRef.current ||
      pendingRoute.current !== pathname
    ) {
      return;
    }

    closingTimeline.current?.kill();
    revealTimeline.current?.kill();

    revealTimeline.current = gsap
      .timeline({
        defaults: { duration: 0.9, ease: "power4.out" },
        onComplete: () => {
          pendingRoute.current = null;
          setIsAnimating(false);
          gsap.set(overlayRef.current, { pointerEvents: "none" });
        },
      })
      .set([topBarRef.current, bottomBarRef.current], { height: 0 })
      .set(revealBarRef.current, {
        scaleY: 1,
        transformOrigin: "bottom center",
      })
      .to(revealBarRef.current, { scaleY: 0 });

    return () => {
      revealTimeline.current?.kill();
    };
  }, [isAnimating, pathname]);

  return (
    <TransitionContext.Provider value={{ startTransition }}>
      {children}
      <div
        ref={overlayRef}
        className={styles.pageTransitionOverlay}
        aria-hidden="true"
      >
        <div
          ref={topBarRef}
          className={`${styles["pageTransitionOverlay__bar"]} ${styles["pageTransitionOverlay__bar--top"]}`}
        />
        <div
          ref={bottomBarRef}
          className={`${styles["pageTransitionOverlay__bar"]} ${styles["pageTransitionOverlay__bar--bottom"]}`}
        />
        <div
          ref={revealBarRef}
          className={`${styles["pageTransitionOverlay__bar"]} ${styles["pageTransitionOverlay__bar--reveal"]}`}
        />
      </div>
    </TransitionContext.Provider>
  );
}
