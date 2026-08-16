import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useEffect, useState } from "react";
import { FilmCard } from "@/components/site/FilmCard";
import { categories, categoryLabel, films, type Category } from "@/data/films";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/films/")({
  head: () => ({
    meta: [
      { title: "Films — Planet One Documentary Archive" },
      {
        name: "description",
        content:
          "Browse the Planet One archive: award-winning documentary films on nature, culture, science and the people who live at the edges.",
      },
      { property: "og:title", content: "Films — Planet One" },
      { property: "og:description", content: "The full Planet One documentary archive." },
    ],
  }),
  component: FilmsPage,
});

const BACKDROPS = films.slice(0, 8);

function FilmsPage() {
  const { t, lang } = useLang();
  const [cat, setCat] = useState<Category | "all">("all");
  const [bg, setBg] = useState(0);
  const list = cat === "all" ? films : films.filter((f) => f.category === cat);
  const current = BACKDROPS[bg]!;

  useEffect(() => {
    const id = window.setInterval(() => {
      setBg((n) => (n + 1) % BACKDROPS.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="relative overflow-hidden pt-24 pb-10 md:pt-28 md:pb-14">
        <AnimatePresence mode="sync">
          <motion.img
            key={current.slug}
            src={current.poster}
            alt=""
            aria-hidden
            initial={{ opacity: 0, scale: 1.18, filter: "blur(18px)" }}
            animate={{ opacity: 1, scale: 1.08, filter: "blur(10px)" }}
            exit={{ opacity: 0, scale: 1.02, filter: "blur(22px)" }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/78 to-ink/25" />
        <div className="film-grain absolute inset-0 opacity-70" />

        <section className="site-wide relative z-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.5em] text-primary">{t("films.kicker")}</p>
              <h1 className="mt-5 font-display text-[clamp(3rem,10vw,8rem)] leading-[0.85] text-foreground">
                {t("films.title")}
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.9 }}
              className="max-w-sm text-sm leading-relaxed text-foreground/80"
            >
              {t("films.page.sub")}
            </motion.p>
          </div>

          <div className="mt-8 text-center">
            <p className="font-display text-[clamp(2.4rem,8vw,4.5rem)] leading-none text-primary">
              {String(list.length).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
              {t("films.showing")} · {list.length} / {films.length} {t("films.count")}
            </p>
          </div>

          <LayoutGroup>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {([{ id: "all" as const, label: t("films.all.genres") }, ...categories.map((c) => ({ id: c, label: categoryLabel[c][lang] }))]).map((item) => {
              const active = cat === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCat(item.id)}
                  className={`relative shrink-0 overflow-hidden rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.25em] transition-colors ${
                    active
                      ? "border-transparent text-primary-foreground"
                      : "border-foreground/25 text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="genre-pill"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
          </LayoutGroup>
        </section>
      </header>

      <section className="site-wide relative z-10 -mt-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 36, filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -24, filter: "blur(10px)" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid auto-rows-fr grid-cols-2 gap-3 pb-28 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
          >
            {list.map((f, i) => (
              <FilmCard key={f.slug} film={f} index={i} total={list.length} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
