import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Info, MapPin, Plane, Truck } from "lucide-react";
import { l, useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { services } from "@/content/services";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Aéroports, livraison et longue durée | IMEN RENT A CAR" },
      {
        name: "description",
        content:
          "Location voiture Bizerte, aéroport Tunis-Carthage, transferts Monastir et Enfidha, livraison en Tunisie et location longue durée avec IMEN RENT A CAR.",
      },
      { property: "og:title", content: "Services de location — IMEN RENT A CAR" },
      { property: "og:description", content: "Bizerte, aéroports, livraison partout en Tunisie et location longue durée." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const c = {
  eyebrow: l("Services de location", "Rental services", "خدمات الكراء"),
  title: l("Là où vous en avez besoin", "Wherever you need it", "حيثما تحتاج إليها"),
  intro: l(
    "Les services présentés ici sont ceux que l'agence a annoncés publiquement. Aucun tarif ni garantie n'est inventé : chaque demande reçoit une réponse personnalisée.",
    "The services shown here are those the agency has publicly advertised. No price or guarantee is made up: each request gets a personal reply.",
    "الخدمات المعروضة هنا هي التي أعلنت عنها الوكالة علناً. لا سعر ولا ضمان مختلق: كل طلب يتلقى رداً خاصاً.",
  ),
  formsEyebrow: l("Demandes rapides", "Quick enquiries", "طلبات سريعة"),
  formsTitle: l("Dites-nous ce qu'il vous faut", "Tell us what you need", "أخبرنا بما تحتاجه"),
  formsIntro: l(
    "Chaque formulaire ouvre WhatsApp avec un message prêt à envoyer à l'agence.",
    "Each form opens WhatsApp with a message ready to send to the agency.",
    "كل نموذج يفتح واتساب برسالة جاهزة للإرسال إلى الوكالة.",
  ),
  bookingCta: l("Faire une demande de réservation", "Make a booking enquiry", "قدّم طلب حجز"),
  goForm: l("Faire une demande", "Make an enquiry", "قدّم طلباً"),
};

const icons = { bizerte: MapPin, "tunis-airport": Plane, "monastir-airport": Plane, "enfidha-airport": Plane, delivery: Truck, "long-term": Clock } as const;
const formAnchor = { booking: null, airport: "airport-form", delivery: "delivery-form", longterm: "longterm-form" } as const;

function ServicesPage() {
  const { t } = useLang();
  return (
    <>
      <PageHero eyebrow={t(c.eyebrow)} title={t(c.title)} intro={t(c.intro)} />

      <section className="py-16 md:py-24">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.id];
            const anchor = formAnchor[s.enquiry];
            return (
              <Reveal key={s.id} delay={(i % 2) * 90}>
                <article id={s.id} className="flex h-full scroll-mt-28 flex-col rounded-3xl border border-border bg-card p-7 shadow-card md:p-9">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-primary-soft px-3 py-1 text-[11px] font-bold tracking-wide text-accent-foreground uppercase">
                      {t(ui.status.advertised)}
                    </span>
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-bold">{t(s.title)}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{t(s.body)}</p>
                  <p className="mt-5 flex items-start gap-2.5 rounded-2xl bg-surface p-4 text-sm">
                    <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {t(s.note)}
                  </p>
                  {anchor ? (
                    <a href={`#${anchor}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline">
                      {t(c.goForm)}
                      <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link to="/contact" hash="booking" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline">
                      {t(c.bookingCta)}
                      <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="container-site">
          <SectionHeading eyebrow={t(c.formsEyebrow)} title={t(c.formsTitle)} intro={t(c.formsIntro)} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div id="airport-form" className="scroll-mt-28 lg:col-span-2">
              <EnquiryForm kind="airport" />
            </div>
            <div id="delivery-form" className="scroll-mt-28">
              <EnquiryForm kind="delivery" className="h-full" />
            </div>
            <div id="longterm-form" className="scroll-mt-28">
              <EnquiryForm kind="longterm" className="h-full" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
