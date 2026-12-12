import { useState, type FormEvent } from "react";
import { useLang } from "@/i18n";
import { ui } from "@/i18n/ui";
import { buildEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Field, controlClass } from "./Field";
import { WhatsAppIcon } from "./icons";

export type EnquiryFormKind = "airport" | "delivery" | "longterm" | "contact";

type Values = Record<string, string>;

/** Small WhatsApp enquiry forms; each kind sends its own labelled message. */
export function EnquiryForm({ kind, className, defaultAirport }: { kind: EnquiryFormKind; className?: string; defaultAirport?: string }) {
  const { t, lang } = useLang();
  const e = ui.enquiry;
  const [v, setV] = useState<Values>({ airport: defaultAirport ?? "tunis", need: "rental" });
  const [submitted, setSubmitted] = useState(false);
  const val = (k: string) => v[k] ?? "";
  const bind = (k: string) => ({ value: val(k), onChange: (ev: { target: { value: string } }) => setV((s) => ({ ...s, [k]: ev.target.value })) });

  const title = { airport: e.airportTitle, delivery: e.deliveryTitle, longterm: e.longTitle, contact: e.contactTitle }[kind];
  const mainKey = { airport: "arrival", delivery: "place", longterm: "duration", contact: "message" }[kind];
  const missingName = submitted && !val("name").trim();
  const missingMain = submitted && !val(mainKey).trim();
  const required = t(ui.booking.errRequired);

  const airports = { tunis: t(e.tunis), monastir: t(e.monastir), enfidha: t(e.enfidha) } as Record<string, string>;

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    setSubmitted(true);
    if (!val("name").trim() || !val(mainKey).trim()) return;
    const name: [string, string] = [t(ui.booking.name), val("name")];
    let subject: string;
    let fields: [string, string][];
    if (kind === "airport") {
      subject = t(e.airportSubject);
      fields = [
        name,
        [t(e.airport), airports[val("airport")] ?? ""],
        [t(e.need), val("need") === "transfer" ? t(e.needTransfer) : t(e.needRental)],
        [t(e.arrival), val("arrival").replace("T", " ")],
        [t(e.flight), val("flight")],
        [t(ui.booking.notes), val("notes")],
      ];
    } else if (kind === "delivery") {
      subject = t(e.deliverySubject);
      fields = [name, [t(e.deliveryPlace), val("place")], [t(e.deliveryDate), val("date")], [t(ui.booking.notes), val("notes")]];
    } else if (kind === "longterm") {
      subject = t(e.longSubject);
      fields = [name, [t(e.duration), val("duration")], [t(e.startDate), val("date")], [t(ui.booking.vehicle), val("notes")]];
    } else {
      subject = t(e.contactSubject);
      fields = [name, [t(e.message), val("message")]];
    }
    window.open(whatsappUrl(buildEnquiryMessage(subject, fields, lang)), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label={t(title)}
      className={cn("rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-card md:p-6", className)}
    >
      <h3 className="font-display text-lg font-bold">{t(title)}</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label={t(ui.booking.name)} error={missingName ? required : undefined} className={kind === "contact" ? "sm:col-span-2" : ""}>
          <input className={controlClass} autoComplete="name" aria-invalid={missingName} {...bind("name")} />
        </Field>

        {kind === "airport" ? (
          <>
            <Field label={t(e.airport)}>
              <select className={controlClass} {...bind("airport")}>
                {Object.entries(airports).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t(e.need)}>
              <select className={controlClass} {...bind("need")}>
                <option value="rental">{t(e.needRental)}</option>
                <option value="transfer">{t(e.needTransfer)}</option>
              </select>
            </Field>
            <Field label={t(e.arrival)} error={missingMain ? required : undefined}>
              <input type="datetime-local" className={controlClass} aria-invalid={missingMain} {...bind("arrival")} />
            </Field>
            <Field label={t(e.flight)}>
              <input className={controlClass} dir="ltr" placeholder="TU 000" {...bind("flight")} />
            </Field>
            <Field label={t(ui.booking.notes)}>
              <input className={controlClass} {...bind("notes")} />
            </Field>
          </>
        ) : null}

        {kind === "delivery" ? (
          <>
            <Field label={t(e.deliveryPlace)} error={missingMain ? required : undefined}>
              <input className={controlClass} placeholder={t(ui.booking.otherPlaceholder)} aria-invalid={missingMain} {...bind("place")} />
            </Field>
            <Field label={t(e.deliveryDate)}>
              <input type="date" className={controlClass} {...bind("date")} />
            </Field>
            <Field label={t(ui.booking.notes)}>
              <input className={controlClass} {...bind("notes")} />
            </Field>
          </>
        ) : null}

        {kind === "longterm" ? (
          <>
            <Field label={t(e.duration)} error={missingMain ? required : undefined}>
              <input className={controlClass} placeholder={t(e.durationPlaceholder)} aria-invalid={missingMain} {...bind("duration")} />
            </Field>
            <Field label={t(e.startDate)}>
              <input type="date" className={controlClass} {...bind("date")} />
            </Field>
            <Field label={t(ui.booking.vehicle)}>
              <input className={controlClass} placeholder={t(ui.booking.any)} {...bind("notes")} />
            </Field>
          </>
        ) : null}

        {kind === "contact" ? (
          <Field label={t(e.message)} error={missingMain ? required : undefined} className="sm:col-span-2">
            <textarea
              rows={4}
              className={cn(controlClass, "h-auto py-2.5")}
              aria-invalid={missingMain}
              {...bind("message")}
            />
          </Field>
        ) : null}
      </div>
      <button
        type="submit"
        className="mt-5 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-bold text-whatsapp-foreground transition hover:brightness-110 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-whatsapp/40"
      >
        <WhatsAppIcon className="size-4" />
        {t(e.send)}
      </button>
    </form>
  );
}
