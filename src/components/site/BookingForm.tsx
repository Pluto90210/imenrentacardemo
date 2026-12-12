import { useState, type FormEvent } from "react";
import { ShieldCheck } from "lucide-react";
import { useLang, type L } from "@/i18n";
import { ui } from "@/i18n/ui";
import { vehicles, vehicleName } from "@/content/vehicles";
import { buildBookingMessage, rentalDays, validateBooking, whatsappUrl, type BookingData, type BookingError } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { useBooking, type BookingState, type LocationKey } from "./BookingContext";
import { Field, controlClass } from "./Field";
import { WhatsAppIcon } from "./icons";

const locationLabel: Record<LocationKey, L> = {
  bizerte: ui.booking.locBizerte,
  "tunis-airport": ui.booking.locTunisAirport,
  other: ui.booking.locOther,
};

const errorText: Record<BookingError, L> = {
  required: ui.booking.errRequired,
  phone: ui.booking.errPhone,
  returnBeforePickup: ui.booking.errReturn,
};

export function toBookingData(s: BookingState, t: (v: L) => string): BookingData {
  const place = (key: LocationKey, other: string) => (key === "other" ? other.trim() || t(ui.booking.locOther) : t(locationLabel[key]));
  const pickupLocation = place(s.pickupKey, s.pickupOther);
  return {
    name: s.name,
    phone: s.phone,
    vehicle: s.vehicle,
    category: s.category ? t(ui.catOne[s.category]) : "",
    transmission: s.transmission ? t(ui.cat[s.transmission]) : "",
    pickupLocation,
    returnLocation: s.returnKey === "same" ? pickupLocation : place(s.returnKey, s.returnOther),
    pickupDate: s.pickupDate,
    pickupTime: s.pickupTime,
    returnDate: s.returnDate,
    returnTime: s.returnTime,
    notes: s.notes,
  };
}

