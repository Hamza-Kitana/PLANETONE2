import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { films, categoryLabel } from "@/data/films";
import { useLang } from "@/lib/i18n";
import { Stars } from "./Stars";

const INTERVAL = 2600;

export function FeaturedShowcase() {
  const { t, lang, dir } = useLang();
  const [index, setIndex] = useState(0);
  const [flip, setFlip] = useState(1);
  const [paused, setPaused] = useState(false);
  const film = films[index]!;
  const rtl = dir === "rtl";

  const go = (delta: number) => {
    setFlip(delta);
    setIndex((n) => (n + delta + films.length) % films.length);
  };

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => go(1), INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, index]);

  return (
    <section className="relative flex min-h-0 items-center overflow-hidden py-12 md:min-h-[100svh] md:py-16">
      <AnimatePresence mode="sync">
        <motion.div
          key={film.slug + "-bg"}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img src={film.poster} alt="" aria-hidden className="h-full w-full scale-110 object-cover blur-2xl" />
          <div className="absolute inset-0 bg-background/78" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,color-mix(in_oklch,var(--background)_88%,transparent)_100%)]" />
        </motion.div>
      </AnimatePresence>

      <div className="site-wide relative z-10 grid w-full items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_1.1fr] md:gap-16">
        <div
          className="scene-3d mx-auto w-full max-w-[min(78vw,22rem)] md:mx-0 md:max-w-[min(100%,52vh)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" custom={flip}>
            <motion.div
              key={film.slug}
              custom={flip}
              initial={{ rotateY: flip * 70, opacity: 0, z: -60 }}
              animate={{ rotateY: 0, opacity: 1, z: 0 }}
              exit={{ rotateY: flip * -70, opacity: 0, z: -60 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="preserve-3d relative aspect-[3/4] overflow-hidden rounded-sm border border-white/15 shadow-[var(--shadow-cine)]"
            >
              <img
                src={film.poster}
                alt={film.title[lang]}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <p className="absolute bottom-4 start-4 font-mono text-[10px] uppercase tracking-[0.35em] text-primary">
                {String(index + 1).padStart(2, "0")} / {String(films.length).padStart(2, "0")}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="min-w-0 text-foreground">
          <AnimatePresence mode="wait">
            <motion.div
              key={film.slug + "-copy"}
              initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.5em] text-primary">
                {t("films.kicker")} · {film.year} · {categoryLabel[film.category][lang]}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,10vw,5rem)] leading-[0.95] md:mt-5 md:text-[clamp(2.4rem,5.4vw,5rem)]">
                {film.title[lang]}
              </h2>
              <p className="mt-4 text-lg italic text-foreground/80">{film.tagline[lang]}</p>
              <div className="mt-4">
                <Stars value={film.rating} size={16} />
              </div>
              <p className="mt-6 max-w-xl text-sm leading-loose text-muted-foreground sm:text-base">
                {film.synopsis[lang]}
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.28em] text-muted-foreground">
                {t("films.director")} — {film.director[lang]}
              </p>
              <Link
                to="/films/$slug"
                params={{ slug: film.slug }}
                className="mt-8 inline-flex items-center gap-3 border-b border-primary pb-2 text-xs uppercase tracking-[0.3em] text-primary"
              >
                {t("films.watch")}
                <ArrowRight size={14} className="rtl:rotate-180" />
              </Link>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              aria-label="Previous film"
              onClick={() => go(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {rtl ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
            </button>
            <button
              type="button"
              aria-label="Next film"
              onClick={() => go(1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {rtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </button>
            <div className="hidden flex-1 items-center gap-2 md:flex">
              {films.map((f, n) => (
                <button
                  key={f.slug}
                  type="button"
                  onClick={() => {
                    setFlip(n > index ? 1 : -1);
                    setIndex(n);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    n === index ? "w-10 bg-primary" : "w-3 bg-foreground/25 hover:bg-foreground/50"
                  }`}
                  aria-label={f.title[lang]}
                />
              ))}
            </div>
            <p className="ms-auto font-mono text-[11px] tracking-[0.3em] text-muted-foreground md:hidden">
              {String(index + 1).padStart(2, "0")} / {String(films.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
