import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import heroBg from "@/assets/hero-cosmos.jpg";
import { FilmOrbit } from "@/components/site/FilmOrbit";
import { useLang } from "@/lib/i18n";

const HERO_FILM_YT = "LXb3EKWsInQ";

export function Hero() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const ringY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col film-grain vignette">
      <div className="absolute inset-0 overflow-hidden bg-ink">
        <img src={heroBg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <motion.div style={{ y: bgY }} className="absolute inset-0">
          <div className="absolute left-1/2 top-1/2 aspect-video h-[130%] min-h-[56.25vw] w-[177.78vh] min-w-[130%] -translate-x-1/2 -translate-y-1/2 scale-[1.2]">
            <iframe
              title="Cinematic film background"
              src={`https://www.youtube.com/embed/${HERO_FILM_YT}?autoplay=1&mute=1&loop=1&playlist=${HERO_FILM_YT}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1&fs=0`}
              allow="autoplay; encrypted-media"
              className="pointer-events-none h-full w-full border-0"
            />
          </div>
        </motion.div>
        <div className="absolute inset-0 bg-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/45 via-transparent to-ink/30" />
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="site-wide relative z-10 grid flex-1 items-end gap-6 pt-24 pb-2 text-white sm:gap-10 sm:pt-32 md:grid-cols-[minmax(0,1.6fr)_minmax(16rem,0.9fr)]"
      >
        <div>
          <motion.p
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 5.55, duration: 0.9 }}
            className="text-[10px] uppercase tracking-[0.5em] text-primary drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]"
          >
            {t("hero.eyebrow")}
          </motion.p>
          <h1 className="mt-3 font-display text-[clamp(2.55rem,13vw,8.2rem)] leading-[0.88] tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)] sm:mt-5">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 70, filter: "blur(16px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 5.7, duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {t("hero.title1")}
            </motion.span>
            <motion.span
              className="mt-1 block italic text-primary"
              initial={{ opacity: 0, y: 70, filter: "blur(16px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 5.95, duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {t("hero.title2")}
            </motion.span>
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 6.2, duration: 1 }}
          className="flex flex-col justify-end gap-7 md:border-s md:border-white/15 md:ps-10"
        >
          <p className="max-w-sm text-sm leading-relaxed text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)] sm:text-base">
            {t("hero.sub")}
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to="/films"
              className="shine group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-primary px-7 py-3.5 text-xs uppercase tracking-[0.25em] text-primary-foreground transition-transform hover:scale-[1.03] sm:w-auto"
            >
              <Play size={14} fill="currentColor" />
              {t("hero.cta")}
            </Link>
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/70 bg-ink/40 px-7 py-3.5 text-xs uppercase tracking-[0.25em] text-white backdrop-blur-sm transition-colors hover:border-primary hover:text-primary sm:w-auto"
            >
              {t("hero.cta2")}
              <ArrowRight size={14} className="rtl:rotate-180" />
            </Link>
          </div>
        </motion.div>
      </motion.div>

      <FilmOrbit scrollRotate={ringRotate} scrollY={ringY} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 6.6 }}
        className="relative z-10 mb-8 mt-2 text-center"
      >
        <p className="text-[9px] uppercase tracking-[0.4em] text-white/60">{t("hero.scroll")}</p>
        <motion.span
          className="mx-auto mt-3 block h-10 w-px bg-gradient-to-b from-primary to-transparent"
          animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          style={{ transformOrigin: "top" }}
        />
      </motion.div>
    </section>
  );
}