export function BookingForm({ className, id }: { className?: string; id?: string }) {
  const { t, lang } = useLang();
  const { state, set } = useBooking();
  const [submitted, setSubmitted] = useState(false);

  const data = toBookingData(state, t);
  const errors = submitted ? validateBooking(data) : {};
  const days = rentalDays(data);
  const err = (key: keyof typeof errors) => {
    const code = errors[key];
    return code ? t(errorText[code]) : undefined;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(validateBooking(data)).length > 0) return;
    window.open(whatsappUrl(buildBookingMessage(data, lang)), "_blank", "noopener,noreferrer");
  };

  const locations: LocationKey[] = ["bizerte", "tunis-airport", "other"];

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      noValidate
      aria-label={t(ui.booking.title)}
      className={cn("rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-lift md:p-7", className)}
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <h2 className="font-display text-xl font-bold md:text-2xl">{t(ui.booking.title)}</h2>
        <p className="text-sm text-muted-foreground">{t(ui.booking.subtitle)}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Field label={t(ui.booking.pickupLocation)}>
          <select className={controlClass} value={state.pickupKey} onChange={(e) => set("pickupKey", e.target.value as LocationKey)}>
            {locations.map((k) => (
              <option key={k} value={k}>
                {t(locationLabel[k])}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t(ui.booking.pickupDate)} error={err("pickupDate")}>
          <input
            type="date"
            className={controlClass}
            value={state.pickupDate}
            aria-invalid={Boolean(errors.pickupDate)}
            onChange={(e) => set("pickupDate", e.target.value)}
          />
        </Field>
        <Field label={t(ui.booking.pickupTimeFull)}>
          <input type="time" className={controlClass} value={state.pickupTime} onChange={(e) => set("pickupTime", e.target.value)} />
        </Field>
        <Field label={t(ui.booking.vehicle)}>
          <select className={controlClass} value={state.vehicle} onChange={(e) => set("vehicle", e.target.value)}>
            <option value="">{t(ui.booking.any)}</option>
            {vehicles.map((v) => (
              <option key={v.slug} value={vehicleName(v)}>
                {vehicleName(v)}
              </option>
            ))}
          </select>
        </Field>

        {state.pickupKey === "other" ? (
          <Field label={`${t(ui.booking.pickupLocation)} — ${t(ui.booking.otherLabel)}`} className="sm:col-span-2 lg:col-span-4">
            <input
              className={controlClass}
              value={state.pickupOther}
              placeholder={t(ui.booking.otherPlaceholder)}
              onChange={(e) => set("pickupOther", e.target.value)}
            />
          </Field>
        ) : null}

        <Field label={t(ui.booking.returnLocation)}>
          <select className={controlClass} value={state.returnKey} onChange={(e) => set("returnKey", e.target.value as BookingState["returnKey"])}>
            <option value="same">{t(ui.booking.sameAsPickup)}</option>
            {locations.map((k) => (
              <option key={k} value={k}>
                {t(locationLabel[k])}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t(ui.booking.returnDate)} error={err("returnDate")}>
          <input
            type="date"
            className={controlClass}
            value={state.returnDate}
            min={state.pickupDate || undefined}
            aria-invalid={Boolean(errors.returnDate)}
            onChange={(e) => set("returnDate", e.target.value)}
          />
        </Field>
        <Field label={t(ui.booking.returnTime)}>
          <input type="time" className={controlClass} value={state.returnTime} onChange={(e) => set("returnTime", e.target.value)} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t(ui.booking.category)}>
            <select className={controlClass} value={state.category} onChange={(e) => set("category", e.target.value as BookingState["category"])}>
              <option value="">{t(ui.booking.any)}</option>
              <option value="city">{t(ui.catOne.city)}</option>
              <option value="compact">{t(ui.catOne.compact)}</option>
              <option value="sedan">{t(ui.catOne.sedan)}</option>
            </select>
          </Field>
          <Field label={t(ui.booking.transmission)}>
            <select
              className={controlClass}
              value={state.transmission}
              onChange={(e) => set("transmission", e.target.value as BookingState["transmission"])}
            >
              <option value="">{t(ui.booking.any)}</option>
              <option value="auto">{t(ui.cat.auto)}</option>
              <option value="manual">{t(ui.cat.manual)}</option>
            </select>
          </Field>
        </div>

        {state.returnKey === "other" ? (
          <Field label={`${t(ui.booking.returnLocation)} — ${t(ui.booking.otherLabel)}`} className="sm:col-span-2 lg:col-span-4">
            <input
              className={controlClass}
              value={state.returnOther}
              placeholder={t(ui.booking.otherPlaceholder)}
              onChange={(e) => set("returnOther", e.target.value)}
            />
          </Field>
        ) : null}

        <Field label={t(ui.booking.name)} error={err("name")}>
          <input
            className={controlClass}
            value={state.name}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            onChange={(e) => set("name", e.target.value)}
          />
        </Field>
        <Field label={t(ui.booking.phone)} error={err("phone")}>
          <input
            type="tel"
            dir="ltr"
            className={cn(controlClass, "rtl:text-right")}
            value={state.phone}
            autoComplete="tel"
            placeholder="+216"
            aria-invalid={Boolean(errors.phone)}
            onChange={(e) => set("phone", e.target.value)}
          />
        </Field>
        <Field label={t(ui.booking.notes)} className="sm:col-span-2">
          <input
            className={controlClass}
            value={state.notes}
            placeholder={t(ui.booking.notesPlaceholder)}
            onChange={(e) => set("notes", e.target.value)}
          />
        </Field>
      </div>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="flex max-w-xl items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            {days > 0 ? (
              <strong className="font-semibold text-foreground">
                {days} {t(ui.booking.days)} ·{" "}
              </strong>
            ) : null}
            {t(ui.booking.disclaimer)}
          </span>
        </p>
        <button
          type="submit"
          className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 text-sm font-bold text-whatsapp-foreground shadow-card transition hover:brightness-110 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-whatsapp/40"
        >
          <WhatsAppIcon className="size-5" />
          {t(ui.booking.submit)}
        </button>
      </div>
    </form>
  );
}
