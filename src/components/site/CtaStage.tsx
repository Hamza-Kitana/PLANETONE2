import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { films } from "@/data/films";
import { useLang } from "@/lib/i18n";
import { Reveal } from "./Reveal";

function Strip({ delay, duration, reverse }: { delay: number; duration: number; reverse: boolean }) {
  const stack = [...films.slice(0, 6), ...films.slice(0, 6)];
  return (
    <div className="relative h-full min-w-0 flex-1 overflow-hidden">
      <motion.div
        className="flex flex-col"
        initial={{ y: reverse ? "-50%" : "0%" }}
        animate={{ y: reverse ? "0%" : "-50%" }}
        transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
      >
        {stack.map((f, i) => (
          <img
            key={`${f.slug}-${i}`}
            src={f.poster}
            alt=""
            aria-hidden
            className="h-[42vh] w-full object-cover"
          />
        ))}
      </motion.div>
    </div>
  );
}

export function CtaStage() {
  const { t } = useLang();

  return (
    <section className="relative -mt-px overflow-hidden py-10 md:py-12">
      <div className="absolute inset-0 flex gap-1">
        <Strip duration={28} delay={0} reverse={false} />
        <Strip duration={36} delay={-4} reverse={true} />
        <Strip duration={24} delay={-8} reverse={false} />
        <div className="hidden md:contents">
          <Strip duration={32} delay={-2} reverse={true} />
          <Strip duration={26} delay={-6} reverse={false} />
          <Strip duration={34} delay={-10} reverse={true} />
        </div>
      </div>

      <div className="absolute inset-0 bg-background/72" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklch,var(--background)_20%,transparent),color-mix(in_oklch,var(--background)_82%,transparent))]" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

      <div className="site-wide relative z-10 flex w-full flex-col justify-center gap-8 py-4 md:flex-row md:items-end md:justify-between md:gap-12">
        <Reveal className="max-w-3xl">
          <p className="text-[10px] uppercase tracking-[0.5em] text-primary">{t("footer.cta")}</p>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.95]">
            {t("contact.title")}
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("contact.sub")}
          </p>
        </Reveal>

        <Reveal
          delay={0.12}
          className="w-full max-w-sm overflow-hidden rounded-2xl border border-primary/25 bg-ink/80 p-7 text-white shadow-[var(--shadow-cine)] backdrop-blur-xl sm:ml-auto sm:p-8"
        >
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#8af0e4]">{t("contact.studio")}</p>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-white">
            <p className="flex items-start gap-3">
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-[#8af0e4]">
                <MapPin size={14} />
              </span>
              Studio 7, Media District, Amman — Jordan
            </p>
            <p className="flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-[#8af0e4]">
                <Mail size={14} />
              </span>
              hello@planetone.film
            </p>
          </div>
          <Link
            to="/contact"
            className="shine group relative mt-8 inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-primary px-9 py-3.5 text-xs uppercase tracking-[0.25em] text-primary-foreground"
          >
            {t("nav.contact")}
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
