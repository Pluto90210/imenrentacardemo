import { MapPin, Navigation } from "lucide-react";
import { useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { destinations } from "@/content/destinations";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function DestinationGrid() {
  const { t } = useLang();
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {destinations.map((d, i) => (
        <li key={d.id} className={cn(i === 0 && "sm:col-span-2 lg:row-span-2")}>
          <Reveal delay={(i % 4) * 70} className="h-full">
            <article className="group relative isolate flex h-full min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-ink text-ink-foreground shadow-card">
              <img
                src={d.image}
                alt={t(d.name)}
                width={d.width}
                height={d.height}
                loading="lazy"
                className="absolute inset-0 -z-20 size-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/55 to-transparent" />
              <div className="p-5 md:p-6">
                <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-ink-foreground/15 px-3 py-1 text-[11px] font-bold backdrop-blur-sm">
                  <MapPin className="size-3" aria-hidden="true" />
                  {d.distanceKm === null
                    ? t(ui.booking.locBizerte)
                    : d.distanceKm === 0
                      ? t(ui.booking.locBizerte)
                      : `${t(ui.common.approx)} ${d.distanceKm} ${t(ui.common.km)}`}
                </p>
                <h3 className={cn("font-display font-bold", i === 0 ? "text-2xl md:text-3xl" : "text-xl")}>{t(d.name)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-foreground/85">{t(d.description)}</p>
                <p className="mt-3 flex items-start gap-2 text-xs text-ink-foreground/80">
                  <Navigation className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    {t(d.tip)} <span className="opacity-80">· {t(d.suited)}</span>
                  </span>
                </p>
                <a
                  href={d.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-[10px] text-ink-foreground/60 underline-offset-2 hover:underline"
                  dir="ltr"
                >
                  © {d.credit} · Wikimedia Commons
                </a>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
