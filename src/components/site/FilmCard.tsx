import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Film } from "@/data/films";
import { categoryLabel } from "@/data/films";
import { useLang } from "@/lib/i18n";
import { Stars } from "./Stars";

export function FilmCard({
  film,
  index,
  total,
}: {
  film: Film;
  index: number;
  total: number;
}) {
  const { lang, t } = useLang();

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <Link
        to="/films/$slug"
        params={{ slug: film.slug }}
        className="group flex h-full flex-col overflow-hidden rounded-sm border border-white/12 bg-card/40 transition-colors hover:border-primary/50"
      >
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={film.poster}
            alt={film.title[lang]}
            loading="lazy"
            width={768}
            height={1152}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
          <span className="absolute start-3 top-3 rounded-sm bg-background/75 px-2 py-1 font-mono text-[10px] tracking-[0.2em] text-primary backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className="absolute end-3 top-3 rounded-sm border border-white/20 bg-background/60 px-2 py-1 text-[9px] uppercase tracking-[0.22em] text-foreground backdrop-blur-sm">
            {categoryLabel[film.category][lang]}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <p className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
            {film.year} · {film.runtime}
          </p>
          <h3 className="mt-2 line-clamp-2 min-h-[2.6em] font-display text-xl leading-tight text-foreground">
            {film.title[lang]}
          </h3>
          <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{film.tagline[lang]}</p>
          <div className="mt-auto flex items-center justify-between pt-4">
            <Stars value={film.rating} size={12} />
            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.22em] text-primary">
              {t("films.watch")}
              <ArrowUpRight size={12} className="rtl:-scale-x-100" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
