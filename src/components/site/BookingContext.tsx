import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { emptyBooking, type BookingData } from "@/lib/whatsapp";

/** Location choice kept as a key so it re-translates when the language changes. */
export type LocationKey = "bizerte" | "tunis-airport" | "other";

export type BookingState = Omit<BookingData, "pickupLocation" | "returnLocation" | "category" | "transmission"> & {
  pickupKey: LocationKey;
  pickupOther: string;
  returnKey: LocationKey | "same";
  returnOther: string;
  category: "" | "city" | "compact" | "sedan";
  transmission: "" | "auto" | "manual";
};

const initial: BookingState = {
  ...emptyBooking,
  pickupKey: "bizerte",
  pickupOther: "",
  returnKey: "same",
  returnOther: "",
  category: "",
  transmission: "",
};

type Ctx = { state: BookingState; set: <K extends keyof BookingState>(key: K, value: BookingState[K]) => void };

const BookingContext = createContext<Ctx | null>(null);

/** Holds the enquiry the visitor is typing so it survives page and language changes. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingState>(initial);
  const set = useCallback<Ctx["set"]>((key, value) => setState((s) => ({ ...s, [key]: value })), []);
  const value = useMemo(() => ({ state, set }), [state, set]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): Ctx {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
