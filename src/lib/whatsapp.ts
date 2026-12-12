import type { Lang } from "@/i18n";
import { site } from "@/content/site";

export type BookingData = {
  name: string;
  phone: string;
  vehicle: string;
  category: string;
  transmission: string;
  pickupLocation: string;
  returnLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  notes: string;
};

export const emptyBooking: BookingData = {
  name: "",
  phone: "",
  vehicle: "",
  category: "",
  transmission: "",
  pickupLocation: "",
  returnLocation: "",
  pickupDate: "",
  pickupTime: "10:00",
  returnDate: "",
  returnTime: "10:00",
  notes: "",
};

export type BookingField = "name" | "phone" | "pickupDate" | "returnDate";
export type BookingError = "required" | "phone" | "returnBeforePickup";

/** Rules for a booking enquiry: name, phone and both dates are required; return must be after pickup. */
export function validateBooking(d: BookingData): Partial<Record<BookingField, BookingError>> {
  const errors: Partial<Record<BookingField, BookingError>> = {};
  if (!d.name.trim()) errors.name = "required";
  if (!d.phone.trim()) errors.phone = "required";
  else if (d.phone.replace(/\D/g, "").length < 8) errors.phone = "phone";
  if (!d.pickupDate) errors.pickupDate = "required";
  if (!d.returnDate) errors.returnDate = "required";
  if (d.pickupDate && d.returnDate) {
    const start = new Date(`${d.pickupDate}T${d.pickupTime || "00:00"}`);
    const end = new Date(`${d.returnDate}T${d.returnTime || "00:00"}`);
    if (end.getTime() <= start.getTime()) errors.returnDate = "returnBeforePickup";
  }
  return errors;
}

/** Whole rental days between pickup and return, rounded up; 0 when dates are missing or invalid. */
export function rentalDays(d: Pick<BookingData, "pickupDate" | "pickupTime" | "returnDate" | "returnTime">): number {
  if (!d.pickupDate || !d.returnDate) return 0;
  const start = new Date(`${d.pickupDate}T${d.pickupTime || "00:00"}`).getTime();
  const end = new Date(`${d.returnDate}T${d.returnTime || "00:00"}`).getTime();
  if (!(end > start)) return 0;
  return Math.ceil((end - start) / 86_400_000);
}

const labels = {
  fr: {
    hello: "Bonjour IMEN RENT A CAR,",
    intro: "Je souhaite demander une réservation.",
    name: "Nom",
    phone: "Téléphone",
    vehicle: "Véhicule souhaité",
    category: "Catégorie",
    transmission: "Transmission",
    pickupDate: "Date de prise en charge",
    time: "Heure",
    pickupLocation: "Lieu de prise en charge",
    returnDate: "Date de retour",
    returnLocation: "Lieu de retour",
    duration: "Durée",
    days: "jour(s)",
    notes: "Informations supplémentaires",
    any: "Sans préférence",
    outro: "Merci de me confirmer la disponibilité et le prix.",
  },
  en: {
    hello: "Hello IMEN RENT A CAR,",
    intro: "I would like to request a booking.",
    name: "Name",
    phone: "Phone",
    vehicle: "Preferred vehicle",
    category: "Category",
    transmission: "Transmission",
    pickupDate: "Pickup date",
    time: "Time",
    pickupLocation: "Pickup location",
    returnDate: "Return date",
    returnLocation: "Return location",
    duration: "Duration",
    days: "day(s)",
    notes: "Additional information",
    any: "No preference",
    outro: "Please confirm availability and price.",
  },
  ar: {
    hello: "مرحباً IMEN RENT A CAR،",
    intro: "أرغب في طلب حجز سيارة.",
    name: "الاسم",
    phone: "الهاتف",
    vehicle: "السيارة المطلوبة",
    category: "الفئة",
    transmission: "ناقل الحركة",
    pickupDate: "تاريخ الاستلام",
    time: "الساعة",
    pickupLocation: "مكان الاستلام",
    returnDate: "تاريخ الإرجاع",
    returnLocation: "مكان الإرجاع",
    duration: "المدة",
    days: "يوم",
    notes: "معلومات إضافية",
    any: "بدون تفضيل",
    outro: "الرجاء تأكيد التوفر والسعر.",
  },
} as const;

export function buildBookingMessage(d: BookingData, lang: Lang): string {
  const t = labels[lang];
  const days = rentalDays(d);
  const lines = [
    t.hello,
    "",
    t.intro,
    "",
    `${t.name}: ${d.name.trim()}`,
    `${t.phone}: ${d.phone.trim()}`,
    `${t.vehicle}: ${d.vehicle || t.any}`,
    `${t.category}: ${d.category || t.any}`,
    `${t.transmission}: ${d.transmission || t.any}`,
    `${t.pickupDate}: ${d.pickupDate}`,
    `${t.time}: ${d.pickupTime}`,
    `${t.pickupLocation}: ${d.pickupLocation}`,
    `${t.returnDate}: ${d.returnDate}`,
    `${t.time}: ${d.returnTime}`,
    `${t.returnLocation}: ${d.returnLocation || d.pickupLocation}`,
    `${t.duration}: ${days > 0 ? `${days} ${t.days}` : "-"}`,
    `${t.notes}: ${d.notes.trim() || "-"}`,
    "",
    t.outro,
  ];
  return lines.join("\n");
}

/** Generic enquiry (vehicle, airport, long-term, delivery, contact): greeting, subject, labelled lines, closing. */
export function buildEnquiryMessage(subject: string, fields: [label: string, value: string][], lang: Lang): string {
  const t = labels[lang];
  const body = fields.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
  return [t.hello, "", subject, ...(body.length ? ["", ...body] : []), "", t.outro].join("\n");
}

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
