import { Link, useRouterState } from "@tanstack/react-router";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { BrandLogo } from "@/components/site/BrandLogo";

const links = [
  { to: "/", key: "nav.home" },
  { to: "/films", key: "nav.films" },
  { to: "/about", key: "nav.about" },
  { to: "/contact", key: "nav.contact" },
] as const;

export function Nav() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const lightNav = pathname === "/" && !scrolled && !open;

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500 ${
        scrolled || open
          ? "border-b border-border/60 bg-background/92 py-2.5 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-3 md:py-4"
      }`}
    >
      <nav className="site-wide flex items-center justify-between gap-3">
        <Link to="/" className="group flex min-w-0 items-center" onClick={() => setOpen(false)}>
          <BrandLogo
            className={`transition-all duration-500 ${
              scrolled || open ? "h-9 sm:h-11 md:h-12" : "h-11 sm:h-14 md:h-16"
            }`}
          />
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((l) => {
            const active = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`group relative text-xs uppercase tracking-[0.28em] transition-colors ${
                  lightNav || !scrolled
                    ? "text-white/85 hover:text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <span className={active ? "text-white" : undefined}>{t(l.key)}</span>
                <span
                  className={`absolute -bottom-2 left-0 h-px bg-primary transition-all duration-500 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="rounded-full border border-white/45 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:border-primary hover:text-primary"
          >
            {lang === "en" ? "العربية" : "English"}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="rounded-full border border-white/45 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-white"
          >
            {lang === "en" ? "ع" : "EN"}
          </button>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-white/45 text-white"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-x-0 bottom-0 top-[calc(3.5rem+env(safe-area-inset-top))] z-40 flex flex-col justify-between bg-background/96 px-[max(1.1rem,env(safe-area-inset-left))] pb-[max(2rem,env(safe-area-inset-bottom))] pt-8 backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((l) => {
              const active = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`border-b border-border py-5 font-display text-4xl leading-none ${
                    active ? "text-primary" : "text-foreground"
                  }`}
                >
                  {t(l.key)}
                </Link>
              );
            })}
          </div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">Planet One · Cinema</p>
        </motion.div>
      )}
    </header>
  );
}
