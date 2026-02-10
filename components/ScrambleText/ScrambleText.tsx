"use client";

import { useEffect } from "react";
import { useScramble } from "use-scramble";

type ScrambleTextProps = {
  text: string;
  className?: string;
  speed?: number;
  tick?: number;
  step?: number;
  overdrive?: boolean | number;
  seed?: number;
  scramble?: number;
  chance?: number;
  overflow?: boolean;
  playOnMount?: boolean;
  autoRandom?: boolean;
  minDelayMs?: number;
  maxDelayMs?: number;
  enableHover?: boolean;
};

export default function ScrambleText({
  text,
  className,
  speed = 0.55,
  tick = 3,
  step = 3,
  overdrive = false,
  seed = 0,
  scramble = 6,
  chance = 1,
  overflow = true,
  playOnMount = false,
  autoRandom = false,
  minDelayMs = 2200,
  maxDelayMs = 6000,
  enableHover = true,
}: ScrambleTextProps) {
  const { ref, replay } = useScramble({
    text,
    speed,
    tick,
    step,
    overdrive,
    seed,
    scramble,
    chance,
    overflow,
    playOnMount,
  });

  const safeMaxDelayMs = maxDelayMs < minDelayMs ? minDelayMs : maxDelayMs;

  useEffect(() => {
    if (!autoRandom) return;
    let timeoutId: number | undefined;
    const schedule = () => {
      const delay =
        Math.floor(Math.random() * (safeMaxDelayMs - minDelayMs + 1)) +
        minDelayMs;
      timeoutId = window.setTimeout(() => {
        replay();
        schedule();
      }, delay);
    };
    schedule();
    return () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [autoRandom, minDelayMs, replay, safeMaxDelayMs]);

  return (
    <span
      ref={ref}
      className={className}
      onMouseOver={enableHover ? replay : undefined}
      onFocus={enableHover ? replay : undefined}
      style={{ width: "max-content" }}
    />
  );
}
