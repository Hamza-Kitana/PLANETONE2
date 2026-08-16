import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealText } from "@/components/site/Reveal";
import { useLang } from "@/lib/i18n";
import { films } from "@/data/films";
import heroBg from "@/assets/hero-cosmos.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Planet One Documentary Studio" },
      {
        name: "description",
        content:
          "Planet One is an independent documentary production house: small crews, long timelines, cinema-grade craft and local voices.",
      },
      { property: "og:title", content: "About — Planet One" },
      { property: "og:description", content: "How we research, shoot and finish documentary films." },
    ],
  }),
  component: AboutPage,
});

const team = [
  { name: "Layla Haddad", role: { en: "Founder / Director", ar: "المؤسِّسة / مخرجة" }, poster: films[0]!.poster },
  { name: "Marco Villa", role: { en: "Director of Photography", ar: "مدير التصوير" }, poster: films[1]!.poster },
  { name: "Rana Osman", role: { en: "Director / Producer", ar: "مخرجة / منتجة" }, poster: films[2]!.poster },
  { name: "Idris Karim", role: { en: "Editor", ar: "مونتير" }, poster: films[3]!.poster },
];

const stats = [
  { n: "42", k: "stats.films" },
  { n: "17", k: "stats.awards" },
  { n: "31", k: "stats.countries" },
  { n: "12", k: "stats.years" },
];

function AboutPage() {
  const { t, lang } = useLang();
  const values = [1, 2, 3, 4].map((n) => ({ t: t(`about.v${n}t`), d: t(`about.v${n}d`) }));
  const strip = films.slice(0, 8);

  return (
    <div className="min-h-screen bg-background">
      <section className="relative flex min-h-[78svh] overflow-hidden film-grain vignette">
        <img src={heroBg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 hidden md:flex">
          {films.slice(0, 5).map((f, i) => (
            <motion.img
              key={f.slug}
              src={f.poster}
              alt=""
              aria-hidden
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 0.35, y: 0 }}
              transition={{ delay: 0.15 * i, duration: 1 }}
              className="h-full flex-1 object-cover"
              style={{ transform: `translateY(${i % 2 === 0 ? "0" : "8%"})` }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />

        <div className="site-wide relative z-10 flex min-h-[78svh] flex-col justify-end pb-12 pt-28 md:pb-16">
          <p className="text-[10px] uppercase tracking-[0.5em] text-primary">{t("about.kicker")}</p>
          <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-muted-foreground">{t("about.est")}</p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.2rem,8vw,5.4rem)] leading-[0.95]">
            <RevealText text={t("about.title")} />
          </h1>
          <p className="mt-6 max-w-md font-display text-lg italic text-primary/90 md:text-2xl">{t("about.quote")}</p>
        </div>
      </section>

      <div className="no-scrollbar flex gap-2 overflow-x-auto border-y border-white/10 py-2">
        {strip.map((f) => (
          <img
            key={f.slug}
            src={f.poster}
            alt=""
            className="h-24 w-16 shrink-0 object-cover opacity-70 sm:h-32 sm:w-20"
          />
        ))}
      </div>

      <section className="site-wide grid gap-10 py-16 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:py-24">
        <Reveal>
          <p className="font-display text-5xl leading-none text-primary/80 md:text-7xl">01</p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl">{t("about.kicker")}</h2>
        </Reveal>
        <div className="space-y-8">
          <Reveal>
            <p className="text-sm leading-[1.9] text-muted-foreground md:text-base">{t("about.p1")}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-sm leading-[1.9] text-muted-foreground md:text-base">{t("about.p2")}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/10">
        <div className="site-wide grid grid-cols-2 gap-px bg-white/10 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.06} className="bg-background px-4 py-8 text-center md:py-12">
              <p className="font-display text-4xl text-primary md:text-5xl">{s.n}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">{t(s.k)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="site-wide py-16 md:py-24">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.45em] text-primary">02</p>
          <h2 className="mt-3 font-display text-3xl md:text-5xl">{t("about.valuesTitle")}</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.07}>
              <article className="group relative overflow-hidden rounded-sm border border-white/12 bg-card/30 p-6 transition-colors hover:border-primary/40 md:p-8">
                <p className="absolute end-4 top-2 font-display text-6xl text-white/5 transition-colors group-hover:text-primary/15 md:text-7xl">
                  0{i + 1}
                </p>
                <p className="relative font-mono text-[10px] tracking-[0.3em] text-primary">0{i + 1}</p>
                <h3 className="relative mt-4 font-display text-2xl">{v.t}</h3>
                <p className="relative mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{v.d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="site-wide pb-16 md:pb-24">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.45em] text-primary">03</p>
          <h2 className="mt-3 font-display text-3xl md:text-5xl">{t("about.teamTitle")}</h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <article className="group overflow-hidden rounded-sm border border-white/12">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={m.poster}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                    <p className="font-display text-lg leading-tight md:text-xl">{m.name}</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.22em] text-primary">{m.role[lang]}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/10">
        <img src={films[4]!.poster} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-background/75" />
        <div className="site-wide relative flex flex-col items-start gap-6 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.4em] text-primary">{t("footer.cta")}</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl md:text-5xl">{t("contact.title")}</h2>
          </Reveal>
          <Link
            to="/contact"
            className="shine relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-primary px-7 py-3.5 text-xs uppercase tracking-[0.25em] text-primary-foreground"
          >
            {t("about.cta")}
            <ArrowRight size={14} className="rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </div>
  );
}
