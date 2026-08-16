import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { films } from "@/data/films";
import { useLang } from "@/lib/i18n";

const REEL = films.slice(0, 8);

export function ScrollReel() {
  const { t, lang, dir } = useLang();
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrap,
    offset: ["start 0.92", "end 0.12"],
  });

  useLayoutEffect(() => {
    const measure = () => {
      const el = track.current;
      if (!el) return;
      const view = el.parentElement?.clientWidth ?? window.innerWidth;
      setTravel(Math.max(0, el.scrollWidth - view));
    };
    measure();
    const imgs = track.current?.querySelectorAll("img") ?? [];
    imgs.forEach((img) => img.addEventListener("load", measure));
    window.addEventListener("resize", measure);
    const t = window.setTimeout(measure, 400);
    return () => {
      imgs.forEach((img) => img.removeEventListener("load", measure));
      window.removeEventListener("resize", measure);
      window.clearTimeout(t);
    };
  }, [dir, lang]);

  const x = useTransform(scrollYProgress, [0, 1], dir === "rtl" ? [0, travel] : [0, -travel]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={wrap} className="relative bg-background py-12 md:py-16">
      <div className="site-wide relative z-10 mb-6 flex items-end justify-between gap-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.5em] text-primary">{t("films.kicker")}</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,6vw,4.2rem)] leading-none">{t("films.title")}</h2>
        </div>
        <p className="hidden max-w-xs text-end text-xs leading-relaxed text-muted-foreground md:block">
          {t("films.sub")}
        </p>
      </div>

      <div className="relative overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex w-max items-stretch gap-6 px-[6vw] will-change-transform">
          {REEL.map((film, i) => (
            <Link
              key={film.slug}
              to="/films/$slug"
              params={{ slug: film.slug }}
              className="group relative w-[min(58vw,18.5rem)] shrink-0 overflow-hidden rounded-sm border border-border shadow-[var(--shadow-cine)]"
            >
              <div className="aspect-[2/3] overflow-hidden">
                <img
                  src={film.poster}
                  alt={film.title[lang]}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                  {String(i + 1).padStart(2, "0")} · {film.year}
                </p>
                <h3 className="mt-2 font-display text-2xl text-white md:text-3xl">{film.title[lang]}</h3>
              </div>
            </Link>
          ))}

          <Link
            to="/films"
            className="relative flex w-[min(72vw,22rem)] shrink-0 flex-col justify-between overflow-hidden rounded-sm border border-primary/40 bg-card p-8 shadow-[var(--shadow-cine)]"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-primary">{t("films.end")}</p>
              <h3 className="mt-5 font-display text-4xl leading-tight md:text-5xl">{t("films.end.title")}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t("films.end.sub")}</p>
            </div>
            <span className="mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary">
              {t("films.all")}
              <ArrowRight size={14} className="rtl:rotate-180" />
            </span>
          </Link>
        </motion.div>
      </div>

      <div className="site-wide relative z-10 mt-6">
        <div className="h-px w-full overflow-hidden bg-border">
          <motion.div className="h-full bg-primary" style={{ width: progress }} />
        </div>
      </div>
    </section>
  );
}
