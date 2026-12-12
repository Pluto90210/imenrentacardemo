import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { l, useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { fleetFilters, matchesFilter, vehicleName, vehicles, type FleetFilter } from "@/content/vehicles";
import { PageHero } from "@/components/site/PageHero";
import { VehicleCard } from "@/components/site/VehicleCard";
import { controlClass } from "@/components/site/Field";
import { cn } from "@/lib/utils";

const searchSchema = z.object({ filter: z.string().optional(), sort: z.string().optional() });

export const Route = createFileRoute("/fleet/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Notre flotte — IMEN RENT A CAR, location voiture Bizerte" },
      {
        name: "description",
        content:
          "Kia Rio, Hyundai i20, Renault Clio, Kia Picanto, Volkswagen Virtus, Suzuki Swift : les véhicules annoncés par IMEN RENT A CAR à Bizerte, en boîte automatique ou manuelle.",
      },
      { property: "og:title", content: "Notre flotte — IMEN RENT A CAR" },
      { property: "og:description", content: "Citadines, compactes et berline à louer à Bizerte et à l'aéroport de Tunis-Carthage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FleetPage,
});

const c = {
  eyebrow: l("Notre flotte", "Our fleet", "أسطولنا"),
  title: l("Choisissez la voiture qui vous ressemble", "Choose the car that suits you", "اختر السيارة التي تناسبك"),
  intro: l(
    "Les six modèles annoncés publiquement par l'agence. Les informations non confirmées sont signalées : aucune donnée n'est inventée.",
    "The six models publicly advertised by the agency. Unconfirmed details are flagged: nothing is made up.",
    "الطرازات الستة التي أعلنت عنها الوكالة علناً. المعلومات غير المؤكدة مُشار إليها: لا شيء مختلق.",
  ),
  sort: l("Trier par", "Sort by", "ترتيب حسب"),
  sortDefault: l("Sélection de l'agence", "Agency selection", "اختيار الوكالة"),
  sortName: l("Nom (A–Z)", "Name (A–Z)", "الاسم (أ–ي)"),
  sortBoot: l("Volume du coffre", "Boot size", "حجم صندوق الأمتعة"),
  count: l("véhicule(s)", "vehicle(s)", "سيارة"),
  empty: l(
    "Aucun véhicule confirmé pour ce filtre. Pour les modèles dont la transmission reste à confirmer, contactez l'agence.",
    "No vehicle is confirmed for this filter. For models whose gearbox is still to be confirmed, contact the agency.",
    "لا توجد سيارة مؤكدة لهذا الاختيار. بالنسبة للطرازات التي لم يُؤكَّد ناقل حركتها، اتصل بالوكالة.",
  ),
  note: l(
    "Les filtres « Automatique » et « Manuelle » n'affichent que les modèles dont la transmission a été annoncée par l'agence.",
    "The \"Automatic\" and \"Manual\" filters only show models whose gearbox has been advertised by the agency.",
    "خيارا «أوتوماتيكي» و«يدوي» يعرضان فقط الطرازات التي أعلنت الوكالة عن ناقل حركتها.",
  ),
  filters: l("Filtrer la flotte", "Filter the fleet", "تصفية الأسطول"),
};

const isFilter = (v: string | undefined): v is FleetFilter => fleetFilters.includes(v as FleetFilter);

function FleetPage() {
  const { t } = useLang();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const filter: FleetFilter = isFilter(search.filter) ? search.filter : "all";
  const sort = search.sort === "name" || search.sort === "boot" ? search.sort : "default";

  const list = vehicles.filter((v) => matchesFilter(v, filter));
  if (sort === "name") list.sort((a, b) => vehicleName(a).localeCompare(vehicleName(b)));
  if (sort === "boot") list.sort((a, b) => (b.luggageLitres ?? 0) - (a.luggageLitres ?? 0));

  return (
    <>
      <PageHero eyebrow={t(c.eyebrow)} title={t(c.title)} intro={t(c.intro)} />
      <section className="py-12 md:py-16">
        <div className="container-site">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label={t(c.filters)} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
              {fleetFilters.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() =>
                    void navigate({
                      to: ".",
                      search: (prev) => {
                        const { filter: _drop, ...rest } = prev;
                        return f === "all" ? rest : { ...rest, filter: f };
                      },
                      resetScroll: false,
                      replace: true,
                    })
                  }
                  className={cn(
                    "h-10 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-semibold transition focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/30",
                    filter === f ? "border-ink bg-ink text-ink-foreground" : "border-input bg-card hover:border-ink",
                  )}
                >
                  {t(ui.cat[f])}
                </button>
              ))}
            </div>
            <label className="flex shrink-0 items-center gap-3 text-sm font-semibold">
              {t(c.sort)}
              <select
                className={cn(controlClass, "w-52")}
                value={sort}
                onChange={(e) =>
                  void navigate({
                    to: ".",
                    search: (prev) => {
                      const { sort: _drop, ...rest } = prev;
                      return e.target.value === "default" ? rest : { ...rest, sort: e.target.value };
                    },
                    resetScroll: false,
                    replace: true,
                  })
                }
              >
                <option value="default">{t(c.sortDefault)}</option>
                <option value="name">{t(c.sortName)}</option>
                <option value="boot">{t(c.sortBoot)}</option>
              </select>
            </label>
          </div>

          <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
            <strong className="text-foreground">{list.length}</strong> {t(c.count)} · {t(c.note)}
          </p>

          {list.length ? (
            <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {list.map((v) => (
                <li key={v.slug}>
                  <VehicleCard vehicle={v} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 rounded-2xl border border-dashed border-input p-10 text-center text-muted-foreground">{t(c.empty)}</p>
          )}
        </div>
      </section>
    </>
  );
}
