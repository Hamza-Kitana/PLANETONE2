import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { Stars } from "@/components/site/Stars";
import { categoryLabel, films, getFilm } from "@/data/films";
import { useLang } from "@/lib/i18n";
import { youtubeEmbedSrc } from "@/lib/youtube";

export const Route = createFileRoute("/films/$slug")({
  loader: ({ params }) => {
    const film = getFilm(params.slug);
    if (!film) throw notFound();
    return { slug: film.slug, title: film.title.en, synopsis: film.synopsis.en };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Film not found — Planet One" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: `${loaderData.title} — Planet One` },
        { name: "description", content: loaderData.synopsis.slice(0, 155) },
        { property: "og:title", content: `${loaderData.title} — Planet One` },
        { property: "og:description", content: loaderData.synopsis.slice(0, 155) },
      ],
    };
  },
  component: FilmDetail,
});

function FilmDetail() {
  const { slug } = Route.useParams();
  const { t, lang } = useLang();
  const film = getFilm(slug);
  if (!film) return null;

  const idx = films.findIndex((f) => f.slug === slug);
  const next = films[(idx + 1) % films.length]!;
  const prev = films[(idx - 1 + films.length) % films.length]!;
  const cat = categoryLabel[film.category][lang];
  const youtube = youtubeEmbedSrc(film.trailer);

  return (
    <article className="relative bg-background">
      <section className="relative overflow-hidden">
        <motion.img
          key={film.poster}
          src={film.poster}
          alt=""
          aria-hidden
          initial={{ scale: 1.18, opacity: 0 }}
          animate={{ scale: 1.06, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,color-mix(in_oklch,var(--background)_80%,transparent)_100%)]" />
        <div className="film-grain absolute inset-0" />

        <div className="site-wide relative z-10 pt-20 pb-8 md:pt-24 md:pb-10">
          <Link
            to="/films"
            className="mb-3 inline-flex w-fit items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-foreground/80 transition-colors hover:text-primary"
          >
            <ArrowLeft size={14} className="rtl:rotate-180" />
            {t("films.back")}
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 50, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex rounded-full border border-primary/50 bg-primary/15 px-4 py-1 text-[10px] uppercase tracking-[0.35em] text-primary">
              {cat}
            </span>
            <h1 className="mt-4 max-w-4xl font-display text-[clamp(2rem,6.5vw,5.2rem)] leading-[0.92]">
              {film.title[lang]}
            </h1>
            <p className="mt-3 font-display text-base italic text-foreground/80 md:mt-4 md:text-xl">{film.tagline[lang]}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-foreground/75 md:mt-6 md:gap-6">
              <Stars value={film.rating} size={16} />
              <span>{film.year}</span>
              <span>{film.runtime}</span>
              <span>{film.director[lang]}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="site-wide relative z-10 py-10 md:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-10 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="scene-3d mx-auto w-40 shrink-0 sm:w-44 md:mx-0 md:w-52 lg:w-56"
          >
            <div className="overflow-hidden rounded-sm border border-white/15 shadow-[var(--shadow-cine)]">
              <img
                src={film.poster}
                alt={film.title[lang]}
                className="aspect-[2/3] w-full object-cover"
              />
            </div>
          </motion.div>

          <div className="min-w-0 flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[10px] uppercase tracking-[0.4em] text-primary">{t("films.synopsis")}</h2>
              <p className="mt-4 max-w-2xl text-sm leading-[1.85] text-muted-foreground md:mt-5 md:text-base">
                {film.synopsis[lang]}
              </p>
            </motion.div>

            <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-10">
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.4em] text-primary">{t("films.credits")}</h2>
                <dl className="mt-4 space-y-0 text-sm">
                  {[
                    [t("films.director"), film.director[lang]],
                    [t("films.year"), String(film.year)],
                    [t("films.runtime"), film.runtime],
                    [t("films.genre"), cat],
                    [t("films.rating"), `${film.rating.toFixed(1)} / 5`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-foreground/20 py-2.5">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="text-end text-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.4em] text-primary">{t("films.awards")}</h2>
                <ul className="mt-4 space-y-3">
                  {film.awards.map((a) => (
                    <li
                      key={a.en}
                      className="border-s-2 border-primary ps-4 text-sm leading-relaxed text-muted-foreground"
                    >
                      {a[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-wide pb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto w-full max-w-[22rem] sm:max-w-md md:max-w-lg"
        >
          <div className="relative overflow-hidden rounded-sm border border-white/15 bg-ink shadow-[var(--shadow-cine)]">
            <div className="aspect-video w-full">
              {youtube ? (
                <iframe
                  src={youtube}
                  title={`${film.title[lang]} trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full"
                />
              ) : (
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={film.poster}
                  src={film.trailer}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>
          <p className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            <Play size={12} /> {t("films.watch")} · {film.runtime}
          </p>
        </motion.div>
      </section>

      <section className="border-t border-border">
        <div className="site-wide grid divide-y divide-border py-2 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <Link
            to="/films/$slug"
            params={{ slug: prev.slug }}
            className="group flex items-center gap-4 py-5 pe-4 sm:py-6"
          >
            <img
              src={prev.poster}
              alt=""
              className="h-20 w-14 shrink-0 rounded-sm object-cover ring-1 ring-white/15 transition-transform duration-500 group-hover:scale-[1.03] sm:h-[5.5rem] sm:w-16"
            />
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.32em] text-primary">
                <ArrowLeft size={12} className="rtl:rotate-180" />
                {t("films.prev")}
              </p>
              <p className="mt-1.5 truncate font-display text-xl leading-tight sm:text-2xl">{prev.title[lang]}</p>
            </div>
          </Link>
          <Link
            to="/films/$slug"
            params={{ slug: next.slug }}
            className="group flex items-center justify-end gap-4 py-5 ps-4 sm:py-6"
          >
            <div className="min-w-0 text-end">
              <p className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.32em] text-primary">
                {t("films.next")}
                <ArrowRight size={12} className="rtl:rotate-180" />
              </p>
              <p className="mt-1.5 truncate font-display text-xl leading-tight sm:text-2xl">{next.title[lang]}</p>
            </div>
            <img
              src={next.poster}
              alt=""
              className="h-20 w-14 shrink-0 rounded-sm object-cover ring-1 ring-white/15 transition-transform duration-500 group-hover:scale-[1.03] sm:h-[5.5rem] sm:w-16"
            />
          </Link>
        </div>
      </section>
    </article>
  );
}
