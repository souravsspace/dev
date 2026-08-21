import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { type PointerEvent, useCallback, useState } from "react";

import { EASE_OUT, SPRING_CONTROL, SPRING_LAYOUT } from "@/lib/motion";
import { PORTRAIT_VIEWBOX, portraitPaths } from "./portrait-art";

const TILT_DEGREES = 7;

/**
 * The hero portrait.
 *
 * Rendered as inline SVG rather than an <img> for two reasons: the paths can
 * be revealed in sequence on load, and each one is tinted through
 * --foreground so the portrait re-tones itself in dark mode instead of
 * sitting on a white plate.
 *
 * Tilts toward the pointer on fine-pointer devices, and nods when tapped.
 * Both are skipped entirely under prefers-reduced-motion.
 */
export function Portrait() {
  const reduced = useReducedMotion();
  const [greeting, setGreeting] = useState(false);

  const rotateX = useSpring(0, SPRING_CONTROL);
  const rotateY = useSpring(0, SPRING_CONTROL);
  const transform = useMotionTemplate`perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (reduced || event.pointerType !== "mouse") {
        return;
      }
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      rotateY.set(x * TILT_DEGREES * 2);
      rotateX.set(-y * TILT_DEGREES * 2);
    },
    [reduced, rotateX, rotateY]
  );

  const handlePointerLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  const handleGreet = useCallback(() => {
    setGreeting(true);
    setTimeout(() => setGreeting(false), 2200);
  }, []);

  return (
    <div className="relative w-full max-w-[26rem]">
      <motion.div
        animate={greeting && !reduced ? { rotate: [0, -3, 2.5, 0] } : undefined}
        className="relative"
        onPointerLeave={handlePointerLeave}
        onPointerMove={handlePointerMove}
        style={{ transform }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
      >
        {/* The plate the portrait sits on, shaped like a window preview. */}
        <div className="overflow-hidden rounded-[28px] bg-window shadow-tile ring-[0.5px] ring-hairline">
          <button
            aria-label="Say hello"
            className="block w-full focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
            onClick={handleGreet}
            type="button"
          >
            <svg
              className="block w-full"
              role="img"
              viewBox={PORTRAIT_VIEWBOX}
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Sourav Ukil</title>
              {portraitPaths.map((path, index) => (
                <motion.path
                  animate={{ opacity: 1 }}
                  d={path.d}
                  fill={path.tone}
                  fillRule="evenodd"
                  initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                  key={path.id}
                  transition={{
                    delay: reduced ? 0 : 0.15 + index * 0.035,
                    duration: 0.45,
                    ease: EASE_OUT,
                  }}
                />
              ))}
            </svg>
          </button>
        </div>
      </motion.div>

      <motion.p
        animate={
          greeting
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.94, y: 6 }
        }
        aria-hidden={!greeting}
        className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-foreground px-3.5 py-1.5 font-medium text-background text-meta shadow-tile"
        transition={SPRING_LAYOUT}
      >
        Assalamu alaikum
      </motion.p>
    </div>
  );
}
