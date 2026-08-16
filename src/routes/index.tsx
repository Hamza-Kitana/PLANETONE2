import { createFileRoute } from "@tanstack/react-router";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Hero } from "@/components/site/Hero";
import { FeaturedShowcase } from "@/components/site/FeaturedShowcase";
import { Reveal, RevealText } from "@/components/site/Reveal";
import { ScrollReel } from "@/components/site/ScrollReel";
import { CtaStage } from "@/components/site/CtaStage";
import { films } from "@/data/films";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Planet One — Documentary Films That Orbit the Truth" },
      {
        name: "description",
        content:
          "Planet One is an independent documentary film studio. Explore our archive of cinematic films about people, planets and the fragile space between them.",
      },
      { property: "og:title", content: "Planet One — Documentary Film Studio" },
      {
        property: "og:description",
        content: "Cinematic documentary films from expeditions across six continents and low orbit.",
      },
    ],
  }),
  component: Index,
});

const stats = [
  { value: 42, key: "stats.films" },
  { value: 17, key: "stats.awards" },
  { value: 31, key: "stats.countries" },
  { value: 12, key: "stats.years" },
];

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return <span ref={ref}>{n}</span>;
}

function Marquee() {
  const { lang } = useLang();
  const { scrollY } = useScroll();
  const x1 = useTransform(scrollY, (v) => v * -0.42);
  const x2 = useTransform(scrollY, (v) => v * 0.28);
  const items = [...films, ...films, ...films];

  return (
    <div className="relative space-y-3 overflow-hidden border-y border-border/60 py-7">
      <motion.div style={{ x: x1 }} className="flex w-max gap-12 will-change-transform">
        {items.map((f, i) => (
          <span
            key={`a-${i}`}
            className="flex items-center gap-12 whitespace-nowrap font-display text-3xl text-muted-foreground md:text-5xl"
          >
            {f.title[lang]}
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
        ))}
      </motion.div>
      <motion.div style={{ x: x2 }} className="flex w-max gap-12 will-change-transform">
        {items.map((f, i) => (
          <span
            key={`b-${i}`}
            className="flex items-center gap-12 whitespace-nowrap font-display text-2xl italic text-primary/70 md:text-4xl"
          >
            {f.tagline[lang]}
            <span className="h-1 w-1 rounded-full bg-border" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Index() {
  const { t } = useLang();
  const manifestoRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: manP } = useScroll({ target: manifestoRef, offset: ["start end", "end start"] });
  const manY = useTransform(manP, [0, 1], [60, -60]);
  const manScale = useTransform(manP, [0, 0.45, 1], [0.9, 1, 1.04]);

  return (
    <div className="bg-background">
      <Hero />

      <section ref={manifestoRef} className="site-wide overflow-hidden py-16 text-center md:py-32">
        <motion.div style={{ y: manY, scale: manScale }}>
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.5em] text-primary">{t("about.kicker")}</p>
          </Reveal>
          <h2 className="mt-8 font-display text-[clamp(1.8rem,4.5vw,3.4rem)] leading-[1.15]">
            <RevealText text={t("about.title")} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-loose text-muted-foreground sm:text-base">
              {t("about.p1")}
            </p>
          </Reveal>
        </motion.div>
      </section>

      <Marquee />

      <section className="site-wide grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4 md:gap-y-14 md:py-24">
        {stats.map((s, i) => (
          <Reveal key={s.key} delay={i * 0.1} className="text-center">
            <p className="font-display text-4xl text-gradient-gold md:text-6xl">
              <CountUp to={s.value} />
            </p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{t(s.key)}</p>
          </Reveal>
        ))}
      </section>

      <FeaturedShowcase />

      <ScrollReel />

      <CtaStage />
    </div>
  );
}
