import { l, type L } from "@/i18n";
import bizerte from "@/assets/d-bizerte.jpg.asset.json";
import corniche from "@/assets/d-corniche.jpg.asset.json";
import capblanc from "@/assets/d-capblanc.jpg.asset.json";
import ichkeul from "@/assets/d-ichkeul.jpg.asset.json";
import ghar from "@/assets/d-ghar.jpg.asset.json";
import tunis from "@/assets/d-tunis.jpg.asset.json";
import sidibou from "@/assets/d-sidibou.jpg.asset.json";
import tabarka from "@/assets/d-tabarka.jpg.asset.json";

/* Authentic photographs from Wikimedia Commons; `credit` and `source` must stay with each image. */
export type Destination = {
  id: string;
  name: L;
  description: L;
  /** Approximate road distance from Bizerte in km; null when not stated. */
  distanceKm: number | null;
  tip: L;
  suited: L;
  image: string;
  width: number;
  height: number;
  credit: string;
  source: string;
};

const anyCar = l("Tous les véhicules de la flotte", "Any vehicle in the fleet", "كل سيارات الأسطول");
const cityCar = l("Citadine ou compacte, facile à garer", "City car or compact, easy to park", "سيارة مدينة أو مدمجة، سهلة الركن");
const roadCar = l("Compacte ou berline pour le confort sur route", "Compact or sedan for comfort on the road", "مدمجة أو سيدان للراحة على الطريق");

