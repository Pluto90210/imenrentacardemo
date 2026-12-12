import { Link } from "@tanstack/react-router";
import { CalendarCheck, Phone } from "lucide-react";
import { useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

/** Desktop: floating WhatsApp button. Mobile: sticky bar with call, WhatsApp and booking. */
export function FloatingActions() {
  const { t } = useLang();
  return (
    <>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t(ui.common.bookWhatsapp)}
        className="fixed end-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift transition hover:scale-105 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-whatsapp/40 md:inline-flex"
      >
        <WhatsAppIcon className="size-7" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-ink-border bg-ink text-ink-foreground md:hidden">
        <a href={site.phoneHref} className="flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold">
          <Phone className="size-4" aria-hidden="true" />
          {t(ui.common.call)}
        </a>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 flex-col items-center justify-center gap-0.5 bg-whatsapp text-[11px] font-bold text-whatsapp-foreground"
        >
          <WhatsAppIcon className="size-4" />
          {t(ui.common.whatsapp)}
        </a>
        <Link to="/contact" hash="booking" className="flex h-14 flex-col items-center justify-center gap-0.5 bg-primary text-[11px] font-bold text-primary-foreground">
          <CalendarCheck className="size-4" aria-hidden="true" />
          {t(ui.nav.book)}
        </Link>
      </div>
    </>
  );
}
