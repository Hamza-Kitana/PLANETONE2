import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { films } from "@/data/films";
import { useLang } from "@/lib/i18n";
import { useIsMobile } from "@/hooks/use-mobile";

const REEL = films.slice(0, 6);
const INTRO_START = 2.55;
const STAGGER = 0.28;
const SPIN_AT = (INTRO_START + REEL.length * STAGGER + 0.35) * 1000;

export function FilmOrbit({
  scrollRotate,
  scrollY,
}: {
  scrollRotate: MotionValue<number>;
  scrollY: MotionValue<number>;
}) {
  const { t, lang } = useLang();
  const mobile = useIsMobile();
  const CARD_W = mobile ? 148 : 220;
  const CARD_H = mobile ? 210 : 310;
  const RADIUS = Math.round((CARD_W / 2 / Math.tan(Math.PI / REEL.length)) * (mobile ? 1.02 : 1.08));
  const wrap = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const vel = useRef(0);
  const canSpin = useRef(false);
  const [hint, setHint] = useState(false);
  const spin = useMotionValue(0);
  const rotateY = useTransform([spin, scrollRotate], (vals) => {
    const [s, sc] = vals as number[];
    return s + sc;
  });

  useEffect(() => {
    const id = window.setTimeout(() => {
      canSpin.current = true;
      setHint(true);
    }, SPIN_AT);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      if (!dragging.current && canSpin.current) {
        if (Math.abs(vel.current) > 0.12) {
          spin.set(spin.get() + vel.current);
          vel.current *= 0.94;
        } else {
          spin.set(spin.get() + 0.22);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [spin]);

  const onDown = (e: React.PointerEvent) => {
    if (!canSpin.current) return;
    dragging.current = true;
    vel.current = 0;
    lastX.current = e.clientX;
    wrap.current?.setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    vel.current = dx * 0.45;
    spin.set(spin.get() + dx * 0.45);
  };

  const onUp = () => {
    dragging.current = false;
  };

  return (
    <div className="relative z-[1] shrink-0">
      <div
        ref={wrap}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="scene-3d flex h-[min(42vh,540px)] w-full cursor-grab touch-none items-center justify-center active:cursor-grabbing sm:h-[min(58vh,540px)]"
      >
        <motion.div
          className="preserve-3d relative select-none"
          style={{
            width: CARD_W,
            height: CARD_H,
            rotateX: 8,
            rotateY,
            y: scrollY,
          }}
        >
          {REEL.map((f, i) => {
            const angle = (360 / REEL.length) * i;
            return (
              <div
                key={f.slug}
                className="absolute inset-0 overflow-hidden rounded-sm border border-white/20 shadow-[var(--shadow-cine)]"
                style={{ transform: `rotateY(${angle}deg) translateZ(${RADIUS}px)` }}
              >
                <motion.div
                  className="h-full w-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: INTRO_START + i * STAGGER,
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <img
                    src={f.poster}
                    alt={f.title[lang]}
                    draggable={false}
                    loading="eager"
                    width={768}
                    height={1152}
                    className="pointer-events-none h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: hint ? 1 : 0 }}
        className="relative z-10 -mt-1 mb-2 text-center text-[9px] uppercase tracking-[0.4em] text-foreground/70"
      >
        {t("hero.drag")}
      </motion.p>
    </div>
  );
}