export const destinations: Destination[] = [
  {
    id: "bizerte",
    name: l("Bizerte, vieux port et médina", "Bizerte, old port and medina", "بنزرت، الميناء القديم والمدينة العتيقة"),
    description: l(
      "Le vieux port bordé de façades blanches et bleues, la kasbah, la marina et les cafés au bord de l'eau : le cœur de la ville la plus septentrionale d'Afrique.",
      "The old port lined with white and blue façades, the kasbah, the marina and waterside cafés: the heart of Africa's northernmost city.",
      "الميناء القديم بواجهاته البيضاء والزرقاء، القصبة، المارينا والمقاهي على ضفة الماء: قلب أقصى مدينة شمالاً في إفريقيا.",
    ),
    distanceKm: 0,
    tip: l("Garez-vous près de la marina et continuez à pied.", "Park near the marina and continue on foot.", "اركن قرب المارينا وواصل مشياً."),
    suited: cityCar,
    image: bizerte.url,
    width: 1200,
    height: 675,
    credit: "Amin Smiri · CC0",
    source: "https://commons.wikimedia.org/wiki/File:Le_vieux_port_de_BIZERTE-Tunisie.jpg",
  },
  {
    id: "corniche",
    name: l("Corniche de Bizerte", "Bizerte Corniche", "كورنيش بنزرت"),
    description: l(
      "Une route côtière ponctuée de plages, de rochers et de restaurants de poisson, à quelques minutes du centre.",
      "A coastal road dotted with beaches, rocks and fish restaurants, minutes from the centre.",
      "طريق ساحلية تتخللها الشواطئ والصخور ومطاعم السمك، على بعد دقائق من وسط المدينة.",
    ),
    distanceKm: null,
    tip: l("Idéale en fin de journée pour le coucher du soleil.", "Best late in the day for the sunset.", "مثالية آخر النهار لمشاهدة الغروب."),
    suited: anyCar,
    image: corniche.url,
    width: 1200,
    height: 884,
    credit: "Ijgjnx · CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Bizerte_corniche.jpg",
  },
  {
    id: "cap-blanc",
    name: l("Cap Blanc", "Cap Blanc", "الرأس الأبيض"),
    description: l(
      "Des falaises claires plongeant dans une eau turquoise, près de la pointe nord du continent africain.",
      "Pale cliffs dropping into turquoise water, close to the northern tip of the African continent.",
      "منحدرات فاتحة تغوص في مياه فيروزية، قرب أقصى نقطة شمالية في القارة الإفريقية.",
    ),
    distanceKm: 10,
    tip: l("La fin de la route est étroite : roulez doucement.", "The last stretch is narrow: drive slowly.", "الجزء الأخير من الطريق ضيق: قُد ببطء."),
    suited: anyCar,
    image: capblanc.url,
    width: 1200,
    height: 800,
    credit: "Smailtn · CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Cap_Blanc_Bizerte.jpg",
  },
  {
    id: "ichkeul",
    name: l("Parc national de l'Ichkeul", "Ichkeul National Park", "الحديقة الوطنية بإشكل"),
    description: l(
      "Un lac et une montagne classés au patrimoine mondial de l'UNESCO, halte majeure des oiseaux migrateurs.",
      "A lake and mountain listed as a UNESCO World Heritage Site, a major stop for migratory birds.",
      "بحيرة وجبل مدرجان في قائمة التراث العالمي لليونسكو، ومحطة كبرى للطيور المهاجرة.",
    ),
    distanceKm: 30,
    tip: l("Partez tôt et emportez de l'eau ; peu de services sur place.", "Leave early and bring water; few services on site.", "انطلق باكراً وخذ معك الماء؛ الخدمات قليلة في عين المكان."),
    suited: roadCar,
    image: ichkeul.url,
    width: 1200,
    height: 736,
    credit: "Nouha Latiri · CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Ichkeul_National_Park_0001.jpg",
  },
  {
    id: "ghar-el-melh",
    name: l("Ghar El Melh", "Ghar El Melh", "غار الملح"),
    description: l(
      "Un ancien port ottoman, ses forts et sa lagune, sur la route entre Bizerte et Tunis.",
      "A former Ottoman port, its forts and lagoon, on the way between Bizerte and Tunis.",
      "ميناء عثماني قديم بحصونه وبحيرته، على الطريق بين بنزرت وتونس.",
    ),
    distanceKm: 40,
    tip: l("À combiner avec les plages de Sidi Ali El Mekki.", "Combine it with the beaches of Sidi Ali El Mekki.", "يمكن الجمع بينه وبين شواطئ سيدي علي المكي."),
    suited: anyCar,
    image: ghar.url,
    width: 1200,
    height: 900,
    credit: "Citizen59 · CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:VieuxPortGharElMelh.JPG",
  },
  {
    id: "tunis",
    name: l("Tunis et sa médina", "Tunis and its medina", "تونس العاصمة ومدينتها العتيقة"),
    description: l(
      "La capitale, sa médina classée à l'UNESCO, Bab El Bhar et l'avenue Habib-Bourguiba, reliées à Bizerte par l'autoroute A4.",
      "The capital, its UNESCO-listed medina, Bab El Bhar and Avenue Habib Bourguiba, linked to Bizerte by the A4 motorway.",
      "العاصمة ومدينتها العتيقة المدرجة لدى اليونسكو، باب البحر وشارع الحبيب بورقيبة، ترتبط ببنزرت عبر الطريق السيارة A4.",
    ),
    distanceKm: 65,
    tip: l("Autoroute à péage ; préférez un parking gardé en centre-ville.", "Toll motorway; choose an attended car park in the centre.", "طريق سيارة بمقابل؛ اختر مأوى محروساً وسط المدينة."),
    suited: cityCar,
    image: tunis.url,
    width: 1200,
    height: 797,
    credit: "Dennis G. Jarvis · CC BY-SA 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Bab_El_Bhar,_Tunis.jpg",
  },
  {
    id: "sidi-bou-said",
    name: l("Sidi Bou Saïd et Carthage", "Sidi Bou Said and Carthage", "سيدي بوسعيد وقرطاج"),
    description: l(
      "Le village bleu et blanc perché au-dessus du golfe de Tunis, à deux pas des sites antiques de Carthage.",
      "The blue-and-white village perched above the Gulf of Tunis, a short hop from the ancient sites of Carthage.",
      "القرية الزرقاء والبيضاء المطلة على خليج تونس، على مقربة من مواقع قرطاج الأثرية.",
    ),
    distanceKm: 70,
    tip: l("Le village est piéton : utilisez les parkings à l'entrée.", "The village is pedestrian: use the car parks at the entrance.", "القرية للمترجلين: استعمل المآوي عند المدخل."),
    suited: cityCar,
    image: sidibou.url,
    width: 1200,
    height: 1001,
    credit: "Mietek Ł · CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Tunezja,_Sidi_Bou_Said,_CAFE_des_Delices_-_panoramio.jpg",
  },
  {
    id: "tabarka",
    name: l("Tabarka", "Tabarka", "طبرقة"),
    description: l(
      "Les Aiguilles, le fort génois et la côte de corail, au bout d'une belle route à travers le nord-ouest.",
      "The Needles, the Genoese fort and the coral coast, at the end of a scenic drive through the north-west.",
      "الإبر الصخرية والحصن الجنوي وساحل المرجان، في نهاية طريق جميلة عبر الشمال الغربي.",
    ),
    distanceKm: 150,
    tip: l("Route sinueuse par endroits : prévoyez la journée et roulez de jour.", "Winding in places: allow the whole day and drive in daylight.", "الطريق متعرجة في بعض المقاطع: خصّص يوماً كاملاً وقُد نهاراً."),
    suited: roadCar,
    image: tabarka.url,
    width: 1200,
    height: 900,
    credit: "T-Houda86 · CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Les_Aiguilles_Tabarka.jpg",
  },
];
