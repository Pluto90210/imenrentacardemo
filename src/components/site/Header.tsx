import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import logoMark from "@/assets/logo-mark.png.asset.json";
import { LANGS, useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: ui.nav.home },
  { to: "/fleet", label: ui.nav.fleet },
  { to: "/services", label: ui.nav.services },
  { to: "/guide", label: ui.nav.guide },
  { to: "/about", label: ui.nav.about },
  { to: "/faq", label: ui.nav.faq },
  { to: "/contact", label: ui.nav.contact },
] as const;

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)} dir="ltr">
      <img src={logoMark.url} alt="" width={791} height={182} className="h-6 w-auto md:h-7" />
      <span className="font-display text-[15px] leading-none font-extrabold tracking-tight md:text-lg">
        IMEN <span className="font-semibold opacity-80">RENT A CAR</span>
      </span>
    </span>
  );
}

export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t(ui.nav.language)} className={cn("flex items-center rounded-full border border-ink-border p-0.5", className)}>
      {LANGS.map((x) => (
        <button
          key={x.code}
          type="button"
          lang={x.code}
          aria-label={x.label}
          aria-pressed={lang === x.code}
          onClick={() => setLang(x.code)}
          className={cn(
            "h-7 min-w-9 cursor-pointer rounded-full px-2 text-xs font-bold transition focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary",
            lang === x.code ? "bg-ink-foreground text-ink" : "text-ink-muted hover:text-ink-foreground",
          )}
        >
          {x.short}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-ink-foreground transition-[background-color,box-shadow,border-color] duration-300",
        scrolled || open ? "border-b border-ink-border bg-ink/92 shadow-lift backdrop-blur-md" : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-4 md:h-20">
        <Link to="/" aria-label={t(ui.nav.homeAria)} onClick={() => setOpen(false)} className="shrink-0 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary">
          <Logo />
        </Link>

        <nav aria-label={t(ui.nav.menu)} className="hidden items-center gap-1 xl:flex">
          {links.map((x) => (
            <Link
              key={x.to}
              to={x.to}
              activeOptions={{ exact: x.to === "/" }}
              className="rounded-full px-3 py-2 text-sm font-semibold text-ink-muted transition hover:text-ink-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary data-[status=active]:text-ink-foreground"
            >
              {t(x.label)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <LangSwitch className="hidden sm:flex" />
          <a
            href={site.phoneHref}
            dir="ltr"
            className="hidden items-center gap-2 text-sm font-bold text-ink-foreground lg:flex"
          >
            <Phone className="size-4 text-primary" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <Link
            to="/contact"
            hash="booking"
            className="hidden h-10 items-center rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/40 md:inline-flex"
          >
            {t(ui.nav.book)}
          </Link>
          <button
            type="button"
            aria-label={open ? t(ui.nav.close) : t(ui.nav.menu)}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-ink-border xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink-border bg-ink md:h-[calc(100dvh-5rem)] xl:hidden">
          <nav aria-label={t(ui.nav.menu)} className="container-site flex flex-col py-6">
            {links.map((x) => (
              <Link
                key={x.to}
                to={x.to}
                activeOptions={{ exact: x.to === "/" }}
                onClick={() => setOpen(false)}
                className="border-b border-ink-border py-4 font-display text-2xl font-bold text-ink-foreground data-[status=active]:text-primary"
              >
                {t(x.label)}
              </Link>
            ))}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <LangSwitch />
              <a href={site.phoneHref} dir="ltr" className="flex items-center gap-2 font-bold">
                <Phone className="size-4 text-primary" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </div>
            <Link
              to="/contact"
              hash="booking"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground"
            >
              {t(ui.nav.book)}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
