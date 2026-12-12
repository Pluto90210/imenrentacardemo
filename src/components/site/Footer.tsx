import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "./Header";
import { FacebookIcon, WhatsAppIcon } from "./icons";

export function Footer() {
  const { t } = useLang();
  const linkCls = "text-sm text-ink-muted transition hover:text-ink-foreground";
  return (
    <footer className="bg-ink pb-24 text-ink-foreground md:pb-0">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">{t(ui.footer.tagline)}</p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(ui.footer.facebook)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink-border transition hover:bg-ink-foreground hover:text-ink"
            >
              <FacebookIcon className="size-4" />
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(ui.common.whatsapp)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink-border transition hover:bg-whatsapp hover:text-whatsapp-foreground"
            >
              <WhatsAppIcon className="size-4" />
            </a>
          </div>
        </div>

        <nav aria-label={t(ui.footer.explore)} className="flex flex-col gap-3">
          <h2 className="text-xs font-bold tracking-[0.2em] text-primary uppercase">{t(ui.footer.explore)}</h2>
          <Link to="/fleet" className={linkCls}>{t(ui.nav.fleet)}</Link>
          <Link to="/services" className={linkCls}>{t(ui.nav.services)}</Link>
          <Link to="/about" className={linkCls}>{t(ui.nav.about)}</Link>
          <Link to="/contact" className={linkCls}>{t(ui.nav.contact)}</Link>
        </nav>

        <nav aria-label={t(ui.footer.info)} className="flex flex-col gap-3">
          <h2 className="text-xs font-bold tracking-[0.2em] text-primary uppercase">{t(ui.footer.info)}</h2>
          <Link to="/guide" className={linkCls}>{t(ui.nav.guide)}</Link>
          <Link to="/faq" className={linkCls}>{t(ui.nav.faq)}</Link>
          <Link to="/contact" hash="booking" className={linkCls}>{t(ui.booking.title)}</Link>
        </nav>

        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-bold tracking-[0.2em] text-primary uppercase">{t(ui.footer.contact)}</h2>
          <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className={`${linkCls} flex gap-2.5`}>
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            {t(ui.common.address)}
          </a>
          <a href={site.phoneHref} className={`${linkCls} flex gap-2.5`}>
            <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span dir="ltr">{site.phoneDisplay}</span>
          </a>
          <a href={`mailto:${site.email}`} className={`${linkCls} flex gap-2.5 break-all`}>
            <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            {site.email}
          </a>
        </div>
      </div>
      <div className="border-t border-ink-border">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {site.name}. {t(ui.footer.rights)}
          </p>
          <p className="max-w-xl md:text-end">
            {t(ui.footer.notice)} {t(ui.footer.photoCredits)}
          </p>
        </div>
      </div>
    </footer>
  );
}
