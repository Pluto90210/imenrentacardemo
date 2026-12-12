import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, Search } from "lucide-react";
import { l, useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { faqCategories, faqItems } from "@/content/faq";
import { whatsappUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppIcon } from "@/components/site/icons";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Questions fréquentes sur la location | IMEN RENT A CAR" },
      {
        name: "description",
        content:
          "Réservation, âge du conducteur, documents, prix et caution, assurance, aéroports, livraison, paiement, panne, prolongation et annulation : les réponses d'IMEN RENT A CAR.",
      },
      { property: "og:title", content: "FAQ — IMEN RENT A CAR" },
      { property: "og:description", content: "Les réponses aux questions les plus fréquentes sur la location de voiture à Bizerte." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q.fr, acceptedAnswer: { "@type": "Answer", text: f.a.fr } })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

const c = {
  eyebrow: l("Questions fréquentes", "Frequently asked questions", "الأسئلة الشائعة"),
  title: l("Vos questions, nos réponses", "Your questions, answered", "أسئلتكم وإجاباتنا"),
  intro: l(
    "Cherchez un mot-clé ou parcourez les thèmes. Quand une condition n'a pas été publiée par l'agence, nous le disons clairement.",
    "Search for a keyword or browse by topic. When a condition has not been published by the agency, we say so plainly.",
    "ابحث بكلمة مفتاحية أو تصفّح حسب المواضيع. عندما لا تكون الوكالة قد نشرت شرطاً ما، نقول ذلك بوضوح.",
  ),
  search: l("Rechercher une question", "Search a question", "ابحث عن سؤال"),
  placeholder: l("Ex. : caution, aéroport, permis…", "E.g. deposit, airport, licence…", "مثال: ضمان، مطار، رخصة…"),
  all: l("Tous les thèmes", "All topics", "كل المواضيع"),
  none: l("Aucune question ne correspond à votre recherche.", "No question matches your search.", "لا يوجد سؤال يطابق بحثك."),
  related: l("Dans le même thème", "In the same topic", "في الموضوع نفسه"),
  stillTitle: l("Vous n'avez pas trouvé votre réponse ?", "Didn't find your answer?", "لم تجد إجابتك؟"),
  stillText: l("L'agence vous répond directement.", "The agency answers you directly.", "تجيبك الوكالة مباشرة."),
  guide: l("Lire le guide de location", "Read the rental guide", "اقرأ دليل الكراء"),
  topics: l("Thèmes", "Topics", "المواضيع"),
  results: l("résultat(s)", "result(s)", "نتيجة"),
};

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064b-\u0652]/g, "");

function FaqPage() {
  const { t } = useLang();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [open, setOpen] = useState<string | null>(null);

  const q = normalize(query.trim());
  const items = faqItems.filter(
    (f) => (category === "all" || f.category === category) && (!q || normalize(`${t(f.q)} ${t(f.a)}`).includes(q)),
  );

  const chip = (active: boolean) =>
    cn(
      "h-10 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/30",
      active ? "border-ink bg-ink text-ink-foreground" : "border-input bg-card hover:border-ink",
    );

  return (
    <>
      <PageHero eyebrow={t(c.eyebrow)} title={t(c.title)} intro={t(c.intro)}>
        <label className="relative mt-8 block max-w-xl">
          <span className="sr-only">{t(c.search)}</span>
          <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(c.placeholder)}
            className="h-14 w-full rounded-full border-0 bg-card ps-12 pe-5 text-base text-foreground shadow-lift placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/50"
          />
        </label>
      </PageHero>

      <section className="py-12 md:py-16">
        <div className="container-site max-w-4xl">
          <div role="group" aria-label={t(c.topics)} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
            <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={chip(category === "all")}>
              {t(c.all)}
            </button>
            {faqCategories.map((cat) => (
              <button key={cat.id} type="button" aria-pressed={category === cat.id} onClick={() => setCategory(cat.id)} className={chip(category === cat.id)}>
                {t(cat.title)}
              </button>
            ))}
          </div>

          <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
            <strong className="text-foreground">{items.length}</strong> {t(c.results)}
          </p>

          {items.length ? (
            <ul className="mt-4 grid gap-3">
              {items.map((f) => {
                const isOpen = open === f.id;
                const related = faqItems.filter((o) => o.category === f.category && o.id !== f.id).slice(0, 2);
                const cat = faqCategories.find((x) => x.id === f.category);
                return (
                  <li key={f.id} className={cn("rounded-2xl border bg-card transition", isOpen ? "border-primary shadow-card" : "border-border")}>
                    <h2>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-${f.id}`}
                        onClick={() => setOpen(isOpen ? null : f.id)}
                        className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl p-5 text-start focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/30"
                      >
                        <span>
                          {cat ? <span className="mb-1 block text-[11px] font-bold tracking-[0.16em] text-primary uppercase">{t(cat.title)}</span> : null}
                          <span className="font-display text-base font-bold md:text-lg">{t(f.q)}</span>
                        </span>
                        <ChevronDown className={cn("size-5 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180 text-primary")} aria-hidden="true" />
                      </button>
                    </h2>
                    {isOpen ? (
                      <div id={`faq-${f.id}`} className="px-5 pb-5">
                        <p className="leading-relaxed text-muted-foreground">{t(f.a)}</p>
                        {related.length ? (
                          <div className="mt-4 border-t border-border pt-4">
                            <p className="text-xs font-bold tracking-wide text-muted-foreground uppercase">{t(c.related)}</p>
                            <ul className="mt-2 flex flex-col gap-1.5">
                              {related.map((r) => (
                                <li key={r.id}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setQuery("");
                                      setOpen(r.id);
                                    }}
                                    className="cursor-pointer text-start text-sm font-semibold text-primary underline-offset-4 hover:underline"
                                  >
                                    {t(r.q)}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-6 rounded-2xl border border-dashed border-input p-10 text-center text-muted-foreground">{t(c.none)}</p>
          )}

          <section className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl bg-ink p-7 text-ink-foreground md:flex-row md:items-center md:p-9">
            <div>
              <h2 className="font-display text-2xl font-extrabold">{t(c.stillTitle)}</h2>
              <p className="mt-1 text-ink-muted">{t(c.stillText)}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-whatsapp px-6 text-sm font-bold text-whatsapp-foreground"
              >
                <WhatsAppIcon className="size-4" />
                {t(ui.common.whatsapp)}
              </a>
              <Link to="/guide" className="inline-flex h-12 items-center rounded-full border border-ink-border px-6 text-sm font-bold">
                {t(c.guide)}
              </Link>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
