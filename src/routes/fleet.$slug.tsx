import { useEffect, useState, type ReactNode } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, CircleHelp, Phone } from "lucide-react";
import { l, useLang, type L } from "@/i18n";
import { ui } from "@/i18n/ui";
import { site } from "@/content/site";
import { findVehicle, vehicleName, vehicles, type Level } from "@/content/vehicles";
import { BookingForm } from "@/components/site/BookingForm";
import { useBooking } from "@/components/site/BookingContext";
import { VehicleCard, vehicleEnquiryUrl } from "@/components/site/VehicleCard";
import { WhatsAppIcon } from "@/components/site/icons";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/fleet/$slug")({
  loader: ({ params }) => {
    const vehicle = findVehicle(params.slug);
    if (!vehicle) throw notFound();
    return { slug: vehicle.slug };
  },
  head: ({ params }) => {
    const v = findVehicle(params.slug);
    if (!v) return { meta: [{ title: "Véhicule introuvable — IMEN RENT A CAR" }, { name: "robots", content: "noindex" }] };
    const name = vehicleName(v);
    const description = `Louez une ${name} à Bizerte avec IMEN RENT A CAR. ${v.description.fr}`;
    return {
      meta: [
        { title: `${name} — Location à Bizerte | IMEN RENT A CAR` },
        { name: "description", content: description.slice(0, 158) },
        { property: "og:title", content: `${name} — IMEN RENT A CAR` },
        { property: "og:description", content: v.tagline.fr },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: VehicleNotFound,
  component: VehiclePage,
});

const c = {
  back: l("Toute la flotte", "All vehicles", "كل الأسطول"),
  notFound: l("Ce véhicule n'existe pas dans notre flotte.", "This vehicle is not in our fleet.", "هذه السيارة غير موجودة في أسطولنا."),
  basic: l("Informations générales", "Basic information", "معلومات عامة"),
  practical: l("Côté pratique", "Practical information", "معلومات عملية"),
  rental: l("Conditions de location", "Rental information", "شروط الكراء"),
  brand: l("Marque", "Manufacturer", "العلامة"),
  model: l("Modèle", "Model", "الطراز"),
  category: l("Catégorie", "Category", "الفئة"),
  generation: l("Génération illustrée", "Generation shown", "الجيل الظاهر في الصورة"),
  year: l("Année-modèle", "Model year", "سنة الصنع"),
  transmission: l("Transmission", "Transmission", "ناقل الحركة"),
  fuel: l("Carburant", "Fuel", "الوقود"),
  engine: l("Motorisation", "Engine", "المحرك"),
  seats: l("Places", "Seats", "المقاعد"),
  doors: l("Portes", "Doors", "الأبواب"),
  luggage: l("Volume du coffre", "Boot volume", "حجم صندوق الأمتعة"),
  luggageNote: l("donnée constructeur", "manufacturer figure", "معطى المصنّع"),
  ac: l("Climatisation", "Air conditioning", "التكييف"),
  acAdvertised: l("Oui — annoncée par l'agence", "Yes — advertised by the agency", "نعم — معلن من الوكالة"),
  daily: l("Prix par jour", "Daily price", "السعر اليومي"),
  weekly: l("Prix par semaine", "Weekly price", "السعر الأسبوعي"),
  monthly: l("Prix par mois", "Monthly price", "السعر الشهري"),
  deposit: l("Caution", "Security deposit", "الضمان"),
  minDays: l("Durée minimale", "Minimum duration", "المدة الدنيا"),
  availability: l("Disponibilité", "Availability", "التوفر"),
  availabilityValue: l("Confirmée par l'agence pour vos dates", "Confirmed by the agency for your dates", "تؤكدها الوكالة لتواريخك"),
  pickup: l("Prise en charge", "Pickup", "الاستلام"),
  pickupValue: l("Bizerte · Aéroport de Tunis-Carthage", "Bizerte · Tunis-Carthage Airport", "بنزرت · مطار تونس قرطاج"),
  delivery: l("Livraison", "Delivery", "التوصيل"),
  deliveryValue: l("Annoncée en Tunisie, sur confirmation", "Advertised in Tunisia, on confirmation", "معلن داخل تونس، بعد التأكيد"),
  days: l("jour(s)", "day(s)", "يوم"),
  suit: l("Pour quel usage ?", "What is it good for?", "لأي استعمال؟"),
  suitNote: l("Appréciation indicative de notre équipe.", "Indicative assessment by our team.", "تقييم إرشادي من فريقنا."),
  city: l("Conduite en ville", "City driving", "القيادة داخل المدينة"),
  long: l("Longs trajets", "Long distances", "المسافات الطويلة"),
  family: l("Voyage en famille", "Family travel", "السفر العائلي"),
  levels: [l("Possible", "Possible", "ممكنة"), l("Adaptée", "Well suited", "مناسبة"), l("Idéale", "Ideal", "مثالية")] as [L, L, L],
  specNote: l(
    "La génération et le volume du coffre correspondent au modèle visible sur l'image publiée par l'agence. L'année, la finition et la motorisation du véhicule remis sont confirmées par l'agence.",
    "Generation and boot volume correspond to the model visible in the image published by the agency. The year, trim and engine of the vehicle handed over are confirmed by the agency.",
    "الجيل وحجم الصندوق يطابقان الطراز الظاهر في الصورة التي نشرتها الوكالة. سنة الصنع والتجهيز والمحرك للسيارة المسلَّمة تؤكدها الوكالة.",
  ),
  book: l("Demander cette voiture", "Request this car", "اطلب هذه السيارة"),
  others: l("Autres véhicules", "Other vehicles", "سيارات أخرى"),
  gallery: l("Galerie", "Gallery", "معرض الصور"),
};

function VehicleNotFound() {
  const { t } = useLang();
  return (
    <section className="bg-ink pt-40 pb-24 text-center text-ink-foreground">
      <div className="container-site">
        <h1 className="font-display text-3xl font-bold">{t(c.notFound)}</h1>
        <Link to="/fleet" className="mt-8 inline-flex h-12 items-center rounded-full bg-primary px-6 font-bold text-primary-foreground">
          {t(c.back)}
        </Link>
      </div>
    </section>
  );
}

function Unconfirmed() {
  const { t } = useLang();
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-input px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
      <CircleHelp className="size-3" aria-hidden="true" />
      {t(ui.common.toConfirm)}
    </span>
  );
}

