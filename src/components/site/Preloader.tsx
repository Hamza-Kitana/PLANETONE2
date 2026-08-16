import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { BrandLogo } from "@/components/site/BrandLogo";

export function Preloader() {
  const { t, lang } = useLang();
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(100, ((now - start) / 2200) * 100);
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 320);
    };
    raf = requestAnimationFrame(tick);
    document.body.style.overflow = "hidden";
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background film-grain vignette"
          exit={{ opacity: 0, scale: 1.06, filter: "blur(14px)" }}
          transition={{ duration: 0.8, ease: [0.7, 0, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.86, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <BrandLogo className="h-28 max-w-[80vw] sm:h-40 md:h-52" />
          </motion.div>

          <div className="mt-8 text-center">
            <p className="text-[11px] uppercase tracking-[0.5em] text-muted-foreground">
              {t("loading.line")}
            </p>
          </div>

          <div className="mt-8 h-px w-[min(16rem,70vw)] overflow-hidden bg-border">
            <motion.div
              className="h-full bg-primary"
              style={{ width: `${progress}%`, transformOrigin: lang === "ar" ? "right" : "left" }}
            />
          </div>
          <p className="mt-3 font-mono text-xs text-muted-foreground">{Math.round(progress)}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
