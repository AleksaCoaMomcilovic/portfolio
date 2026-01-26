"use client";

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

  return (
    <span
      ref={ref}
      className={className}
      onMouseOver={replay}
      onFocus={replay}
      style={{ width: "max-content" }}
    />
  );
}
