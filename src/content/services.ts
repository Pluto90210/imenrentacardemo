import { l, type L } from "@/i18n";

export type ServiceId = "bizerte" | "tunis-airport" | "monastir-airport" | "enfidha-airport" | "delivery" | "long-term";
export type EnquiryKind = "booking" | "airport" | "delivery" | "longterm";
export type Service = { id: ServiceId; title: L; summary: L; body: L; note: L; enquiry: EnquiryKind };

const toConfirm = l(
  "Modalités, horaires et frais éventuels confirmés par l'agence pour chaque demande.",
  "Arrangements, times and any fees are confirmed by the agency for each request.",
  "الترتيبات والأوقات والرسوم المحتملة تؤكدها الوكالة لكل طلب.",
);

export const services: Service[] = [
  {
    id: "bizerte",
    title: l("Location de voiture à Bizerte", "Car rental in Bizerte", "كراء السيارات في بنزرت"),
    summary: l("Votre voiture au départ de Bizerte.", "Your car, starting from Bizerte.", "سيارتك انطلاقاً من بنزرت."),
    body: l(
      "L'agence est installée au 120 Rue Othmane Allouche à Bizerte. Vous convenez d'un rendez-vous par téléphone ou WhatsApp, puis vous prenez le véhicule à Bizerte ou à l'endroit convenu.",
      "The agency is located at 120 Rue Othmane Allouche in Bizerte. You agree an appointment by phone or WhatsApp, then collect the vehicle in Bizerte or at the agreed place.",
      "تقع الوكالة في 120 نهج عثمان علوش ببنزرت. تتفق على موعد عبر الهاتف أو واتساب ثم تستلم السيارة في بنزرت أو في المكان المتفق عليه.",
    ),
    note: toConfirm,
    enquiry: "booking",
  },
  {
    id: "tunis-airport",
    title: l("Aéroport de Tunis-Carthage", "Tunis-Carthage Airport", "مطار تونس قرطاج"),
    summary: l("Location annoncée à l'aéroport de Tunis-Carthage.", "Rental advertised at Tunis-Carthage Airport.", "كراء معلن في مطار تونس قرطاج."),
    body: l(
      "L'agence annonce la location de voitures à l'aéroport de Tunis-Carthage. Communiquez votre vol : l'agence organise avec vous la remise du véhicule à votre arrivée.",
      "The agency advertises car rental at Tunis-Carthage Airport. Share your flight details and the agency arranges the handover with you for your arrival.",
      "تعلن الوكالة عن كراء السيارات في مطار تونس قرطاج. أرسل بيانات رحلتك وتنسّق الوكالة معك تسليم السيارة عند وصولك.",
    ),
    note: toConfirm,
    enquiry: "airport",
  },
  {
    id: "monastir-airport",
    title: l("Aéroport de Monastir", "Monastir Airport", "مطار المنستير"),
    summary: l("Transferts annoncés depuis et vers Monastir.", "Transfers advertised to and from Monastir.", "خدمات نقل معلنة من وإلى المنستير."),
    body: l(
      "L'agence a annoncé des transferts depuis et vers l'aéroport de Monastir Habib-Bourguiba. Décrivez votre trajet et le nombre de voyageurs pour recevoir une proposition.",
      "The agency has advertised transfers to and from Monastir Habib Bourguiba Airport. Describe your trip and the number of travellers to receive a proposal.",
      "أعلنت الوكالة عن خدمات نقل من وإلى مطار المنستير الحبيب بورقيبة. صِف رحلتك وعدد المسافرين لتتلقى عرضاً.",
    ),
    note: toConfirm,
    enquiry: "airport",
  },
  {
    id: "enfidha-airport",
    title: l("Aéroport d'Enfidha", "Enfidha Airport", "مطار النفيضة"),
    summary: l("Transferts annoncés depuis et vers Enfidha.", "Transfers advertised to and from Enfidha.", "خدمات نقل معلنة من وإلى النفيضة."),
    body: l(
      "L'agence a annoncé des transferts depuis et vers l'aéroport d'Enfidha-Hammamet. Indiquez votre vol et votre destination pour recevoir une proposition.",
      "The agency has advertised transfers to and from Enfidha-Hammamet Airport. Give your flight and destination to receive a proposal.",
      "أعلنت الوكالة عن خدمات نقل من وإلى مطار النفيضة الحمامات. اذكر رحلتك ووجهتك لتتلقى عرضاً.",
    ),
    note: toConfirm,
    enquiry: "airport",
  },
  {
    id: "delivery",
    title: l("Livraison partout en Tunisie", "Delivery across Tunisia", "التوصيل في كامل تونس"),
    summary: l("Le véhicule livré à l'endroit demandé.", "The vehicle delivered where you ask.", "السيارة تصلك إلى المكان المطلوب."),
    body: l(
      "L'agence annonce la livraison du véhicule à l'endroit demandé : Bizerte, Tunis, Hammamet et d'autres villes. Indiquez votre lieu et l'agence vous confirme la faisabilité.",
      "The agency advertises delivery of the vehicle to the place you request: Bizerte, Tunis, Hammamet and other towns. Give your location and the agency confirms feasibility.",
      "تعلن الوكالة عن توصيل السيارة إلى المكان المطلوب: بنزرت، تونس، الحمامات ومدن أخرى. اذكر مكانك وتؤكد لك الوكالة الإمكانية.",
    ),
    note: toConfirm,
    enquiry: "delivery",
  },
  {
    id: "long-term",
    title: l("Location longue durée", "Long-term rental", "الكراء لمدة طويلة"),
    summary: l("À la semaine ou au mois, sur devis.", "By the week or the month, on quotation.", "أسبوعياً أو شهرياً، حسب عرض سعر."),
    body: l(
      "L'agence annonce des tarifs avantageux pour les locations de longue durée. Précisez la période et le type de véhicule : une offre adaptée vous est proposée.",
      "The agency advertises attractive rates for long rentals. State the period and type of vehicle and a suitable offer is proposed.",
      "تعلن الوكالة عن أسعار مناسبة للكراء لمدة طويلة. حدّد الفترة ونوع السيارة ليُقترح عليك عرض مناسب.",
    ),
    note: l(
      "Les tarifs à la semaine et au mois ne sont pas publiés : ils vous sont communiqués sur demande.",
      "Weekly and monthly rates are not published: they are given on request.",
      "الأسعار الأسبوعية والشهرية غير منشورة: تُبلَّغ عند الطلب.",
    ),
    enquiry: "longterm",
  },
];
