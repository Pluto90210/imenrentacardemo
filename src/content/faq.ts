import { l, type L } from "@/i18n";

export type FaqCategory = { id: string; title: L };
export type FaqItem = { id: string; category: string; q: L; a: L };

export const faqCategories: FaqCategory[] = [
  { id: "reservations", title: l("Réservations", "Reservations", "الحجوزات") },
  { id: "driver", title: l("Conducteur", "Driver requirements", "شروط السائق") },
  { id: "documents", title: l("Documents", "Documents", "الوثائق") },
  { id: "prices", title: l("Prix et caution", "Prices and deposits", "الأسعار والضمان") },
  { id: "insurance", title: l("Assurance", "Insurance", "التأمين") },
  { id: "vehicles", title: l("Véhicules", "Vehicles", "السيارات") },
  { id: "airport", title: l("Aéroports", "Airport services", "خدمات المطار") },
  { id: "delivery", title: l("Livraison et prise en charge", "Delivery and pickup", "التوصيل والاستلام") },
  { id: "payment", title: l("Paiement", "Payment", "الدفع") },
  { id: "incidents", title: l("Accidents et pannes", "Accidents and breakdowns", "الحوادث والأعطاب") },
  { id: "extensions", title: l("Prolongation", "Rental extensions", "تمديد الكراء") },
  { id: "returns", title: l("Retour et annulation", "Returns and cancellations", "الإرجاع والإلغاء") },
];

const f = (id: string, category: string, q: L, a: L): FaqItem => ({ id, category, q, a });

