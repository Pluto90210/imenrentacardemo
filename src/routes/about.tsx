import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cog, MessageCircle, Plane, Truck } from "lucide-react";
import cover from "@/assets/cover-bizerte.jpg.asset.json";
import virtusReal from "@/assets/virtus-real.jpg.asset.json";
import swiftReal from "@/assets/swift-real.jpg.asset.json";
import { l, useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { site } from "@/content/site";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { FacebookIcon } from "@/components/site/icons";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À propos — IMEN RENT A CAR, agence de location à Bizerte" },
      {
        name: "description",
        content:
          "IMEN RENT A CAR est une agence de location de voitures basée au 120 Rue Othmane Allouche à Bizerte : véhicules automatiques et manuels, aéroports et livraison en Tunisie.",
      },
      { property: "og:title", content: "À propos — IMEN RENT A CAR" },
      { property: "og:description", content: "Une agence de location de voitures à Bizerte, joignable directement par téléphone et WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const c = {
  eyebrow: l("À propos", "About us", "من نحن"),
  title: l("Une agence de Bizerte, à taille humaine", "A Bizerte agency on a human scale", "وكالة من بنزرت، بطابع إنساني"),
  intro: l(
    "IMEN RENT A CAR loue des voitures au départ de Bizerte, pour les habitants comme pour les visiteurs qui découvrent le nord de la Tunisie.",
    "IMEN RENT A CAR rents cars from Bizerte, for locals and for visitors discovering northern Tunisia.",
    "تكري IMEN RENT A CAR السيارات انطلاقاً من بنزرت، للسكان وللزوار الذين يكتشفون شمال تونس.",
  ),
  storyEyebrow: l("Notre approche", "Our approach", "مقاربتنا"),
  storyTitle: l("Le contact d'abord", "Contact first", "التواصل أولاً"),
  p1: l(
    "Ici, pas de centrale de réservation anonyme : vous écrivez ou appelez, et c'est l'agence qui vous répond, confirme la disponibilité, le prix et les modalités de remise du véhicule.",
    "No anonymous booking platform here: you write or call, and the agency itself answers, confirming availability, price and how the vehicle is handed over.",
    "لا توجد هنا منصة حجز مجهولة: تكتب أو تتصل، والوكالة نفسها تجيبك وتؤكد التوفر والسعر وطريقة تسليم السيارة.",
  ),
  p2: l(
    "L'agence est installée au 120 Rue Othmane Allouche, à Bizerte. Elle annonce également la location à l'aéroport de Tunis-Carthage et la livraison du véhicule à l'endroit demandé en Tunisie.",
    "The agency is located at 120 Rue Othmane Allouche in Bizerte. It also advertises rental at Tunis-Carthage Airport and delivery of the vehicle to the place you request in Tunisia.",
    "تقع الوكالة في 120 نهج عثمان علوش ببنزرت. وتعلن كذلك عن الكراء في مطار تونس قرطاج وعن توصيل السيارة إلى المكان المطلوب داخل تونس.",
  ),
  p3: l(
    "Ce site ne publie ni chiffres flatteurs ni avis inventés. Les horaires d'ouverture et la disponibilité de l'assistance sont à confirmer directement auprès de l'agence.",
    "This website publishes no flattering figures and no invented reviews. Opening hours and the availability of assistance should be confirmed directly with the agency.",
    "هذا الموقع لا ينشر أرقاماً مبالغاً فيها ولا آراء مختلقة. أوقات العمل وتوفر المساعدة تُؤكَّد مباشرة مع الوكالة.",
  ),
  offerEyebrow: l("Ce que l'agence annonce", "What the agency advertises", "ما تعلنه الوكالة"),
  offerTitle: l("Des services simples et utiles", "Simple, useful services", "خدمات بسيطة ومفيدة"),
  offers: [
    { icon: Cog, title: l("Automatique et manuelle", "Automatic and manual", "أوتوماتيكي ويدوي"), text: l("Kia Picanto en automatique ou manuelle, Suzuki Swift en automatique.", "Kia Picanto as automatic or manual, Suzuki Swift as automatic.", "كيا بيكانتو أوتوماتيكية أو يدوية، وسوزوكي سويفت أوتوماتيكية.") },
    { icon: Plane, title: l("Aéroports", "Airports", "المطارات"), text: l("Location à Tunis-Carthage ; transferts annoncés pour Tunis-Carthage, Monastir et Enfidha.", "Rental at Tunis-Carthage; transfers advertised for Tunis-Carthage, Monastir and Enfidha.", "كراء في تونس قرطاج؛ خدمات نقل معلنة لتونس قرطاج والمنستير والنفيضة.") },
    { icon: Truck, title: l("Livraison", "Delivery", "التوصيل"), text: l("Véhicule livré à l'endroit demandé, après confirmation.", "Vehicle delivered to the place you request, once confirmed.", "تُسلَّم السيارة في المكان المطلوب بعد التأكيد.") },
    { icon: MessageCircle, title: l("Courte et longue durée", "Short and long term", "مدة قصيرة وطويلة"), text: l("Tarifs avantageux annoncés, communiqués sur demande.", "Attractive rates advertised, given on request.", "أسعار مناسبة معلنة، تُبلَّغ عند الطلب.") },
  ],
  photosEyebrow: l("En images", "In pictures", "بالصور"),
  photosTitle: l("Des photos publiées par l'agence", "Photos published by the agency", "صور نشرتها الوكالة"),
  alt1: l("Voiture de l'agence devant le monument « I love Bizerte »", "Agency car in front of the \"I love Bizerte\" sign", "سيارة من الوكالة أمام مجسّم «أحب بنزرت»"),
  alt2: l("Volkswagen Virtus de l'agence sur un parking", "The agency's Volkswagen Virtus in a car park", "فولكسفاغن فيرتوس التابعة للوكالة في موقف سيارات"),
  alt3: l("Suzuki Swift de l'agence dans une rue", "The agency's Suzuki Swift in a street", "سوزوكي سويفت التابعة للوكالة في شارع"),
  cta: l("Découvrir la flotte", "Explore the fleet", "اكتشف الأسطول"),
  fb: l("Voir la page Facebook", "See the Facebook page", "زُر صفحة فيسبوك"),
};

function AboutPage() {
  const { t } = useLang();
  return (
    <>
      <PageHero eyebrow={t(c.eyebrow)} title={t(c.title)} intro={t(c.intro)} />

      <section className="py-16 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <img
              src={cover.url}
              alt={t(c.alt1)}
              width={1170}
              height={540}
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover object-[50%_60%] shadow-lift"
            />
          </Reveal>
          <div>
            <SectionHeading eyebrow={t(c.storyEyebrow)} title={t(c.storyTitle)} />
            <div className="mt-6 grid gap-4 leading-relaxed text-muted-foreground">
              <p>{t(c.p1)}</p>
              <p>{t(c.p2)}</p>
              <p>{t(c.p3)}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/fleet" className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:bg-primary/90">
                {t(c.cta)}
                <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-full border border-input px-6 text-sm font-bold transition hover:bg-secondary"
              >
                <FacebookIcon className="size-4" />
                {t(c.fb)}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-ink-foreground md:py-24">
        <div className="container-site">
          <SectionHeading light eyebrow={t(c.offerEyebrow)} title={t(c.offerTitle)} />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.offers.map((o, i) => (
              <li key={o.title.en}>
                <Reveal delay={i * 80} className="h-full rounded-3xl border border-ink-border p-6">
                  <o.icon className="size-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-lg font-bold">{t(o.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t(o.text)}</p>
                  <p className="mt-4 text-[11px] font-bold tracking-wide text-primary uppercase">{t(ui.status.advertised)}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site">
          <SectionHeading eyebrow={t(c.photosEyebrow)} title={t(c.photosTitle)} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              { src: swiftReal.url, alt: c.alt3, w: 590, h: 444 },
              { src: virtusReal.url, alt: c.alt2, w: 443, h: 590 },
            ].map((p) => (
              <li key={p.src}>
                <figure className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
                  <img src={p.src} alt={t(p.alt)} width={p.w} height={p.h} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="px-5 py-3 text-xs font-semibold text-muted-foreground">{t(ui.imageKind.real)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
