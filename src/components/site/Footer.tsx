import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { BrandLogo } from "@/components/site/BrandLogo";

const pages = [
  { to: "/", key: "nav.home" },
  { to: "/films", key: "nav.films" },
  { to: "/about", key: "nav.about" },
  { to: "/contact", key: "nav.contact" },
] as const;

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-card">
      <div className="site-wide flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.4em] text-primary">{t("footer.cta")}</p>
          <p className="mt-1 font-display text-2xl sm:text-3xl">{t("contact.title")}</p>
        </div>
        <Link
          to="/contact"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-primary-foreground"
        >
          {t("footer.write")}
          <ArrowRight size={14} className="rtl:rotate-180" />
        </Link>
      </div>

      <div className="site-wide grid gap-10 border-t border-border py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <BrandLogo className="h-16 sm:h-20" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{t("hero.sub")}</p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.32em] text-primary">{t("footer.pages")}</p>
          <ul className="mt-4 space-y-3">
            {pages.map((p) => (
              <li key={p.to}>
                <Link
                  to={p.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {t(p.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.32em] text-primary">{t("contact.studio")}</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
              <span>{t("footer.address")}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="shrink-0 text-primary" />
              <a href="mailto:hello@planetone.film" className="hover:text-primary">
                hello@planetone.film
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="shrink-0 text-primary" />
              <a href="tel:+962790000000" className="hover:text-primary">
                +962 7 9000 0000
              </a>
            </li>
            <li className="pt-1">{t("contact.hours")}</li>
          </ul>
        </div>
      </div>

      <div className="site-wide flex flex-col gap-2 border-t border-border py-5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {year} Planet One. {t("footer.rights")}
        </span>
        <span>Amman · Jordan</span>
      </div>
    </footer>
  );
}
