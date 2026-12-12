import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Briefcase, Cog, Users } from "lucide-react";
import { useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { vehicleName, type Vehicle } from "@/content/vehicles";
import { buildEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function useVehicleText() {
  const { t } = useLang();
  return {
    transmission: (v: Vehicle) => (v.transmissions.length ? v.transmissions.map((x) => t(ui.cat[x])).join(" / ") : t(ui.common.toConfirmShort)),
    seats: (v: Vehicle) => (v.seats ? `${v.seats} ${t(ui.common.seats)}` : t(ui.common.toConfirmShort)),
    luggage: (v: Vehicle) => (v.luggageLitres ? `${v.luggageLitres} L` : t(ui.common.toConfirmShort)),
    price: (v: Vehicle) => (v.pricing.daily ? `${t(ui.common.from)} ${v.pricing.daily} ${t(ui.common.perDay)}` : null),
  };
}

export function vehicleEnquiryUrl(v: Vehicle, t: ReturnType<typeof useLang>["t"], lang: ReturnType<typeof useLang>["lang"]) {
  return whatsappUrl(buildEnquiryMessage(`${t(ui.enquiry.vehicleSubject)} ${vehicleName(v)}`, [], lang));
}

export function VehicleCard({ vehicle: v }: { vehicle: Vehicle }) {
  const { t, lang } = useLang();
  const text = useVehicleText();
  const image = v.images[0];
  const price = text.price(v);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link
        to="/fleet/$slug"
        params={{ slug: v.slug }}
        className="relative block bg-linear-to-b from-card to-surface focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/40"
        aria-label={`${vehicleName(v)} — ${t(ui.common.viewDetails)}`}
      >
        <div className="absolute start-4 top-4 z-10 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-bold tracking-wide text-ink-foreground uppercase">
            {t(ui.catOne[v.category])}
          </span>
          {v.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-primary-soft px-3 py-1 text-[11px] font-bold tracking-wide text-accent-foreground uppercase">
              {t(ui.cat[tag])}
            </span>
          ))}
        </div>
        {image ? (
          <img
            src={image.src}
            alt={t(image.alt)}
            width={image.width}
            height={image.height}
            loading="lazy"
            className="aspect-[16/10] w-full object-contain px-4 pt-12 pb-2 mix-blend-multiply transition duration-500 group-hover:scale-[1.04]"
          />
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">{v.brand}</p>
            <h3 className="font-display text-2xl font-bold">{v.model}</h3>
          </div>
          <p className="shrink-0 text-end text-sm">
            {price ? (
              <strong className="font-display text-base">{price}</strong>
            ) : (
              <>
                <span className="block font-semibold">{t(ui.common.priceOnRequest)}</span>
                <span className="block text-xs text-muted-foreground">{t(ui.common.toConfirm)}</span>
              </>
            )}
          </p>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{t(v.tagline)}</p>

        <dl className="mt-5 grid grid-cols-3 gap-2 border-y border-border py-4 text-sm">
          {[
            { icon: Cog, label: t(ui.booking.transmission), value: text.transmission(v) },
            { icon: Users, label: t(ui.common.seats), value: text.seats(v) },
            { icon: Briefcase, label: "L", value: text.luggage(v) },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex min-w-0 flex-col items-center gap-1.5 text-center">
              <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
              <dt className="sr-only">{label}</dt>
              <dd className="text-xs leading-tight font-semibold">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
          <Link
            to="/fleet/$slug"
            params={{ slug: v.slug }}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40"
          >
            {t(ui.common.viewDetails)}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
          <a
            href={vehicleEnquiryUrl(v, t, lang)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t(ui.common.enquireWhatsapp)} — ${vehicleName(v)}`}
            className="inline-flex size-11 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground transition hover:brightness-110 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-whatsapp/40"
          >
            <WhatsAppIcon className="size-5" />
          </a>
        </div>
      </div>
    </article>
  );
}
