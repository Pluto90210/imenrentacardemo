import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, CircleHelp, ExternalLink, Lightbulb } from "lucide-react";
import { l, useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { guideTopics, type Status } from "@/content/guide";
import { whatsappUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppIcon } from "@/components/site/icons";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: "Guide de location — Documents, caution, assurance | IMEN RENT A CAR" },
      {
        name: "description",
        content:
          "Tout savoir avant de louer une voiture à Bizerte : réservation, documents, caution, assurance, kilométrage, aéroports, accident, conduite en Tunisie et restitution.",
      },
      { property: "og:title", content: "Guide de location — IMEN RENT A CAR" },
      { property: "og:description", content: "Le guide complet pour louer une voiture en Tunisie en toute transparence." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GuidePage,
});

const c = {
  eyebrow: l("Guide de location", "Rental guide", "دليل الكراء"),
  title: l("Tout savoir avant de prendre le volant", "Everything to know before you drive off", "كل ما تحتاج معرفته قبل الانطلاق"),
  intro: l(
    "Un guide honnête : chaque information indique si elle relève des bonnes pratiques, d'une annonce de l'agence ou d'une condition à vous faire confirmer.",
    "An honest guide: every item shows whether it is good practice, something the agency has advertised, or a condition you should have confirmed.",
    "دليل صريح: كل معلومة تبيّن إن كانت ممارسة جيدة، أو إعلاناً من الوكالة، أو شرطاً عليك طلب تأكيده.",
  ),
  legend: l("Comment lire ce guide", "How to read this guide", "كيف تقرأ هذا الدليل"),
  legendGeneral: l("Valable pour toute location en Tunisie.", "True of any rental in Tunisia.", "تنطبق على أي كراء في تونس."),
  legendAdvertised: l("Publié par IMEN RENT A CAR dans ses annonces.", "Published by IMEN RENT A CAR in its posts.", "نشرته IMEN RENT A CAR في إعلاناتها."),
  legendConfirm: l("Non publié : demandez-le à l'agence.", "Not published: ask the agency.", "غير منشور: اسأل الوكالة."),
  toc: l("Sommaire", "Contents", "المحتويات"),
  askTitle: l("Une condition à faire confirmer ?", "Need a condition confirmed?", "تحتاج إلى تأكيد شرط؟"),
  askText: l("Posez votre question directement à l'agence.", "Ask the agency directly.", "اطرح سؤالك مباشرة على الوكالة."),
  faq: l("Voir aussi la FAQ", "See also the FAQ", "اطّلع أيضاً على الأسئلة الشائعة"),
};

const statusStyle: Record<Status, { icon: typeof Lightbulb; cls: string }> = {
  general: { icon: Lightbulb, cls: "bg-secondary text-secondary-foreground" },
  advertised: { icon: BadgeCheck, cls: "bg-primary-soft text-accent-foreground" },
  confirm: { icon: CircleHelp, cls: "border border-dashed border-input text-muted-foreground" },
};

function StatusBadge({ status }: { status: Status }) {
  const { t } = useLang();
  const { icon: Icon, cls } = statusStyle[status];
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold whitespace-nowrap", cls)}>
      <Icon className="size-3" aria-hidden="true" />
      {t(ui.status[status])}
    </span>
  );
}

function GuidePage() {
  const { t } = useLang();
  return (
    <>
      <PageHero eyebrow={t(c.eyebrow)} title={t(c.title)} intro={t(c.intro)} />
      <section className="py-12 md:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label={t(c.toc)} className="rounded-3xl border border-border bg-card p-5 shadow-card">
              <h2 className="text-xs font-bold tracking-[0.2em] text-primary uppercase">{t(c.toc)}</h2>
              <ol className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible">
                {guideTopics.map((g, i) => (
                  <li key={g.id} className="shrink-0">
                    <a
                      href={`#${g.id}`}
                      className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold whitespace-nowrap transition hover:bg-secondary hover:text-primary"
                    >
                      <span className="font-display text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                      {t(g.title)}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0">
            <section aria-label={t(c.legend)} className="rounded-3xl bg-ink p-6 text-ink-foreground md:p-8">
              <h2 className="font-display text-lg font-bold">{t(c.legend)}</h2>
              <ul className="mt-4 grid gap-4 md:grid-cols-3">
                {(
                  [
                    ["general", c.legendGeneral],
                    ["advertised", c.legendAdvertised],
                    ["confirm", c.legendConfirm],
                  ] as const
                ).map(([s, text]) => (
                  <li key={s} className="rounded-2xl bg-ink-foreground/[0.06] p-4">
                    <p className="text-sm font-bold text-primary">{t(ui.status[s])}</p>
                    <p className="mt-1 text-sm text-ink-muted">{t(text)}</p>
                  </li>
                ))}
              </ul>
            </section>

            {guideTopics.map((g, i) => (
              <article key={g.id} id={g.id} className="scroll-mt-28 border-b border-border py-12 last:border-b-0">
                <p className="font-display text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-1 font-display text-3xl font-extrabold">{t(g.title)}</h2>
                <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted-foreground">{t(g.intro)}</p>
                <ul className="mt-6 grid gap-3">
                  {g.points.map((p) => (
                    <li
                      key={p.text.en}
                      className="grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start md:p-5"
                    >
                      <p className="leading-relaxed">{t(p.text)}</p>
                      <StatusBadge status={p.status} />
                    </li>
                  ))}
                </ul>
                {g.links ? (
                  <ul className="mt-5 flex flex-wrap gap-3">
                    {g.links.map((x) => (
                      <li key={x.href}>
                        <a
                          href={x.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-input px-4 py-2 text-sm font-semibold transition hover:border-primary hover:text-primary"
                        >
                          {t(x.label)}
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}

            <section className="mt-6 flex flex-col items-start justify-between gap-5 rounded-3xl bg-primary p-7 text-primary-foreground md:flex-row md:items-center md:p-9">
              <div>
                <h2 className="font-display text-2xl font-extrabold">{t(c.askTitle)}</h2>
                <p className="mt-1 text-primary-foreground/90">{t(c.askText)}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2.5 rounded-full bg-ink px-6 text-sm font-bold text-ink-foreground"
                >
                  <WhatsAppIcon className="size-4" />
                  {t(ui.common.whatsapp)}
                </a>
                <Link to="/faq" className="inline-flex h-12 items-center rounded-full border border-primary-foreground/40 px-6 text-sm font-bold">
                  {t(c.faq)}
                </Link>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
