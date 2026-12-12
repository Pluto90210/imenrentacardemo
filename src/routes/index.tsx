import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Car, CheckCircle2, Clock, Cog, MapPin, MessageCircle, Plane, Truck } from "lucide-react";
import cover from "@/assets/cover-bizerte.jpg.asset.json";
import { l, useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { site } from "@/content/site";
import { vehicles } from "@/content/vehicles";
import { services } from "@/content/services";
import { guideTopics } from "@/content/guide";
import { whatsappUrl } from "@/lib/whatsapp";
import { BookingForm } from "@/components/site/BookingForm";
import { VehicleCard } from "@/components/site/VehicleCard";
import { DestinationGrid } from "@/components/site/DestinationGrid";
import { SectionHeading } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { FacebookIcon, WhatsAppIcon } from "@/components/site/icons";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRental",
  name: site.name,
  telephone: "+21621219565",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: "Tunisia",
  sameAs: [site.facebook],
};

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IMEN RENT A CAR — Location de voitures à Bizerte, Tunisie" },
      {
        name: "description",
        content:
          "Location voiture Bizerte : Kia Rio, Hyundai i20, Renault Clio, Kia Picanto, Volkswagen Virtus, Suzuki Swift. Aéroport Tunis-Carthage, livraison en Tunisie, demande par WhatsApp.",
      },
      { property: "og:title", content: "IMEN RENT A CAR — Location de voitures à Bizerte" },
      { property: "og:description", content: "Découvrez la Tunisie, conduisez à votre façon. Location de voitures à Bizerte et à l'aéroport de Tunis-Carthage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

const c = {
  h1a: l("Découvrez la Tunisie.", "Discover Tunisia.", "اكتشف تونس."),
  h1b: l("Conduisez à votre façon.", "Drive your way.", "وقُد على طريقتك."),
  sub: l(
    "Location de voitures au départ de Bizerte, avec prise en charge annoncée à l'aéroport de Tunis-Carthage et livraison à l'endroit demandé en Tunisie.",
    "Car rental from Bizerte, with advertised pickup at Tunis-Carthage Airport and delivery to the place you request in Tunisia.",
    "كراء السيارات انطلاقاً من بنزرت، مع استلام معلن في مطار تونس قرطاج وتوصيل إلى المكان المطلوب داخل تونس.",
  ),
  caption: l("Photo publiée par l'agence · Bizerte", "Photo published by the agency · Bizerte", "صورة نشرتها الوكالة · بنزرت"),
  coverAlt: l(
    "Une voiture de l'agence devant le monument « I love Bizerte » et la marina",
    "An agency car in front of the \"I love Bizerte\" sign and the marina",
    "سيارة من الوكالة أمام مجسّم «أحب بنزرت» والمارينا",
  ),
  highlights: [
    { icon: Cog, title: l("Automatique ou manuelle", "Automatic or manual", "أوتوماتيكي أو يدوي"), text: l("Picanto et Swift annoncées en boîte automatique.", "Picanto and Swift advertised as automatics.", "بيكانتو وسويفت معلنتان بناقل أوتوماتيكي.") },
    { icon: Plane, title: l("Aéroport de Tunis-Carthage", "Tunis-Carthage Airport", "مطار تونس قرطاج"), text: l("Prise en charge organisée selon votre vol.", "Pickup arranged around your flight.", "استلام يُنظَّم حسب رحلتك.") },
    { icon: Truck, title: l("Livraison en Tunisie", "Delivery in Tunisia", "توصيل داخل تونس"), text: l("À l'endroit demandé, après confirmation.", "To the place you request, once confirmed.", "إلى المكان المطلوب بعد التأكيد.") },
    { icon: MessageCircle, title: l("Réponse directe", "Direct answer", "ردّ مباشر"), text: l("Vous échangez avec l'agence sur WhatsApp.", "You talk to the agency on WhatsApp.", "تتواصل مع الوكالة عبر واتساب.") },
  ],
  fleetEyebrow: l("La flotte", "The fleet", "الأسطول"),
  fleetTitle: l("Six modèles annoncés, prêts pour la route", "Six advertised models, ready for the road", "ستة طرازات معلنة، جاهزة للطريق"),
  fleetIntro: l(
    "Citadines, compactes et berline : uniquement les modèles publiés par l'agence. La disponibilité à vos dates est confirmée sur demande.",
    "City cars, compacts and a sedan: only the models published by the agency. Availability on your dates is confirmed on request.",
    "سيارات مدينة ومدمجة وسيدان: فقط الطرازات التي نشرتها الوكالة. يُؤكَّد التوفر في تواريخك عند الطلب.",
  ),
  servicesEyebrow: l("Services", "Services", "الخدمات"),
  servicesTitle: l("De Bizerte aux aéroports, à votre rythme", "From Bizerte to the airports, at your pace", "من بنزرت إلى المطارات، على وتيرتك"),
  servicesIntro: l(
    "Les services ci-dessous sont ceux que l'agence a annoncés publiquement. Chaque demande est confirmée individuellement.",
    "The services below are those the agency has publicly advertised. Each request is confirmed individually.",
    "الخدمات التالية هي التي أعلنت عنها الوكالة علناً. يُؤكَّد كل طلب على حدة.",
  ),
  howEyebrow: l("Comment ça marche", "How it works", "كيف تتم العملية"),
  howTitle: l("Trois étapes, aucune surprise", "Three steps, no surprises", "ثلاث خطوات، بلا مفاجآت"),
  steps: [
    { icon: CalendarCheck, title: l("Envoyez votre demande", "Send your enquiry", "أرسل طلبك"), text: l("Véhicule, dates, lieux et coordonnées : le formulaire prépare votre message WhatsApp.", "Vehicle, dates, places and contact details: the form prepares your WhatsApp message.", "السيارة والتواريخ والأماكن وبيانات الاتصال: يجهّز النموذج رسالتك على واتساب.") },
    { icon: CheckCircle2, title: l("L'agence confirme", "The agency confirms", "الوكالة تؤكد"), text: l("Disponibilité, prix, caution et documents vous sont confirmés par l'agence.", "Availability, price, deposit and documents are confirmed to you by the agency.", "تؤكد لك الوكالة التوفر والسعر والضمان والوثائق.") },
    { icon: Car, title: l("Prenez la route", "Hit the road", "انطلق في الطريق"), text: l("Remise des clés à Bizerte, à l'aéroport ou au lieu convenu.", "Key handover in Bizerte, at the airport or at the agreed place.", "تسلّم المفاتيح في بنزرت أو في المطار أو في المكان المتفق عليه.") },
  ],
  destEyebrow: l("La Tunisie en voiture", "Explore Tunisia by car", "اكتشف تونس بالسيارة"),
  destTitle: l("Bizerte et le nord, à portée de volant", "Bizerte and the north, within easy reach", "بنزرت والشمال، على مرمى مقود"),
  destIntro: l(
    "Distances routières approximatives depuis Bizerte. Vérifiez votre itinéraire avant de partir.",
    "Approximate road distances from Bizerte. Check your route before you leave.",
    "مسافات تقريبية عبر الطريق انطلاقاً من بنزرت. تحقق من مسارك قبل الانطلاق.",
  ),
  guideEyebrow: l("Avant de louer", "Before you rent", "قبل الكراء"),
  guideTitle: l("Toutes les réponses, en toute transparence", "Every answer, in full transparency", "كل الإجابات بكل شفافية"),
  guideIntro: l(
    "Documents, caution, assurance, aéroports, conduite en Tunisie : le guide distingue clairement ce que l'agence a annoncé de ce qui reste à confirmer.",
    "Documents, deposit, insurance, airports, driving in Tunisia: the guide clearly separates what the agency has advertised from what remains to be confirmed.",
    "الوثائق، الضمان، التأمين، المطارات، القيادة في تونس: يميّز الدليل بوضوح بين ما أعلنته الوكالة وما يحتاج إلى تأكيد.",
  ),
  guideCta: l("Lire le guide de location", "Read the rental guide", "اقرأ دليل الكراء"),
  faqCta: l("Consulter la FAQ", "Browse the FAQ", "تصفّح الأسئلة الشائعة"),
  trustEyebrow: l("Une agence réelle", "A real agency", "وكالة حقيقية"),
  trustTitle: l("Vérifiez par vous-même", "See for yourself", "تحقّق بنفسك"),
  trustIntro: l(
    "Nous ne publions aucun avis inventé. Retrouvez l'agence, ses annonces et ses photos sur sa page Facebook, ou venez nous voir à Bizerte.",
    "We publish no invented reviews. Find the agency, its posts and its photos on its Facebook page, or visit us in Bizerte.",
    "لا ننشر أي آراء مختلقة. تجد الوكالة وإعلاناتها وصورها على صفحتها في فيسبوك، أو زُرنا في بنزرت.",
  ),
  ctaTitle: l("Prêt à partir ?", "Ready to go?", "جاهز للانطلاق؟"),
  ctaText: l("Dites-nous vos dates : l'agence vous répond avec la disponibilité et le prix.", "Tell us your dates: the agency replies with availability and price.", "أخبرنا بتواريخك: تجيبك الوكالة بالتوفر والسعر."),
};

const serviceIcons = { bizerte: MapPin, "tunis-airport": Plane, "monastir-airport": Plane, "enfidha-airport": Plane, delivery: Truck, "long-term": Clock } as const;

function Index() {
  const { t } = useLang();
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink pt-28 pb-40 text-ink-foreground md:pt-36 md:pb-48">
        <div aria-hidden="true" className="absolute -start-48 top-24 -z-10 size-[40rem] rounded-full bg-primary/20 blur-3xl" />
        <div aria-hidden="true" className="absolute end-0 top-0 -z-10 h-full w-1/2 bg-linear-to-b from-ink-foreground/[0.04] to-transparent rtl:bg-linear-to-b" />
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.02fr_1fr]">
          <div className="hero-in">
            <p className="inline-flex items-center gap-2 rounded-full border border-ink-border px-4 py-1.5 text-xs font-bold tracking-[0.18em] uppercase">
              <MapPin className="size-3.5 text-primary" aria-hidden="true" />
              {t(ui.common.bizerteTunisia)}
            </p>
            <h1 className="mt-6 font-display text-[2.6rem] leading-[1.04] font-extrabold text-balance sm:text-6xl xl:text-7xl">
              {t(c.h1a)}
              <span className="block text-primary">{t(c.h1b)}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">{t(c.sub)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/fleet"
                className="inline-flex h-13 items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/40"
              >
                {t(ui.common.exploreFleet)}
                <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-ink-border px-7 py-3.5 text-sm font-bold transition hover:bg-whatsapp hover:text-whatsapp-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-whatsapp/40"
              >
                <WhatsAppIcon className="size-4" />
                {t(ui.common.bookWhatsapp)}
              </a>
            </div>
            <a href={site.phoneHref} className="mt-8 inline-flex items-baseline gap-3 text-ink-muted transition hover:text-ink-foreground">
              <span className="text-xs font-semibold tracking-wide uppercase">{t(ui.common.call)}</span>
              <span dir="ltr" className="font-display text-2xl font-bold text-ink-foreground">
                {site.phoneDisplay}
              </span>
            </a>
          </div>

          <figure className="hero-in relative [animation-delay:150ms]">
            <div aria-hidden="true" className="absolute -end-4 -bottom-4 h-full w-full rounded-[2rem] border-2 border-primary" />
            <img
              src={cover.url}
              alt={t(c.coverAlt)}
              width={1170}
              height={540}
              fetchPriority="high"
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover object-[50%_60%] shadow-lift sm:aspect-[16/10]"
            />
            <figcaption className="absolute start-4 bottom-4 rounded-full bg-ink/80 px-3.5 py-1.5 text-[11px] font-semibold backdrop-blur-sm">
              {t(c.caption)}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Booking panel overlapping the hero */}
      <section className="relative z-10 -mt-28 md:-mt-32" aria-label={t(ui.booking.title)}>
        <div className="container-site">
          <BookingForm />
        </div>
      </section>

      {/* Highlights */}
      <section className="py-14 md:py-20">
        <ul className="container-site grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {c.highlights.map((h, i) => (
            <li key={h.title.en}>
              <Reveal delay={i * 80} className="flex gap-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <h.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold">{t(h.title)}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(h.text)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Fleet */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={t(c.fleetEyebrow)} title={t(c.fleetTitle)} intro={t(c.fleetIntro)} />
            <Link to="/fleet" className="inline-flex items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline">
              {t(ui.common.seeAll)}
              <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {vehicles.map((v, i) => (
              <li key={v.slug}>
                <Reveal delay={(i % 3) * 90} className="h-full">
                  <VehicleCard vehicle={v} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="bg-ink py-20 text-ink-foreground md:py-28">
        <div className="container-site">
          <SectionHeading light eyebrow={t(c.servicesEyebrow)} title={t(c.servicesTitle)} intro={t(c.servicesIntro)} />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-ink-border bg-ink-border sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = serviceIcons[s.id];
              return (
                <li key={s.id} className="bg-ink">
                  <Link
                    to="/services"
                    hash={s.id}
                    className="group flex h-full flex-col p-7 transition hover:bg-ink-foreground/[0.05] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                  >
                    <Icon className="size-6 text-primary" aria-hidden="true" />
                    <h3 className="mt-5 font-display text-xl font-bold">{t(s.title)}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{t(s.summary)}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-ink-foreground">
                      {t(ui.common.learnMore)}
                      <ArrowRight className="size-4 transition group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow={t(c.howEyebrow)} title={t(c.howTitle)} />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <li key={s.title.en}>
                <Reveal delay={i * 100} className="relative h-full rounded-3xl border border-border bg-card p-7 shadow-card">
                  <span className="font-display text-6xl leading-none font-extrabold text-primary/15" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <s.icon className="absolute end-7 top-7 size-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-bold">{t(s.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(s.text)}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Destinations */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow={t(c.destEyebrow)} title={t(c.destTitle)} intro={t(c.destIntro)} />
          <div className="mt-12">
            <DestinationGrid />
          </div>
        </div>
      </section>

      {/* Guide teaser */}
      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading eyebrow={t(c.guideEyebrow)} title={t(c.guideTitle)} intro={t(c.guideIntro)} />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/guide" className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-ink-foreground transition hover:bg-ink/85">
                {t(c.guideCta)}
                <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
              <Link to="/faq" className="inline-flex h-12 items-center rounded-full border border-input px-6 text-sm font-bold transition hover:bg-secondary">
                {t(c.faqCta)}
              </Link>
            </div>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {guideTopics.map((g, i) => (
              <li key={g.id}>
                <Link
                  to="/guide"
                  hash={g.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-sm font-semibold transition hover:border-primary hover:text-primary"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-display text-xs font-bold text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    {t(g.title)}
                  </span>
                  <ArrowRight className="size-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Trust */}
      <section className="pb-20 md:pb-28">
        <div className="container-site">
          <div className="grid gap-10 rounded-[2rem] border border-border bg-card p-8 shadow-card md:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <SectionHeading eyebrow={t(c.trustEyebrow)} title={t(c.trustTitle)} intro={t(c.trustIntro)} />
            <ul className="grid gap-3">
              <li>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-surface p-4 transition hover:bg-secondary">
                  <FacebookIcon className="size-6 shrink-0 text-primary" />
                  <span className="text-sm font-semibold">{t(ui.footer.facebook)} — IMEN RENT A CAR</span>
                </a>
              </li>
              <li>
                <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-surface p-4 transition hover:bg-secondary">
                  <MapPin className="size-6 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm font-semibold">{t(ui.common.address)}</span>
                </a>
              </li>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-surface p-4 transition hover:bg-secondary">
                  <WhatsAppIcon className="size-6 shrink-0 text-whatsapp" />
                  <span className="text-sm font-semibold">
                    {t(ui.common.whatsapp)} · <span dir="ltr">{site.phoneDisplay}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-extrabold md:text-4xl">{t(c.ctaTitle)}</h2>
            <p className="mt-2 max-w-xl text-primary-foreground/90">{t(c.ctaText)}</p>
          </div>
          <Link
            to="/contact"
            hash="booking"
            className="inline-flex h-13 shrink-0 items-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-bold text-ink-foreground transition hover:bg-ink/85"
          >
            {t(ui.nav.book)}
            <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
