import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { l, useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/site/PageHero";
import { BookingForm } from "@/components/site/BookingForm";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { FacebookIcon, WhatsAppIcon } from "@/components/site/icons";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact et réservation — IMEN RENT A CAR, Bizerte" },
      {
        name: "description",
        content:
          "Contactez IMEN RENT A CAR : 120 Rue Othmane Allouche, 7000 Bizerte. Téléphone et WhatsApp +216 21 219 565. Envoyez votre demande de réservation en ligne.",
      },
      { property: "og:title", content: "Contact et réservation — IMEN RENT A CAR" },
      { property: "og:description", content: "Téléphone, WhatsApp, adresse à Bizerte et formulaire de demande de réservation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const c = {
  eyebrow: l("Contact", "Contact", "اتصل بنا"),
  title: l("Parlons de votre location", "Let's talk about your rental", "لنتحدث عن كرائك"),
  intro: l(
    "Le plus rapide : WhatsApp ou téléphone. Vous pouvez aussi préparer votre demande complète ci-dessous.",
    "Fastest: WhatsApp or phone. You can also prepare your complete enquiry below.",
    "الأسرع: واتساب أو الهاتف. يمكنك أيضاً تجهيز طلبك الكامل أدناه.",
  ),
  phone: l("Téléphone", "Phone", "الهاتف"),
  email: l("E-mail", "Email", "البريد الإلكتروني"),
  addressLabel: l("Adresse", "Address", "العنوان"),
  hours: l(
    "Horaires d'ouverture à confirmer : appelez avant de vous déplacer.",
    "Opening hours to be confirmed: call before you come.",
    "أوقات العمل تحتاج إلى تأكيد: اتصل قبل المجيء.",
  ),
  map: l("Carte : emplacement de l'agence à Bizerte", "Map: the agency's location in Bizerte", "خريطة: موقع الوكالة في بنزرت"),
};

function ContactPage() {
  const { t } = useLang();
  const cards = [
    { icon: WhatsAppIcon, label: t(ui.common.whatsapp), value: site.phoneDisplay, href: whatsappUrl(), ltr: true, external: true },
    { icon: Phone, label: t(c.phone), value: site.phoneDisplay, href: site.phoneHref, ltr: true, external: false },
    { icon: Mail, label: t(c.email), value: site.email, href: `mailto:${site.email}`, ltr: true, external: false },
    { icon: FacebookIcon, label: "Facebook", value: "IMEN RENT A CAR", href: site.facebook, ltr: true, external: true },
  ];
  return (
    <>
      <PageHero eyebrow={t(c.eyebrow)} title={t(c.title)} intro={t(c.intro)} />

      <section className="py-12 md:py-16">
        <div className="container-site">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((x) => (
              <li key={x.label}>
                <a
                  href={x.href}
                  {...(x.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition hover:border-primary"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <x.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-muted-foreground">{x.label}</span>
                    <span dir="ltr" className="block truncate font-bold">
                      {x.value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div id="booking" className="mt-12 scroll-mt-28">
            <BookingForm />
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <EnquiryForm kind="contact" />
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <iframe
                title={t(c.map)}
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
              <div className="p-5">
                <p className="text-xs font-semibold text-muted-foreground">{t(c.addressLabel)}</p>
                <p className="mt-1 flex items-start gap-2 font-bold">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {t(ui.common.address)}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{t(c.hours)}</p>
                <a
                  href={site.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-bold text-primary underline-offset-4 hover:underline"
                >
                  {t(ui.common.openMap)}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