function SpecTable({ title, rows }: { title: string; rows: [label: string, value: ReactNode | null][] }) {
  return (
    <section className="rounded-3xl border border-border bg-card p-6 shadow-card">
      <h2 className="font-display text-lg font-bold">{title}</h2>
      <dl className="mt-4 divide-y divide-border text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-end font-semibold">{value ?? <Unconfirmed />}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function VehiclePage() {
  const { slug } = Route.useParams();
  const { t, lang } = useLang();
  const { set } = useBooking();
  const [active, setActive] = useState(0);
  const v = findVehicle(slug);
  const name = v ? vehicleName(v) : "";

  useEffect(() => {
    if (name) set("vehicle", name);
    setActive(0);
  }, [name, set]);

  if (!v) return <VehicleNotFound />;
  const image = v.images[active] ?? v.images[0];
  const money = (n: number | null) => (n ? `${n} DT` : null);
  const level = (n: Level) => c.levels[n - 1] ?? c.levels[0];
  const enquiry = vehicleEnquiryUrl(v, t, lang);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pt-28 pb-14 text-ink-foreground md:pt-36">
        <div aria-hidden="true" className="absolute -end-40 -top-40 -z-10 size-[36rem] rounded-full bg-primary/25 blur-3xl" />
        <div className="container-site hero-in">
          <Link to="/fleet" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted transition hover:text-ink-foreground">
            <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            {t(c.back)}
          </Link>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-primary uppercase">
                {v.brand} · {t(ui.catOne[v.category])}
              </p>
              <h1 className="mt-2 font-display text-5xl font-extrabold md:text-7xl">{name}</h1>
              <p className="mt-3 text-lg text-ink-muted">{t(v.tagline)}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={enquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-whatsapp px-6 text-sm font-bold text-whatsapp-foreground transition hover:brightness-110"
              >
                <WhatsAppIcon className="size-4" />
                {t(ui.common.enquireWhatsapp)}
              </a>
              <a href={site.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-border px-6 text-sm font-bold">
                <Phone className="size-4" aria-hidden="true" />
                {t(ui.common.call)}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-site grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <section aria-label={t(c.gallery)}>
              {image ? (
                <figure className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
                  <img
                    src={image.src}
                    alt={t(image.alt)}
                    width={image.width}
                    height={image.height}
                    fetchPriority="high"
                    className={cn("aspect-[4/3] w-full", image.kind === "real" ? "object-cover" : "object-contain p-6 md:p-10")}
                  />
                  <figcaption className="border-t border-border px-5 py-3 text-xs font-semibold text-muted-foreground">
                    {t(ui.imageKind[image.kind])}
                  </figcaption>
                </figure>
              ) : null}
              {v.images.length > 1 ? (
                <ul className="mt-3 flex gap-3">
                  {v.images.map((img, i) => (
                    <li key={img.src}>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        aria-pressed={i === active}
                        aria-label={t(img.alt)}
                        className={cn(
                          "block size-20 cursor-pointer overflow-hidden rounded-2xl border-2 bg-card transition focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40",
                          i === active ? "border-primary" : "border-border opacity-70 hover:opacity-100",
                        )}
                      >
                        <img src={img.src} alt="" width={img.width} height={img.height} loading="lazy" className="size-full object-cover" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>

            <p className="mt-8 text-lg leading-relaxed">{t(v.description)}</p>

            <section className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-lg font-bold">{t(c.suit)}</h2>
              <ul className="mt-5 grid gap-5 sm:grid-cols-3">
                {(
                  [
                    [c.city, v.suitability.city],
                    [c.long, v.suitability.longDistance],
                    [c.family, v.suitability.family],
                  ] as [L, Level][]
                ).map(([label, n]) => (
                  <li key={label.en}>
                    <p className="text-sm text-muted-foreground">{t(label)}</p>
                    <p className="mt-1 font-semibold">{t(level(n))}</p>
                    <div className="mt-2 flex gap-1" aria-hidden="true">
                      {[1, 2, 3].map((i) => (
                        <span key={i} className={cn("h-1.5 flex-1 rounded-full", i <= n ? "bg-primary" : "bg-secondary")} />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">{t(c.suitNote)}</p>
            </section>
          </div>

          <div className="flex flex-col gap-6">
            <SpecTable
              title={t(c.rental)}
              rows={[
                [t(c.daily), money(v.pricing.daily)],
                [t(c.weekly), money(v.pricing.weekly)],
                [t(c.monthly), money(v.pricing.monthly)],
                [t(c.deposit), money(v.pricing.deposit)],
                [t(c.minDays), v.pricing.minimumDays ? `${v.pricing.minimumDays} ${t(c.days)}` : null],
                [t(c.availability), t(c.availabilityValue)],
                [t(c.pickup), t(c.pickupValue)],
                [t(c.delivery), t(c.deliveryValue)],
              ]}
            />
            <SpecTable
              title={t(c.basic)}
              rows={[
                [t(c.brand), v.brand],
                [t(c.model), v.model],
                [t(c.category), t(ui.catOne[v.category])],
                [t(c.generation), v.generation ? t(v.generation) : null],
                [t(c.year), v.modelYear],
                [t(c.transmission), v.transmissions.length ? v.transmissions.map((x) => t(ui.cat[x])).join(" / ") : null],
                [t(c.fuel), v.fuel ? t(v.fuel) : null],
                [t(c.engine), v.engine ? t(v.engine) : null],
              ]}
            />
            <SpecTable
              title={t(c.practical)}
              rows={[
                [t(c.seats), v.seats ? String(v.seats) : null],
                [t(c.doors), v.doors ? String(v.doors) : null],
                [t(c.luggage), v.luggageLitres ? `${v.luggageLitres} L (${t(c.luggageNote)})` : null],
                [t(c.ac), v.airConditioning ? t(c.acAdvertised) : null],
              ]}
            />
            <p className="text-xs leading-relaxed text-muted-foreground">{t(c.specNote)}</p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <div className="container-site">
          <h2 className="mb-8 font-display text-3xl font-extrabold">{t(c.book)}</h2>
          <BookingForm />
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-site">
          <h2 className="font-display text-3xl font-extrabold">{t(c.others)}</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {vehicles
              .filter((o) => o.slug !== v.slug)
              .slice(0, 3)
              .map((o) => (
                <li key={o.slug}>
                  <VehicleCard vehicle={o} />
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}
