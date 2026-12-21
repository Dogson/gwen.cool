import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { G_PATH, LOGO_CLAY, LOGO_FOREST } from "./ui/Logo";
import { INTRO_WORDMARK } from "./introWordmark";

const EASE = [0.22, 1, 0.36, 1] as const;
const MORPH_EASE = [0.65, 0, 0.35, 1] as const;
const EXIT_EASE = [0.76, 0, 0.24, 1] as const;

const TIMING = {
  enter: 0.5,
  holdBeforeMorph: 0.55,
  moveDelay: 0.03,
  moveDuration: 0.85,
  dashDuration: 0.28,
  restDelay: [0.5, 0.62],
  restDuration: 0.68,
  subtitleDelay: 1.0,
  subtitleDuration: 0.4,
  morphHold: 1.95,
  exit: 0.7,
} as const;

const gMorphTransition = {
  x: { duration: TIMING.moveDuration, ease: MORPH_EASE, delay: TIMING.moveDelay },
  y: { duration: TIMING.moveDuration, ease: MORPH_EASE, delay: TIMING.moveDelay },
  scale: { duration: TIMING.moveDuration, ease: MORPH_EASE, delay: TIMING.moveDelay },
  rotate: { duration: TIMING.moveDuration, ease: MORPH_EASE, delay: TIMING.moveDelay },
} as const;

const G_TRANSFORM_STYLE = {
  transformBox: "fill-box",
  transformOrigin: "50% 50%",
} as const;

// Center of the G outline inside the logo path coordinates.
const G_ORIGIN_X = 512;
const G_ORIGIN_Y = 296;

const { start, end } = INTRO_WORDMARK;

const g1Start = {
  x: start.g1.x - G_ORIGIN_X,
  y: start.g1.y - G_ORIGIN_Y,
  scale: start.gScale,
  rotate: 0,
};
const g1End = {
  x: end.first.g.x - G_ORIGIN_X,
  y: end.first.g.y - G_ORIGIN_Y,
  scale: end.gScale,
  rotate: 0,
};
const g2Start = {
  x: start.g2.x - G_ORIGIN_X,
  y: start.g2.y - G_ORIGIN_Y,
  scale: start.gScale,
  rotate: 180,
};
const g2End = {
  x: end.second.g.x - G_ORIGIN_X,
  y: end.second.g.y - G_ORIGIN_Y,
  scale: end.gScale,
  rotate: 0,
};

type Phase = "enter" | "morph" | "exit";

type IntroProps = {
  onReveal: () => void;
  onDone: () => void;
};

export function Intro({ onReveal, onDone }: IntroProps) {
  const [phase, setPhase] = useState<Phase>("enter");
  const mountTime = useRef(performance.now());

  const skip = useCallback(() => {
    setPhase((current) => (current === "exit" ? current : "exit"));
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (phase !== "enter") return;

    const elapsed = performance.now() - mountTime.current;
    const wait = Math.max(0, TIMING.holdBeforeMorph * 1000 - elapsed);
    const id = window.setTimeout(() => setPhase("morph"), wait);
    return () => window.clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== "morph") return;
    const id = window.setTimeout(() => setPhase("exit"), TIMING.morphHold * 1000);
    return () => window.clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== "exit") return;
    onReveal();
    const id = window.setTimeout(onDone, TIMING.exit * 1000);
    return () => window.clearTimeout(id);
  }, [phase, onReveal, onDone]);

  useEffect(() => {
    if (phase === "exit") return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        skip();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, skip]);

  const morphed = phase !== "enter";

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex select-none items-center justify-center overflow-hidden bg-paper px-6"
      initial={{ y: "0%" }}
      animate={{ y: phase === "exit" ? "-100%" : "0%" }}
      transition={phase === "exit" ? { duration: TIMING.exit, ease: EXIT_EASE } : { duration: 0 }}
      onPointerDown={skip}
    >
      <motion.svg
        aria-hidden
        focusable="false"
        viewBox={INTRO_WORDMARK.viewBox}
        className="h-auto w-full max-w-[37.4rem]"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: TIMING.enter, ease: EASE }}
      >
        <defs>
          <clipPath id="intro-reveal-first" clipPathUnits="userSpaceOnUse">
            <motion.rect
              x={end.first.clipX}
              y={-120}
              width={end.first.clipWidth}
              height={240}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: morphed ? 1 : 0 }}
              transition={
                morphed
                  ? {
                      duration: TIMING.restDuration,
                      ease: EASE,
                      delay: TIMING.restDelay[0],
                    }
                  : { duration: 0 }
              }
              style={{ transformBox: "fill-box", transformOrigin: "left center" }}
            />
          </clipPath>
          <clipPath id="intro-reveal-second" clipPathUnits="userSpaceOnUse">
            <motion.rect
              x={end.second.clipX}
              y={-120}
              width={end.second.clipWidth}
              height={240}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: morphed ? 1 : 0 }}
              transition={
                morphed
                  ? {
                      duration: TIMING.restDuration,
                      ease: EASE,
                      delay: TIMING.restDelay[1],
                    }
                  : { duration: 0 }
              }
              style={{ transformBox: "fill-box", transformOrigin: "left center" }}
            />
          </clipPath>
          <clipPath id="intro-subtitle-clip" clipPathUnits="userSpaceOnUse">
            <rect
              x={end.subtitle.clip.x}
              y={end.subtitle.clip.y}
              width={end.subtitle.clip.width}
              height={end.subtitle.clip.height}
            />
          </clipPath>
        </defs>

        <g clipPath="url(#intro-reveal-first)">
          <path d={end.first.restPath} fill={LOGO_FOREST} />
        </g>
        <g clipPath="url(#intro-reveal-second)">
          <path d={end.second.restPath} fill={LOGO_CLAY} />
        </g>

        <g clipPath="url(#intro-subtitle-clip)">
          <motion.g
            initial={{ y: end.subtitle.slide }}
            animate={{ y: morphed ? 0 : end.subtitle.slide }}
            transition={
              morphed
                ? {
                    duration: TIMING.subtitleDuration,
                    ease: EASE,
                    delay: TIMING.subtitleDelay,
                  }
                : { duration: 0 }
            }
          >
            <circle
              cx={end.subtitle.dot.x}
              cy={end.subtitle.dot.y}
              r={end.subtitle.dot.radius}
              fill={LOGO_FOREST}
            />
            <path d={end.subtitle.path} fill={end.subtitle.color} />
          </motion.g>
        </g>

        <motion.path
          d={G_PATH}
          fill={LOGO_FOREST}
          style={G_TRANSFORM_STYLE}
          initial={g1Start}
          animate={morphed ? g1End : g1Start}
          transition={morphed ? gMorphTransition : { duration: 0 }}
        />
        <motion.path
          d={G_PATH}
          fill={LOGO_CLAY}
          style={G_TRANSFORM_STYLE}
          initial={g2Start}
          animate={morphed ? g2End : g2Start}
          transition={morphed ? gMorphTransition : { duration: 0 }}
        />

        <motion.rect
          x={-start.dashLength / 2}
          y={-start.dashThickness / 2}
          width={start.dashLength}
          height={start.dashThickness}
          rx={start.dashThickness / 2}
          fill={LOGO_CLAY}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          initial={{ scaleX: 1 }}
          animate={{ scaleX: morphed ? 0 : 1 }}
          transition={morphed ? { duration: TIMING.dashDuration, ease: "easeOut" } : { duration: 0 }}
        />
      </motion.svg>
    </motion.div>
  );
}
