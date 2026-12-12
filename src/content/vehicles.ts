import { l, type L } from "@/i18n";
import rio from "@/assets/rio.jpg.asset.json";
import i20 from "@/assets/i20.jpg.asset.json";
import clio from "@/assets/clio.jpg.asset.json";
import picanto from "@/assets/picanto.jpg.asset.json";
import virtus from "@/assets/virtus.jpg.asset.json";
import virtusReal from "@/assets/virtus-real.jpg.asset.json";
import swift from "@/assets/swift.jpg.asset.json";
import swiftReal from "@/assets/swift-real.jpg.asset.json";

/*
 * Fleet catalogue. Only the six models the agency has publicly advertised.
 * A `null` value means "not confirmed by the agency": the site shows "to be confirmed"
 * instead of a guess. Fill values here once the owner supplies them.
 */
export type Category = "city" | "compact" | "sedan";
export type Transmission = "auto" | "manual";
export type ImageKind = "catalogue" | "real" | "promo";
export type Level = 1 | 2 | 3;

export type VehicleImage = { src: string; width: number; height: number; kind: ImageKind; alt: L };

export type Vehicle = {
  slug: string;
  brand: string;
  model: string;
  category: Category;
  tags: ("economy" | "comfort")[];
  /** Confirmed gearboxes only; empty = to be confirmed. */
  transmissions: Transmission[];
  seats: number | null;
  doors: number | null;
  /** Manufacturer boot volume for the generation shown in the agency's published image. */
  luggageLitres: number | null;
  airConditioning: boolean | null;
  generation: L | null;
  modelYear: string | null;
  fuel: L | null;
  engine: L | null;
  tagline: L;
  description: L;
  suitability: { city: Level; longDistance: Level; family: Level };
  pricing: {
    daily: number | null;
    weekly: number | null;
    monthly: number | null;
    deposit: number | null;
    minimumDays: number | null;
  };
  images: VehicleImage[];
};

const noPricing = { daily: null, weekly: null, monthly: null, deposit: null, minimumDays: null };