export const faqItems: FaqItem[] = [
  f(
    "how-to-book",
    "reservations",
    l("Comment réserver une voiture ?", "How do I book a car?", "كيف أحجز سيارة؟"),
    l(
      "Remplissez le formulaire de demande sur ce site : il ouvre WhatsApp avec un message complet (véhicule, dates, lieux, coordonnées). Vous pouvez aussi appeler le +216 21 219 565. L'agence vous répond avec la disponibilité et le prix.",
      "Fill in the enquiry form on this website: it opens WhatsApp with a complete message (vehicle, dates, places, contact details). You can also call +216 21 219 565. The agency replies with availability and price.",
      "املأ نموذج الطلب على هذا الموقع: يفتح واتساب برسالة كاملة (السيارة، التواريخ، الأماكن، بيانات الاتصال). يمكنك أيضاً الاتصال بالرقم ‎+216 21 219 565. تجيبك الوكالة بالتوفر والسعر.",
    ),
  ),
  f(
    "is-it-confirmed",
    "reservations",
    l("Ma demande en ligne vaut-elle réservation ?", "Is my online request a confirmed booking?", "هل طلبي عبر الموقع يُعتبر حجزاً مؤكداً؟"),
    l(
      "Non. Ce site n'affiche pas de disponibilité en temps réel. Votre demande devient une réservation uniquement lorsque l'agence vous la confirme.",
      "No. This website does not show live availability. Your request only becomes a reservation once the agency confirms it to you.",
      "لا. هذا الموقع لا يعرض التوفر في الوقت الحقيقي. يصبح طلبك حجزاً فقط عندما تؤكده لك الوكالة.",
    ),
  ),
  f(
    "how-early",
    "reservations",
    l("Combien de temps à l'avance faut-il réserver ?", "How far ahead should I book?", "كم من الوقت مسبقاً يجب أن أحجز؟"),
    l(
      "Le plus tôt est le mieux, surtout en été, pendant les vacances et pour une boîte automatique, plus demandée. Envoyez votre demande dès que vos dates sont connues.",
      "The earlier the better, especially in summer, during holidays and for automatics, which are in higher demand. Send your request as soon as you know your dates.",
      "كلما كان أبكر كان أفضل، خاصة في الصيف وخلال العطل وللسيارات الأوتوماتيكية الأكثر طلباً. أرسل طلبك فور معرفة تواريخك.",
    ),
  ),
  f(
    "min-age",
    "driver",
    l("Quel est l'âge minimum pour louer ?", "What is the minimum age to rent?", "ما هو السن الأدنى للكراء؟"),
    l(
      "L'agence n'a pas publié d'âge minimum ni d'ancienneté minimale du permis. Indiquez votre âge et la date de votre permis dans votre demande : l'agence vous confirmera votre éligibilité.",
      "The agency has not published a minimum age or minimum licence seniority. State your age and licence date in your enquiry and the agency will confirm your eligibility.",
      "لم تنشر الوكالة سناً أدنى ولا أقدمية دنيا للرخصة. اذكر سنّك وتاريخ رخصتك في طلبك وستؤكد لك الوكالة أهليتك.",
    ),
  ),
  f(
    "foreign-licence",
    "driver",
    l("Puis-je louer avec un permis étranger ?", "Can I rent with a foreign licence?", "هل يمكنني الكراء برخصة أجنبية؟"),
    l(
      "Les visiteurs louent couramment en Tunisie avec leur permis national valide. Si votre permis n'est pas en caractères latins ou arabes, munissez-vous d'un permis international. L'acceptation de votre permis par l'agence reste à confirmer avant la réservation.",
      "Visitors commonly rent in Tunisia with their valid national licence. If yours is not in Latin or Arabic script, bring an international permit. Acceptance of your licence by the agency should be confirmed before booking.",
      "يكري الزوار عادةً في تونس برخصهم الوطنية السارية. إذا لم تكن رخصتك بالحروف اللاتينية أو العربية فأحضر رخصة دولية. قبول الوكالة لرخصتك يُؤكَّد قبل الحجز.",
    ),
  ),
  f(
    "second-driver",
    "driver",
    l("Une autre personne peut-elle conduire ?", "Can someone else drive?", "هل يمكن لشخص آخر أن يقود؟"),
    l(
      "Seules les personnes inscrites au contrat sont autorisées à conduire. Si vous souhaitez un second conducteur, signalez-le dans votre demande : les conditions sont à confirmer avec l'agence.",
      "Only people named on the contract may drive. If you want a second driver, say so in your enquiry: the conditions are to be confirmed with the agency.",
      "لا يُسمح بالقيادة إلا للأشخاص المذكورين في العقد. إذا أردت سائقاً ثانياً فاذكر ذلك في طلبك: الشروط تُؤكَّد مع الوكالة.",
    ),
  ),
  f(
    "which-documents",
    "documents",
    l("Quels documents dois-je apporter ?", "Which documents should I bring?", "ما هي الوثائق التي يجب إحضارها؟"),
    l(
      "Prévoyez votre permis de conduire valide et une pièce d'identité : carte d'identité nationale pour les résidents, passeport pour les visiteurs. L'agence vous confirmera toute pièce supplémentaire.",
      "Bring your valid driving licence and an identity document: national ID card for residents, passport for visitors. The agency will confirm any additional document.",
      "أحضر رخصة سياقتك السارية ووثيقة هوية: بطاقة التعريف الوطنية للمقيمين وجواز السفر للزوار. ستؤكد لك الوكالة أي وثيقة إضافية.",
    ),
  ),
  f(
    "copies",
    "documents",
    l("Puis-je envoyer mes documents à l'avance ?", "Can I send my documents in advance?", "هل يمكنني إرسال وثائقي مسبقاً؟"),
    l(
      "Si l'agence vous le demande, vous pouvez envoyer des photos par WhatsApp pour gagner du temps. Les originaux restent à présenter à la remise des clés.",
      "If the agency asks, you can send photos by WhatsApp to save time. The originals must still be shown at handover.",
      "إذا طلبت الوكالة ذلك، يمكنك إرسال صور عبر واتساب لربح الوقت. تبقى الأصول مطلوبة عند تسلّم المفاتيح.",
    ),
  ),
  f(
    "price",
    "prices",
    l("Quel est le prix par jour ?", "What is the daily price?", "ما هو السعر اليومي؟"),
    l(
      "Le prix dépend du véhicule, de la saison et de la durée. L'agence annonce des tarifs avantageux pour les courtes et longues durées et vous communique le prix exact avec la disponibilité.",
      "The price depends on the vehicle, the season and the duration. The agency advertises attractive rates for short and long rentals and gives you the exact price along with availability.",
      "يتوقف السعر على السيارة والموسم والمدة. تعلن الوكالة عن أسعار مناسبة للمدد القصيرة والطويلة وتبلغك بالسعر الدقيق مع التوفر.",
    ),
  ),
  f(
    "deposit",
    "prices",
    l("Faut-il verser une caution ?", "Is a deposit required?", "هل يجب دفع ضمان؟"),
    l(
      "Oui, prévoyez une caution. En avril 2025, l'agence annonçait une caution obligatoire de 1 000 DT ; le montant en vigueur aujourd'hui est à confirmer lors de votre demande.",
      "Yes, expect a deposit. In April 2025 the agency advertised a mandatory deposit of 1,000 TND; the amount in force today must be confirmed when you enquire.",
      "نعم، توقّع دفع ضمان. في أفريل 2025 أعلنت الوكالة عن ضمان إجباري قدره 1000 دينار؛ المبلغ المعمول به اليوم يُؤكَّد عند طلبك.",
    ),
  ),
  f(
    "deposit-back",
    "prices",
    l("Quand la caution est-elle restituée ?", "When is the deposit returned?", "متى يُسترجع الضمان؟"),
    l(
      "La caution est en principe restituée après le contrôle du véhicule au retour. Le délai et les cas de retenue ne sont pas publiés : faites-les préciser avant la prise en charge.",
      "The deposit is normally returned after the vehicle is checked at return. The timing and the cases for deductions are not published: have them specified before pickup.",
      "يُسترجع الضمان مبدئياً بعد معاينة السيارة عند الإرجاع. المدة وحالات الخصم غير منشورة: اطلب توضيحها قبل الاستلام.",
    ),
  ),
  f(
    "insurance-included",
    "insurance",
    l("L'assurance est-elle incluse ?", "Is insurance included?", "هل التأمين مشمول؟"),
    l(
      "Le visuel promotionnel de l'agence indique « assurance incluse ». Demandez le détail des garanties et le montant de la franchise à votre charge, par écrit, avant de signer.",
      "The agency's promotional visual states \"insurance included\". Ask for the details of the cover and the excess you would bear, in writing, before signing.",
      "تذكر الصورة الترويجية للوكالة «التأمين مشمول». اطلب تفاصيل الضمانات ومبلغ التحمّل كتابياً قبل التوقيع.",
    ),
  ),
  f(
    "who-pays-damage",
    "insurance",
    l("Qui paie en cas de dommage ?", "Who pays if the car is damaged?", "من يدفع في حال تضرر السيارة؟"),
    l(
      "Cela dépend des garanties du contrat et de la franchise. Sans constat ou rapport de police, l'assurance peut ne pas intervenir. Les conditions exactes de l'agence sont à confirmer.",
      "It depends on the cover in the contract and on the excess. Without a joint report or police report the insurance may not apply. The agency's exact conditions are to be confirmed.",
      "يتوقف ذلك على ضمانات العقد ومبلغ التحمّل. دون محضر ودّي أو محضر شرطة قد لا يتدخل التأمين. الشروط الدقيقة للوكالة تحتاج إلى تأكيد.",
    ),
  ),
  f(
    "which-cars",
    "vehicles",
    l("Quels véhicules proposez-vous ?", "Which vehicles do you offer?", "ما هي السيارات المتوفرة لديكم؟"),
    l(
      "L'agence a annoncé publiquement : Kia Rio, Hyundai i20, Renault Clio, Kia Picanto, Volkswagen Virtus et Suzuki Swift. La disponibilité de chaque modèle à vos dates est confirmée par l'agence.",
      "The agency has publicly advertised: Kia Rio, Hyundai i20, Renault Clio, Kia Picanto, Volkswagen Virtus and Suzuki Swift. Availability of each model on your dates is confirmed by the agency.",
      "أعلنت الوكالة علناً عن: كيا ريو، هيونداي i20، رينو كليو، كيا بيكانتو، فولكسفاغن فيرتوس وسوزوكي سويفت. توفر كل طراز في تواريخك تؤكده الوكالة.",
    ),
  ),
  f(
    "automatic",
    "vehicles",
    l("Avez-vous des voitures automatiques ?", "Do you have automatic cars?", "هل لديكم سيارات أوتوماتيكية؟"),
    l(
      "Oui. L'agence annonce la Kia Picanto en boîte automatique et manuelle, et la Suzuki Swift en boîte automatique. Pour les autres modèles, la transmission est à confirmer.",
      "Yes. The agency advertises the Kia Picanto with automatic and manual gearboxes, and the Suzuki Swift as an automatic. For the other models the gearbox is to be confirmed.",
      "نعم. تعلن الوكالة عن كيا بيكانتو بناقل أوتوماتيكي ويدوي، وعن سوزوكي سويفت بناقل أوتوماتيكي. بالنسبة لبقية الطرازات، نوع الناقل يحتاج إلى تأكيد.",
    ),
  ),
  f(
    "exact-model",
    "vehicles",
    l("Aurai-je exactement le modèle demandé ?", "Will I get the exact model I ask for?", "هل سأحصل على الطراز الذي طلبته بالضبط؟"),
    l(
      "Indiquez le modèle souhaité dans votre demande. L'agence vous confirme s'il est disponible à vos dates ou vous propose une alternative ; rien n'est attribué sans votre accord.",
      "State the model you want in your enquiry. The agency confirms whether it is available on your dates or suggests an alternative; nothing is assigned without your agreement.",
      "اذكر الطراز المطلوب في طلبك. تؤكد لك الوكالة إن كان متوفراً في تواريخك أو تقترح بديلاً؛ لا يُخصَّص شيء دون موافقتك.",
    ),
  ),
  f(
    "airport-pickup",
    "airport",
    l("Puis-je récupérer la voiture à l'aéroport de Tunis-Carthage ?", "Can I collect the car at Tunis-Carthage Airport?", "هل يمكنني استلام السيارة في مطار تونس قرطاج؟"),
    l(
      "L'agence annonce la location à l'aéroport de Tunis-Carthage. Envoyez la date, l'heure d'arrivée et le numéro de vol ; le point de rencontre et les frais éventuels vous sont précisés à la confirmation.",
      "The agency advertises rental at Tunis-Carthage Airport. Send the date, arrival time and flight number; the meeting point and any fees are specified when it confirms.",
      "تعلن الوكالة عن الكراء في مطار تونس قرطاج. أرسل التاريخ ووقت الوصول ورقم الرحلة؛ تُحدَّد نقطة اللقاء والرسوم المحتملة عند التأكيد.",
    ),
  ),
  f(
    "other-airports",
    "airport",
    l("Et pour les aéroports de Monastir et d'Enfidha ?", "What about Monastir and Enfidha airports?", "وماذا عن مطاري المنستير والنفيضة؟"),
    l(
      "L'agence a annoncé des transferts depuis et vers les aéroports de Tunis-Carthage, Monastir et Enfidha. Décrivez votre trajet dans la demande aéroport : les modalités et le prix sont confirmés au cas par cas.",
      "The agency has advertised transfers to and from Tunis-Carthage, Monastir and Enfidha airports. Describe your trip in the airport enquiry: arrangements and price are confirmed case by case.",
      "أعلنت الوكالة عن خدمات نقل من وإلى مطارات تونس قرطاج والمنستير والنفيضة. صِف رحلتك في طلب المطار: تُؤكَّد الترتيبات والسعر حسب كل حالة.",
    ),
  ),
  f(
    "flight-delay",
    "airport",
    l("Que se passe-t-il si mon vol a du retard ?", "What if my flight is delayed?", "ماذا لو تأخرت رحلتي؟"),
    l(
      "Prévenez l'agence par WhatsApp dès que le retard est connu, en rappelant votre numéro de vol. La marche à suivre en cas de retard important est à confirmer avec l'agence lors de la réservation.",
      "Tell the agency by WhatsApp as soon as you know about the delay, quoting your flight number. What happens in case of a long delay should be confirmed with the agency when booking.",
      "أعلم الوكالة عبر واتساب فور علمك بالتأخير مع ذكر رقم رحلتك. الإجراء في حال تأخير طويل يُؤكَّد مع الوكالة عند الحجز.",
    ),
  ),
  f(
    "delivery",
    "delivery",
    l("Livrez-vous la voiture à mon adresse ?", "Do you deliver the car to my address?", "هل توصلون السيارة إلى عنواني؟"),
    l(
      "L'agence annonce la livraison à l'endroit demandé en Tunisie. Indiquez l'adresse ou la ville dans la demande de livraison : la faisabilité et les frais éventuels vous sont confirmés.",
      "The agency advertises delivery to the place you request in Tunisia. Give the address or town in the delivery enquiry: feasibility and any fees are confirmed to you.",
      "تعلن الوكالة عن التوصيل إلى المكان المطلوب في تونس. اذكر العنوان أو المدينة في طلب التوصيل: تُؤكَّد لك الإمكانية والرسوم المحتملة.",
    ),
  ),
  f(
    "where-agency",
    "delivery",
    l("Où se trouve l'agence ?", "Where is the agency?", "أين تقع الوكالة؟"),
    l(
      "Au 120 Rue Othmane Allouche, 7000 Bizerte. Appelez avant de vous déplacer pour convenir d'un horaire.",
      "At 120 Rue Othmane Allouche, 7000 Bizerte. Call before you come to agree a time.",
      "في 120 نهج عثمان علوش، 7000 بنزرت. اتصل قبل المجيء للاتفاق على موعد.",
    ),
  ),
  f(
    "one-way",
    "delivery",
    l("Puis-je rendre la voiture dans une autre ville ?", "Can I return the car in a different city?", "هل يمكنني إرجاع السيارة في مدينة أخرى؟"),
    l(
      "Indiquez un lieu de retour différent dans le formulaire. L'agence vous dira si c'est possible et à quelles conditions.",
      "Enter a different return location in the form. The agency will tell you whether it is possible and on what terms.",
      "أدخل مكان إرجاع مختلفاً في النموذج. ستخبرك الوكالة إن كان ذلك ممكناً وبأي شروط.",
    ),
  ),
  f(
    "payment-methods",
    "payment",
    l("Quels moyens de paiement acceptez-vous ?", "Which payment methods do you accept?", "ما هي وسائل الدفع المقبولة؟"),
    l(
      "Les moyens de paiement acceptés ne sont pas publiés par l'agence. Demandez-les avec votre devis, en particulier si vous souhaitez payer par carte ou depuis l'étranger.",
      "The accepted payment methods are not published by the agency. Ask for them with your quote, especially if you want to pay by card or from abroad.",
      "وسائل الدفع المقبولة غير منشورة من قبل الوكالة. اسأل عنها مع عرض السعر، خاصة إذا أردت الدفع بالبطاقة أو من الخارج.",
    ),
  ),
  f(
    "pay-online",
    "payment",
    l("Dois-je payer en ligne sur ce site ?", "Do I pay online on this website?", "هل أدفع عبر هذا الموقع؟"),
    l(
      "Non. Ce site ne prend aucun paiement et ne demande aucune coordonnée bancaire. Tout règlement se fait directement avec l'agence.",
      "No. This website takes no payment and asks for no bank details. All payment is made directly with the agency.",
      "لا. هذا الموقع لا يستخلص أي مبلغ ولا يطلب أي بيانات بنكية. كل دفع يتم مباشرة مع الوكالة.",
    ),
  ),
  f(
    "breakdown",
    "incidents",
    l("Que faire en cas de panne ?", "What should I do if the car breaks down?", "ماذا أفعل في حال عطب؟"),
    l(
      "Arrêtez-vous en lieu sûr, allumez les feux de détresse et appelez l'agence au +216 21 219 565 avant toute réparation. Les modalités d'assistance sont à confirmer à la prise en charge.",
      "Stop somewhere safe, switch on the hazard lights and call the agency on +216 21 219 565 before any repair. Assistance arrangements should be confirmed at pickup.",
      "توقف في مكان آمن، شغّل أضواء الطوارئ واتصل بالوكالة على ‎+216 21 219 565 قبل أي إصلاح. ترتيبات المساعدة تُؤكَّد عند الاستلام.",
    ),
  ),
  f(
    "accident",
    "incidents",
    l("Que faire en cas d'accident ?", "What should I do after an accident?", "ماذا أفعل في حال حادث؟"),
    l(
      "Sécurisez les lieux et appelez les secours si nécessaire (police 197, protection civile 198, SAMU 190). Remplissez un constat amiable ou faites établir un rapport de police, prenez des photos et prévenez l'agence sans attendre.",
      "Secure the scene and call the emergency services if needed (police 197, civil protection 198, ambulance 190). Complete a joint report or obtain a police report, take photos and tell the agency straight away.",
      "أمّن المكان واتصل بالنجدة عند الحاجة (الشرطة 197، الحماية المدنية 198، الإسعاف 190). حرّر محضراً ودّياً أو اطلب محضر شرطة، التقط صوراً وأعلم الوكالة دون انتظار.",
    ),
  ),
  f(
    "extend",
    "extensions",
    l("Puis-je prolonger ma location ?", "Can I extend my rental?", "هل يمكنني تمديد الكراء؟"),
    l(
      "Contactez l'agence avant la date de retour prévue. La prolongation dépend de la disponibilité du véhicule et doit être acceptée par l'agence ; ne gardez pas la voiture au-delà du contrat sans accord.",
      "Contact the agency before the planned return date. An extension depends on the vehicle's availability and must be accepted by the agency; do not keep the car beyond the contract without agreement.",
      "اتصل بالوكالة قبل تاريخ الإرجاع المقرر. يتوقف التمديد على توفر السيارة ويجب أن توافق عليه الوكالة؛ لا تحتفظ بالسيارة بعد انتهاء العقد دون موافقة.",
    ),
  ),
  f(
    "long-term",
    "extensions",
    l("Proposez-vous la location longue durée ?", "Do you offer long-term rental?", "هل توفرون الكراء لمدة طويلة؟"),
    l(
      "L'agence annonce des tarifs avantageux pour les locations de longue durée. Utilisez la demande longue durée en précisant la période : une offre à la semaine ou au mois vous sera proposée.",
      "The agency advertises attractive rates for long rentals. Use the long-term enquiry and state the period: a weekly or monthly offer will be proposed.",
      "تعلن الوكالة عن أسعار مناسبة للكراء لمدة طويلة. استعمل طلب المدة الطويلة مع تحديد الفترة: سيُقترح عليك عرض أسبوعي أو شهري.",
    ),
  ),
  f(
    "cancel",
    "returns",
    l("Puis-je annuler ou modifier ma réservation ?", "Can I cancel or change my booking?", "هل يمكنني إلغاء حجزي أو تعديله؟"),
    l(
      "Prévenez l'agence dès que possible par téléphone ou WhatsApp. Les conditions d'annulation et de modification ne sont pas publiées : demandez-les au moment de la confirmation.",
      "Tell the agency as soon as possible by phone or WhatsApp. Cancellation and change conditions are not published: ask for them when your booking is confirmed.",
      "أعلم الوكالة في أقرب وقت عبر الهاتف أو واتساب. شروط الإلغاء والتعديل غير منشورة: اسأل عنها عند تأكيد الحجز.",
    ),
  ),
  f(
    "late-return",
    "returns",
    l("Que se passe-t-il si je rends la voiture en retard ?", "What if I return the car late?", "ماذا لو أرجعت السيارة متأخراً؟"),
    l(
      "Appelez l'agence dès que vous savez que vous serez en retard. Les frais éventuels de retard sont à confirmer avec l'agence.",
      "Call the agency as soon as you know you will be late. Any late fees are to be confirmed with the agency.",
      "اتصل بالوكالة فور علمك بأنك ستتأخر. رسوم التأخير المحتملة تُؤكَّد مع الوكالة.",
    ),
  ),
];
