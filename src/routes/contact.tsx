import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Planet One Documentary Studio" },
      {
        name: "description",
        content: "Commissions, festivals and co-productions: get in touch with the Planet One studio team.",
      },
      { property: "og:title", content: "Contact — Planet One" },
      { property: "og:description", content: "Reach the Planet One studio for commissions and co-productions." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);

  const field =
    "w-full border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

  return (
    <div className="min-h-screen bg-background pt-28 md:pt-40">
      <section className="site-wide pb-28">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.5em] text-primary">{t("contact.kicker")}</p>
          <h1 className="mt-6 font-display text-[clamp(2.4rem,7vw,5.5rem)] leading-none">
            {t("contact.title")}
          </h1>
          <p className="mt-5 max-w-md text-sm text-muted-foreground">{t("contact.sub")}</p>
        </Reveal>

        <div className="mt-20 grid gap-16 md:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <form
              className="space-y-8"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <input required placeholder={t("contact.name")} className={field} />
              <input required type="email" placeholder={t("contact.email")} className={field} />
              <input placeholder={t("contact.subject")} className={field} />
              <textarea rows={4} required placeholder={t("contact.message")} className={field} />
              <button
                type="submit"
                className="shine relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-primary px-9 py-3.5 text-xs uppercase tracking-[0.25em] text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                <Send size={14} />
                {t("contact.send")}
              </button>
              {sent && <p className="text-sm text-primary">{t("contact.sent")}</p>}
            </form>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-8 border-s border-border/60 ps-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-primary">{t("contact.studio")}</p>
                <p className="mt-3 flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin size={16} className="mt-0.5 text-primary" />
                  Studio 7, Media District, Amman — Jordan
                </p>
              </div>
              <p className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail size={16} className="text-primary" /> hello@planetone.film
              </p>
              <p className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone size={16} className="text-primary" /> +962 7 9000 0000
              </p>
              <p className="text-sm text-muted-foreground">{t("contact.hours")}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