export const vehicles: Vehicle[] = [
  {
    slug: "kia-rio",
    brand: "Kia",
    model: "Rio",
    category: "compact",
    tags: ["economy"],
    transmissions: [],
    seats: 5,
    doors: 5,
    luggageLitres: 325,
    airConditioning: null,
    generation: l("4ᵉ génération (restylée)", "4th generation (facelift)", "الجيل الرابع (المحدَّث)"),
    modelYear: null,
    fuel: null,
    engine: null,
    tagline: l("La compacte polyvalente", "The all-round compact", "السيارة المدمجة لكل الاستعمالات"),
    description: l(
      "Une compacte cinq portes facile à vivre, à l'aise en ville comme sur l'autoroute Bizerte–Tunis. Un bon équilibre entre espace, coffre et simplicité de conduite.",
      "An easy-going five-door compact, at home in town and on the Bizerte–Tunis motorway. A good balance of space, boot and simple driving.",
      "سيارة مدمجة بخمسة أبواب سهلة الاستعمال، مريحة داخل المدينة وعلى الطريق السيارة بنزرت–تونس. توازن جيد بين المساحة وصندوق الأمتعة وسهولة القيادة.",
    ),
    suitability: { city: 3, longDistance: 2, family: 2 },
    pricing: noPricing,
    images: [
      {
        src: rio.url,
        width: 590,
        height: 400,
        kind: "catalogue",
        alt: l("Kia Rio noire, vue trois quarts avant", "Black Kia Rio, front three-quarter view", "كيا ريو سوداء، منظر أمامي جانبي"),
      },
    ],
  },
  {
    slug: "hyundai-i20",
    brand: "Hyundai",
    model: "i20",
    category: "compact",
    tags: ["economy", "comfort"],
    transmissions: [],
    seats: 5,
    doors: 5,
    luggageLitres: 352,
    airConditioning: true,
    generation: l("3ᵉ génération", "3rd generation", "الجيل الثالث"),
    modelYear: null,
    fuel: null,
    engine: null,
    tagline: l("Confortable et économique", "Comfortable and economical", "مريحة واقتصادية"),
    description: l(
      "Présentée par l'agence comme « neuve, confortable, économique », l'i20 offre un habitacle moderne et un coffre généreux pour sa catégorie.",
      "Advertised by the agency as \"new, comfortable, economical\", the i20 offers a modern cabin and a generous boot for its class.",
      "تقدّمها الوكالة على أنها «جديدة، مريحة واقتصادية». توفّر i20 مقصورة عصرية وصندوق أمتعة واسعاً ضمن فئتها.",
    ),
    suitability: { city: 3, longDistance: 2, family: 2 },
    pricing: noPricing,
    images: [
      {
        src: i20.url,
        width: 680,
        height: 468,
        kind: "promo",
        alt: l("Hyundai i20 blanche, visuel promotionnel de l'agence", "White Hyundai i20, agency promotional visual", "هيونداي i20 بيضاء، صورة ترويجية للوكالة"),
      },
    ],
  },
  {
    slug: "renault-clio",
    brand: "Renault",
    model: "Clio",
    category: "compact",
    tags: ["comfort"],
    transmissions: [],
    seats: 5,
    doors: 5,
    luggageLitres: 391,
    airConditioning: null,
    generation: l("Clio V (restylée)", "Clio V (facelift)", "كليو 5 (المحدَّثة)"),
    modelYear: null,
    fuel: null,
    engine: null,
    tagline: l("L'élégance à la française", "French elegance", "أناقة فرنسية"),
    description: l(
      "Une référence des compactes : tenue de route rassurante, coffre parmi les plus grands de la catégorie et présentation soignée.",
      "A benchmark compact: reassuring road manners, one of the largest boots in its class and a refined look.",
      "مرجع في فئة السيارات المدمجة: ثبات مطمئن على الطريق، صندوق أمتعة من الأكبر في فئتها ومظهر أنيق.",
    ),
    suitability: { city: 3, longDistance: 3, family: 2 },
    pricing: noPricing,
    images: [
      {
        src: clio.url,
        width: 590,
        height: 313,
        kind: "catalogue",
        alt: l("Renault Clio noire, vue trois quarts avant", "Black Renault Clio, front three-quarter view", "رينو كليو سوداء، منظر أمامي جانبي"),
      },
    ],
  },
  {
    slug: "kia-picanto",
    brand: "Kia",
    model: "Picanto",
    category: "city",
    tags: ["economy"],
    transmissions: ["auto", "manual"],
    seats: null,
    doors: 5,
    luggageLitres: 255,
    airConditioning: null,
    generation: l("3ᵉ génération (restylée)", "3rd generation (facelift)", "الجيل الثالث (المحدَّث)"),
    modelYear: null,
    fuel: null,
    engine: null,
    tagline: l("La citadine maligne, en automatique ou manuelle", "The clever city car, automatic or manual", "سيارة المدينة الذكية، أوتوماتيكية أو يدوية"),
    description: l(
      "Compacte et agile, la Picanto se gare partout dans la médina de Bizerte comme à Tunis. L'agence l'annonce en boîte automatique et en boîte manuelle.",
      "Small and nimble, the Picanto parks anywhere, from Bizerte's old town to Tunis. The agency advertises it with both automatic and manual gearboxes.",
      "صغيرة ورشيقة، تُركن بيكانتو بسهولة في مدينة بنزرت العتيقة كما في تونس العاصمة. تعلن عنها الوكالة بناقل حركة أوتوماتيكي ويدوي.",
    ),
    suitability: { city: 3, longDistance: 1, family: 1 },
    pricing: noPricing,
    images: [
      {
        src: picanto.url,
        width: 590,
        height: 313,
        kind: "catalogue",
        alt: l("Kia Picanto grise, vue trois quarts avant", "Grey Kia Picanto, front three-quarter view", "كيا بيكانتو رمادية، منظر أمامي جانبي"),
      },
    ],
  },
  {
    slug: "volkswagen-virtus",
    brand: "Volkswagen",
    model: "Virtus",
    category: "sedan",
    tags: ["comfort"],
    transmissions: [],
    seats: 5,
    doors: 4,
    luggageLitres: 521,
    airConditioning: null,
    generation: l("Version restylée", "Facelift version", "النسخة المحدَّثة"),
    modelYear: null,
    fuel: null,
    engine: null,
    tagline: l("La berline des longs trajets", "The sedan for longer journeys", "سيارة السيدان للمسافات الطويلة"),
    description: l(
      "Une vraie berline avec un grand coffre : le choix naturel pour les familles, les valises d'aéroport et les trajets à travers la Tunisie.",
      "A proper sedan with a large boot: the natural choice for families, airport luggage and trips across Tunisia.",
      "سيدان حقيقية بصندوق أمتعة كبير: الاختيار الطبيعي للعائلات وحقائب المطار والتنقل عبر تونس.",
    ),
    suitability: { city: 2, longDistance: 3, family: 3 },
    pricing: noPricing,
    images: [
      {
        src: virtus.url,
        width: 590,
        height: 313,
        kind: "catalogue",
        alt: l("Volkswagen Virtus grise, vue trois quarts avant", "Silver Volkswagen Virtus, front three-quarter view", "فولكسفاغن فيرتوس فضية، منظر أمامي جانبي"),
      },
      {
        src: virtusReal.url,
        width: 443,
        height: 590,
        kind: "real",
        alt: l("Volkswagen Virtus de l'agence, vue arrière sur un parking", "The agency's Volkswagen Virtus, rear view in a car park", "فولكسفاغن فيرتوس التابعة للوكالة، منظر خلفي في موقف سيارات"),
      },
    ],
  },
  {
    slug: "suzuki-swift",
    brand: "Suzuki",
    model: "Swift",
    category: "city",
    tags: ["economy"],
    transmissions: ["auto"],
    seats: 5,
    doors: 5,
    luggageLitres: 265,
    airConditioning: null,
    generation: l("Génération 2017–2023", "2017–2023 generation", "جيل 2017–2023"),
    modelYear: null,
    fuel: null,
    engine: null,
    tagline: l("L'automatique agile", "The nimble automatic", "الأوتوماتيكية الرشيقة"),
    description: l(
      "Annoncée en boîte automatique, la Swift rend la conduite en ville reposante tout en restant vive et sobre.",
      "Advertised with an automatic gearbox, the Swift makes city driving relaxing while staying lively and frugal.",
      "تعلن عنها الوكالة بناقل حركة أوتوماتيكي. تجعل سويفت القيادة داخل المدينة مريحة مع بقائها نشيطة واقتصادية.",
    ),
    suitability: { city: 3, longDistance: 2, family: 1 },
    pricing: noPricing,
    images: [
      {
        src: swift.url,
        width: 590,
        height: 340,
        kind: "catalogue",
        alt: l("Suzuki Swift blanche, vue trois quarts avant", "White Suzuki Swift, front three-quarter view", "سوزوكي سويفت بيضاء، منظر أمامي جانبي"),
      },
      {
        src: swiftReal.url,
        width: 590,
        height: 444,
        kind: "real",
        alt: l("Suzuki Swift blanche de l'agence, garée dans une rue", "The agency's white Suzuki Swift parked in a street", "سوزوكي سويفت بيضاء تابعة للوكالة، مركونة في شارع"),
      },
    ],
  },
];

export const vehicleName = (v: Vehicle) => `${v.brand} ${v.model}`;
export const findVehicle = (slug: string) => vehicles.find((v) => v.slug === slug);

export type FleetFilter = "all" | Category | Transmission | "economy" | "comfort";
export const fleetFilters: FleetFilter[] = ["all", "city", "compact", "sedan", "auto", "manual", "economy", "comfort"];

/** A vehicle matches a transmission filter only when that gearbox is confirmed for it. */
export function matchesFilter(v: Vehicle, f: FleetFilter): boolean {
  switch (f) {
    case "all":
      return true;
    case "city":
    case "compact":
    case "sedan":
      return v.category === f;
    case "auto":
    case "manual":
      return v.transmissions.includes(f);
    case "economy":
    case "comfort":
      return v.tags.includes(f);
  }
}
