import { l, type L } from "@/i18n";

/*
 * Rental guide. Every point carries a status:
 *  - "general":    general good practice, true of car rental in Tunisia whatever the agency
 *  - "advertised": publicly advertised by IMEN RENT A CAR (Facebook posts / promotional visuals)
 *  - "confirm":    agency-specific condition not published — the visitor is told to confirm it
 * When the owner confirms a condition, rewrite the point and change its status to "advertised".
 */
export type Status = "general" | "advertised" | "confirm";
export type GuidePoint = { status: Status; text: L };
export type GuideTopic = {
  id: string;
  title: L;
  intro: L;
  points: GuidePoint[];
  links?: { label: L; href: string }[];
};

const g = (fr: string, en: string, ar: string): GuidePoint => ({ status: "general", text: l(fr, en, ar) });
const a = (fr: string, en: string, ar: string): GuidePoint => ({ status: "advertised", text: l(fr, en, ar) });
const c = (fr: string, en: string, ar: string): GuidePoint => ({ status: "confirm", text: l(fr, en, ar) });

export const guideTopics: GuideTopic[] = [
  {
    id: "booking",
    title: l("Réservation", "Booking", "الحجز"),
    intro: l(
      "Une demande envoyée depuis ce site est une demande de réservation, pas une réservation confirmée. C'est l'agence qui confirme la disponibilité et le prix.",
      "A request sent from this website is a booking enquiry, not a confirmed reservation. The agency confirms availability and price.",
      "الطلب المرسل من هذا الموقع هو طلب حجز وليس حجزاً مؤكداً. الوكالة هي التي تؤكد التوفر والسعر.",
    ),
    points: [
      g(
        "Choisissez un véhicule dans la flotte ou indiquez simplement une catégorie et une transmission.",
        "Pick a vehicle from the fleet, or simply state a category and a gearbox preference.",
        "اختر سيارة من الأسطول أو اكتفِ بتحديد الفئة ونوع ناقل الحركة.",
      ),
      g(
        "Renseignez les lieux, dates et heures de prise en charge et de retour, votre nom et votre téléphone : le formulaire prépare un message WhatsApp complet.",
        "Enter pickup and return places, dates and times, your name and phone: the form prepares a complete WhatsApp message.",
        "أدخل أماكن وتواريخ وأوقات الاستلام والإرجاع واسمك ورقم هاتفك: يجهّز النموذج رسالة واتساب كاملة.",
      ),
      a(
        "La réservation se fait par téléphone ou WhatsApp au +216 21 219 565.",
        "Bookings are made by phone or WhatsApp on +216 21 219 565.",
        "يتم الحجز عبر الهاتف أو واتساب على الرقم ‎+216 21 219 565.",
      ),
      g(
        "Votre véhicule n'est réservé qu'après la confirmation écrite de l'agence. Conservez ce message.",
        "Your vehicle is only reserved once the agency confirms in writing. Keep that message.",
        "لا تُحجز سيارتك إلا بعد تأكيد كتابي من الوكالة. احتفظ بتلك الرسالة.",
      ),
      c(
        "Acompte éventuel pour bloquer la réservation, conditions de modification et d'annulation : à confirmer avec l'agence au moment de la demande.",
        "Any advance payment to secure the booking, and the change and cancellation conditions: confirm with the agency when you enquire.",
        "أي عربون لتثبيت الحجز وشروط التعديل والإلغاء: يجب تأكيدها مع الوكالة عند تقديم الطلب.",
      ),
    ],
  },
  {
    id: "driver",
    title: l("Conditions du conducteur", "Driver eligibility", "شروط السائق"),
    intro: l(
      "Les conditions d'âge et d'ancienneté du permis varient d'une agence à l'autre en Tunisie.",
      "Age and licence-seniority conditions vary from one agency to another in Tunisia.",
      "تختلف شروط السن وأقدمية رخصة السياقة من وكالة إلى أخرى في تونس.",
    ),
    points: [
      g(
        "Le conducteur doit présenter un permis de conduire valide, à son nom, et le garder sur lui pendant toute la location.",
        "The driver must show a valid driving licence in their own name and carry it throughout the rental.",
        "يجب على السائق تقديم رخصة سياقة سارية باسمه وحملها طوال مدة الكراء.",
      ),
      g(
        "Visiteurs étrangers : un permis qui n'est pas rédigé en caractères latins ou arabes s'accompagne en pratique d'un permis international ou d'une traduction.",
        "Foreign visitors: a licence not written in Latin or Arabic script is in practice accompanied by an international permit or a translation.",
        "الزوار الأجانب: الرخصة غير المكتوبة بالحروف اللاتينية أو العربية تُرفق عملياً برخصة دولية أو ترجمة.",
      ),
      c(
        "Âge minimum du conducteur et ancienneté minimale du permis : non publiés par l'agence, à confirmer.",
        "Minimum driver age and minimum licence seniority: not published by the agency, to be confirmed.",
        "السن الأدنى للسائق والأقدمية الدنيا للرخصة: لم تنشرهما الوكالة، يجب التأكيد.",
      ),
      c(
        "Conducteur supplémentaire : possibilité et conditions à confirmer. Seules les personnes inscrites au contrat peuvent conduire.",
        "Additional driver: availability and conditions to be confirmed. Only people named on the contract may drive.",
        "السائق الإضافي: الإمكانية والشروط تحتاج إلى تأكيد. لا يقود السيارة إلا الأشخاص المذكورون في العقد.",
      ),
    ],
  },
  {
    id: "documents",
    title: l("Documents à préparer", "Documents to prepare", "الوثائق المطلوبة"),
    intro: l(
      "Voici ce qui est habituellement demandé pour louer une voiture en Tunisie. La liste exacte exigée par l'agence vous sera confirmée avec la réservation.",
      "This is what is usually requested to rent a car in Tunisia. The exact list required by the agency is confirmed with your booking.",
      "هذه هي الوثائق المطلوبة عادةً لكراء سيارة في تونس. القائمة الدقيقة التي تطلبها الوكالة تُؤكَّد مع الحجز.",
    ),
    points: [
      g("Permis de conduire valide (original).", "Valid driving licence (original).", "رخصة سياقة سارية (الأصل)."),
      g(
        "Carte d'identité nationale pour les résidents tunisiens, passeport pour les visiteurs.",
        "National identity card for Tunisian residents, passport for visitors.",
        "بطاقة التعريف الوطنية للمقيمين في تونس، وجواز السفر للزوار.",
      ),
      g(
        "Un numéro de téléphone joignable pendant la location, idéalement avec WhatsApp.",
        "A phone number you can be reached on during the rental, ideally with WhatsApp.",
        "رقم هاتف يمكن الاتصال بك عليه خلال مدة الكراء، ويفضَّل أن يكون عليه واتساب.",
      ),
      c(
        "Tout autre justificatif demandé par l'agence (par exemple pour les visiteurs étrangers) : à confirmer.",
        "Any other document requested by the agency (for foreign visitors, for example): to be confirmed.",
        "أي وثيقة أخرى تطلبها الوكالة (للزوار الأجانب مثلاً): يجب التأكيد.",
      ),
    ],
  },
  {
    id: "deposit",
    title: l("Caution", "Security deposit", "الضمان المالي"),
    intro: l(
      "Une caution garantit le véhicule pendant la location. Elle est distincte du prix de la location.",
      "A security deposit guarantees the vehicle during the rental. It is separate from the rental price.",
      "يضمن مبلغ الضمان السيارة خلال مدة الكراء، وهو منفصل عن ثمن الكراء.",
    ),
    points: [
      a(
        "Dans une annonce d'avril 2025, l'agence indiquait une caution obligatoire de 1 000 DT. Ce montant est une information passée : le montant actuel est à confirmer.",
        "In an April 2025 post the agency stated a mandatory deposit of 1,000 TND. That figure is historical: the current amount must be confirmed.",
        "في إعلان بتاريخ أفريل 2025 ذكرت الوكالة ضماناً إجبارياً قدره 1000 دينار. هذا المبلغ معلومة سابقة: المبلغ الحالي يجب تأكيده.",
      ),
      g(
        "Demandez toujours un reçu ou une mention écrite de la caution versée.",
        "Always ask for a receipt or a written record of the deposit you paid.",
        "اطلب دائماً وصلاً أو إثباتاً كتابياً لمبلغ الضمان المدفوع.",
      ),
      c(
        "Mode de versement, moment de la restitution et cas de retenue (dommages, carburant, retard) : à confirmer avec l'agence avant la prise en charge.",
        "Payment method, when it is returned and the cases for deductions (damage, fuel, lateness): confirm with the agency before pickup.",
        "طريقة الدفع وموعد الاسترجاع وحالات الخصم (أضرار، وقود، تأخير): يجب تأكيدها مع الوكالة قبل الاستلام.",
      ),
    ],
  },
  {
    id: "insurance",
    title: l("Assurance", "Insurance", "التأمين"),
    intro: l(
      "En Tunisie, tout véhicule en circulation doit être couvert au minimum par une assurance responsabilité civile.",
      "In Tunisia every vehicle on the road must carry at least third-party liability insurance.",
      "في تونس يجب أن تكون كل عربة تسير على الطريق مؤمَّنة على الأقل ضد المسؤولية المدنية.",
    ),
    points: [
      a(
        "Le visuel promotionnel de l'agence mentionne « assurance incluse ». L'étendue exacte de la couverture n'y est pas détaillée.",
        "The agency's promotional visual states \"insurance included\". The exact extent of the cover is not detailed there.",
        "تذكر الصورة الترويجية للوكالة عبارة «التأمين مشمول». لكن مدى التغطية غير مفصَّل فيها.",
      ),
      c(
        "Garanties incluses, exclusions, franchise à votre charge en cas de dommage et protections complémentaires : à vous faire préciser par écrit.",
        "What is covered, exclusions, the excess you bear in case of damage and any extra protection: ask for these in writing.",
        "الضمانات المشمولة والاستثناءات ومبلغ التحمّل في حال الضرر والحمايات الإضافية: اطلب توضيحها كتابياً.",
      ),
      g(
        "Après un accident, un constat amiable ou un rapport de police est en règle générale indispensable pour que l'assurance intervienne.",
        "After an accident, a joint accident report or a police report is generally essential for the insurance to apply.",
        "بعد أي حادث، يكون المحضر الودّي أو محضر الشرطة ضرورياً في العادة لتدخّل التأمين.",
      ),
      g(
        "Les dommages liés à une conduite sous l'emprise de l'alcool ou par une personne non inscrite au contrat sont habituellement exclus.",
        "Damage caused while driving under the influence, or by someone not named on the contract, is usually excluded.",
        "الأضرار الناتجة عن القيادة تحت تأثير الكحول أو من قبل شخص غير مذكور في العقد تكون عادةً مستثناة.",
      ),
    ],
  },
  {
    id: "mileage",
    title: l("Kilométrage et carburant", "Mileage and fuel", "المسافة والوقود"),
    intro: l(
      "Deux points à clarifier avant de prendre la route.",
      "Two points to clarify before you set off.",
      "نقطتان يجب توضيحهما قبل الانطلاق.",
    ),
    points: [
      a(
        "Le visuel promotionnel de l'agence mentionne un « kilométrage flexible ».",
        "The agency's promotional visual mentions \"flexible mileage\".",
        "تذكر الصورة الترويجية للوكالة «مسافة مرنة».",
      ),
      c(
        "Kilométrage journalier inclus, kilométrage illimité éventuel et tarif des kilomètres supplémentaires : à confirmer pour votre location.",
        "Daily mileage included, any unlimited-mileage option and the rate for extra kilometres: to be confirmed for your rental.",
        "المسافة اليومية المشمولة وإمكانية المسافة غير المحدودة وسعر الكيلومترات الإضافية: يجب تأكيدها لكرائك.",
      ),
      c(
        "Politique carburant (niveau au départ et au retour) : à confirmer.",
        "Fuel policy (level at pickup and at return): to be confirmed.",
        "سياسة الوقود (المستوى عند الاستلام وعند الإرجاع): يجب التأكيد.",
      ),
      g(
        "Photographiez la jauge et le compteur au départ et au retour : c'est la meilleure preuve pour les deux parties.",
        "Photograph the fuel gauge and the odometer at pickup and return: it is the best evidence for both sides.",
        "صوّر مؤشر الوقود وعدّاد المسافة عند الاستلام والإرجاع: إنها أفضل إثبات للطرفين.",
      ),
    ],
  },
  {
    id: "pickup",
    title: l("Prise en charge et livraison", "Pickup and delivery", "الاستلام والتوصيل"),
    intro: l(
      "L'agence est basée à Bizerte et annonce la livraison du véhicule à l'endroit demandé.",
      "The agency is based in Bizerte and advertises delivery of the vehicle to the place you request.",
      "مقر الوكالة في بنزرت، وهي تعلن عن توصيل السيارة إلى المكان المطلوب.",
    ),
    points: [
      a(
        "Prise en charge à Bizerte et à l'aéroport de Tunis-Carthage.",
        "Pickup in Bizerte and at Tunis-Carthage Airport.",
        "الاستلام في بنزرت وفي مطار تونس قرطاج.",
      ),
      a(
        "Livraison annoncée vers d'autres lieux en Tunisie (Tunis, Hammamet…), sous réserve de confirmation du lieu et des modalités.",
        "Delivery is advertised to other places in Tunisia (Tunis, Hammamet…), subject to confirmation of the place and arrangements.",
        "التوصيل معلن نحو أماكن أخرى في تونس (تونس العاصمة، الحمامات…) بشرط تأكيد المكان والترتيبات.",
      ),
      c(
        "Livraison à l'hôtel, prise en charge tardive, retour dans une autre ville et frais de livraison éventuels : à confirmer selon votre demande.",
        "Hotel delivery, late pickup, return in a different city and any delivery fee: to be confirmed for your request.",
        "التوصيل إلى الفندق والاستلام المتأخر والإرجاع في مدينة أخرى ورسوم التوصيل المحتملة: تُؤكَّد حسب طلبك.",
      ),
      g(
        "À la remise des clés, faites le tour du véhicule avec l'agent et photographiez les éventuelles marques existantes.",
        "At handover, walk around the vehicle with the agent and photograph any existing marks.",
        "عند تسلّم المفاتيح، افحص السيارة مع ممثل الوكالة وصوّر أي علامات موجودة مسبقاً.",
      ),
    ],
  },
  {
    id: "airport",
    title: l("Services aéroport", "Airport services", "خدمات المطار"),
    intro: l(
      "L'agence annonce la location à l'aéroport de Tunis-Carthage ainsi que des transferts depuis et vers les aéroports de Tunis-Carthage, Monastir et Enfidha.",
      "The agency advertises rental at Tunis-Carthage Airport, and transfers to and from Tunis-Carthage, Monastir and Enfidha airports.",
      "تعلن الوكالة عن الكراء في مطار تونس قرطاج وعن خدمات النقل من وإلى مطارات تونس قرطاج والمنستير والنفيضة.",
    ),
    points: [
      g(
        "Envoyez votre demande dès que votre vol est réservé, avec l'aéroport, la date, l'heure d'arrivée et le numéro de vol.",
        "Send your request as soon as your flight is booked, with the airport, date, arrival time and flight number.",
        "أرسل طلبك فور حجز رحلتك مع ذكر المطار والتاريخ ووقت الوصول ورقم الرحلة.",
      ),
      g(
        "Gardez WhatsApp actif à l'atterrissage : c'est le moyen le plus simple de vous coordonner avec l'agence, y compris en cas de retard du vol.",
        "Keep WhatsApp on when you land: it is the simplest way to coordinate with the agency, including if your flight is delayed.",
        "أبقِ واتساب مفعّلاً عند الهبوط: إنه أسهل وسيلة للتنسيق مع الوكالة، حتى في حال تأخر الرحلة.",
      ),
      c(
        "Point de rencontre, identification de l'agent, remise du véhicule sur place et frais éventuels : précisés par l'agence lors de la confirmation.",
        "Meeting point, how to identify the agent, on-site handover and any fees: specified by the agency when it confirms.",
        "نقطة اللقاء وكيفية التعرّف على ممثل الوكالة وتسليم السيارة في عين المكان والرسوم المحتملة: تحددها الوكالة عند التأكيد.",
      ),
    ],
  },
  {
    id: "extras",
    title: l("Durées et besoins particuliers", "Durations and special needs", "المدد والاحتياجات الخاصة"),
    intro: l(
      "Courte ou longue durée, voyage en famille ou déplacement professionnel : précisez votre besoin dans votre demande.",
      "Short or long term, family trip or business travel: state what you need in your enquiry.",
      "مدة قصيرة أو طويلة، رحلة عائلية أو تنقل مهني: حدّد حاجتك في طلبك.",
    ),
    points: [
      a(
        "L'agence annonce des tarifs avantageux pour les locations de courte et de longue durée.",
        "The agency advertises attractive rates for short and long rentals.",
        "تعلن الوكالة عن أسعار مناسبة للكراء لمدة قصيرة وطويلة.",
      ),
      a(
        "Véhicules à boîte automatique (Kia Picanto, Suzuki Swift) et à boîte manuelle (Kia Picanto) annoncés.",
        "Automatic vehicles (Kia Picanto, Suzuki Swift) and manual vehicles (Kia Picanto) are advertised.",
        "تعلن الوكالة عن سيارات بناقل أوتوماتيكي (كيا بيكانتو، سوزوكي سويفت) وبناقل يدوي (كيا بيكانتو).",
      ),
      c(
        "Tarifs à la semaine et au mois, siège enfant et autres équipements : à demander à l'agence.",
        "Weekly and monthly rates, child seats and other equipment: ask the agency.",
        "الأسعار الأسبوعية والشهرية ومقعد الأطفال وتجهيزات أخرى: اسأل الوكالة.",
      ),
    ],
  },
  {
    id: "incidents",
    title: l("Accident ou panne", "Accident or breakdown", "حادث أو عطب"),
    intro: l(
      "Votre sécurité d'abord. Ensuite, prévenez l'agence avant toute réparation.",
      "Your safety first. Then tell the agency before any repair.",
      "سلامتك أولاً. ثم أعلم الوكالة قبل أي إصلاح.",
    ),
    points: [
      g(
        "Voyant d'alerte ou panne : arrêtez-vous dans un endroit sûr, allumez les feux de détresse et ne poursuivez pas la route si le voyant est rouge.",
        "Warning light or breakdown: stop somewhere safe, switch on the hazard lights and do not continue if the light is red.",
        "ضوء تحذير أو عطب: توقف في مكان آمن، شغّل أضواء الطوارئ ولا تواصل السير إذا كان الضوء أحمر.",
      ),
      g(
        "Accident : sécurisez les lieux, appelez les secours si quelqu'un est blessé (police 197, protection civile 198, SAMU 190), puis remplissez un constat ou faites établir un rapport de police.",
        "Accident: secure the scene, call the emergency services if anyone is hurt (police 197, civil protection 198, ambulance 190), then complete a joint report or obtain a police report.",
        "حادث: أمّن المكان، اتصل بالنجدة إذا وُجد مصابون (الشرطة 197، الحماية المدنية 198، الإسعاف 190)، ثم حرّر محضراً ودّياً أو اطلب محضر شرطة.",
      ),
      g(
        "Vol du véhicule ou perte des clés : prévenez immédiatement l'agence et déposez une déclaration au poste de police le plus proche.",
        "Vehicle stolen or keys lost: tell the agency immediately and file a report at the nearest police station.",
        "سرقة السيارة أو ضياع المفاتيح: أعلم الوكالة فوراً وقدّم تصريحاً في أقرب مركز شرطة.",
      ),
      g(
        "Ne faites réparer le véhicule par un tiers qu'avec l'accord de l'agence. Prenez des photos de tout dommage.",
        "Only have the vehicle repaired by a third party with the agency's agreement. Take photos of any damage.",
        "لا تُصلح السيارة لدى طرف آخر إلا بموافقة الوكالة. التقط صوراً لكل ضرر.",
      ),
      c(
        "Numéro d'urgence de l'agence, assistance dépannage et véhicule de remplacement : à confirmer à la prise en charge. À défaut, contactez le +216 21 219 565.",
        "The agency's emergency number, breakdown assistance and replacement vehicle: confirm at pickup. Otherwise call +216 21 219 565.",
        "رقم الطوارئ الخاص بالوكالة وخدمة الإصلاح والسيارة البديلة: تُؤكَّد عند الاستلام. وإلا فاتصل بالرقم ‎+216 21 219 565.",
      ),
    ],
  },
  {
    id: "driving",
    title: l("Conduire en Tunisie", "Driving in Tunisia", "القيادة في تونس"),
    intro: l(
      "Quelques repères utiles pour les visiteurs. La signalisation sur place et le Code de la route tunisien font toujours foi.",
      "A few useful pointers for visitors. Road signs and the Tunisian Highway Code always prevail.",
      "بعض المعلومات المفيدة للزوار. إشارات المرور ومجلة الطرقات التونسية هي المرجع دائماً.",
    ),
    points: [
      g(
        "On roule à droite. La ceinture de sécurité est obligatoire et le téléphone tenu en main est interdit au volant.",
        "Drive on the right. Seat belts are compulsory and holding a phone while driving is forbidden.",
        "السير على اليمين. حزام الأمان إجباري ويُمنع الإمساك بالهاتف أثناء القيادة.",
      ),
      g(
        "Limitations générales, sauf signalisation contraire : 50 km/h en agglomération, 90 km/h sur route, 110 km/h sur autoroute.",
        "General limits unless signs say otherwise: 50 km/h in built-up areas, 90 km/h on open roads, 110 km/h on motorways.",
        "الحدود العامة ما لم تُشر العلامات إلى غير ذلك: 50 كم/س داخل المناطق العمرانية، 90 كم/س على الطرقات، 110 كم/س على الطرقات السيارة.",
      ),
      g(
        "Les autoroutes sont à péage, dont l'A4 entre Tunis et Bizerte. Prévoyez de la monnaie en dinars.",
        "Motorways are tolled, including the A4 between Tunis and Bizerte. Keep some change in dinars.",
        "الطرقات السيارة بمقابل، ومنها A4 بين تونس وبنزرت. احتفظ ببعض النقود بالدينار.",
      ),
      g(
        "Faites le plein avant de quitter les villes pour les zones rurales, et redoublez de prudence de nuit hors agglomération (piétons, deux-roues, éclairage limité).",
        "Fill up before leaving towns for rural areas, and take extra care at night outside towns (pedestrians, two-wheelers, limited lighting).",
        "املأ الخزان قبل مغادرة المدن نحو المناطق الريفية، وضاعف الحذر ليلاً خارج المدن (مترجلون، دراجات، إنارة محدودة).",
      ),
      c(
        "Circulation hors du gouvernorat de Bizerte et sortie du territoire tunisien avec le véhicule : conditions à confirmer avec l'agence.",
        "Driving outside the Bizerte governorate and taking the vehicle out of Tunisia: conditions to be confirmed with the agency.",
        "التنقل خارج ولاية بنزرت والخروج بالسيارة من التراب التونسي: شروط يجب تأكيدها مع الوكالة.",
      ),
    ],
    links: [
      { label: l("Tunisie Autoroutes — réseau et péages", "Tunisie Autoroutes — network and tolls", "تونس الطرقات السيارة — الشبكة والاستخلاص"), href: "https://www.tunisieautoroutes.tn/" },
      { label: l("Ministère du Transport", "Ministry of Transport", "وزارة النقل"), href: "https://www.transport.tn/" },
    ],
  },
  {
    id: "return",
    title: l("Restitution du véhicule", "Returning the vehicle", "إرجاع السيارة"),
    intro: l(
      "Un retour sans surprise se prépare en quelques minutes.",
      "A smooth return takes a few minutes of preparation.",
      "إرجاع بلا مفاجآت يتطلب دقائق قليلة من التحضير.",
    ),
    points: [
      g(
        "Rendez le véhicule au lieu, à la date et à l'heure convenus, dans un état de propreté normal, avec ses papiers et ses clés.",
        "Return the vehicle at the agreed place, date and time, reasonably clean, with its documents and keys.",
        "أرجع السيارة في المكان والتاريخ والوقت المتفق عليها، بنظافة عادية ومع وثائقها ومفاتيحها.",
      ),
      g(
        "Assistez à l'état des lieux de retour avec l'agent et gardez une trace (photos, message) de la restitution.",
        "Attend the return inspection with the agent and keep a record (photos, message) of the handover.",
        "احضر معاينة الإرجاع مع ممثل الوكالة واحتفظ بإثبات (صور، رسالة) للتسليم.",
      ),
      g(
        "En cas de retard, prévenez l'agence le plus tôt possible par téléphone ou WhatsApp.",
        "If you are running late, tell the agency as early as possible by phone or WhatsApp.",
        "في حال التأخير، أعلم الوكالة في أقرب وقت عبر الهاتف أو واتساب.",
      ),
      c(
        "Niveau de carburant exigé, frais de retard, frais de nettoyage et règlement de la caution : à confirmer avec l'agence.",
        "Required fuel level, late fees, cleaning fees and settlement of the deposit: to be confirmed with the agency.",
        "مستوى الوقود المطلوب ورسوم التأخير ورسوم التنظيف وتسوية الضمان: يجب تأكيدها مع الوكالة.",
      ),
    ],
  },
  {
    id: "payment",
    title: l("Paiement", "Payment", "الدفع"),
    intro: l(
      "Le prix vous est communiqué par l'agence avec la confirmation de disponibilité.",
      "The agency gives you the price together with the availability confirmation.",
      "تبلغك الوكالة بالسعر مع تأكيد التوفر.",
    ),
    points: [
      g(
        "Faites-vous confirmer par écrit le prix total, ce qu'il comprend et le montant de la caution avant de vous déplacer.",
        "Have the total price, what it includes and the deposit amount confirmed in writing before you travel.",
        "اطلب تأكيداً كتابياً للسعر الإجمالي وما يشمله ومبلغ الضمان قبل تنقلك.",
      ),
      c(
        "Moyens de paiement acceptés (espèces, carte bancaire, cartes internationales), acompte et paiement de la caution : non publiés, à confirmer.",
        "Accepted payment methods (cash, bank card, international cards), advance payment and how the deposit is paid: not published, to be confirmed.",
        "وسائل الدفع المقبولة (نقداً، بطاقة بنكية، بطاقات دولية) والعربون وطريقة دفع الضمان: غير منشورة، يجب التأكيد.",
      ),
      g(
        "Demandez un contrat de location et un reçu pour chaque paiement.",
        "Ask for a rental contract and a receipt for every payment.",
        "اطلب عقد كراء ووصلاً عن كل دفعة.",
      ),
    ],
  },
];
