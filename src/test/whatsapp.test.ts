import { describe, expect, it } from "vitest";
import { buildBookingMessage, emptyBooking, rentalDays, validateBooking, whatsappUrl } from "@/lib/whatsapp";

const filled = {
  ...emptyBooking,
  name: "Sami Ben Ali",
  phone: "+216 20 000 000",
  pickupLocation: "Bizerte",
  pickupDate: "2027-03-01",
  returnDate: "2027-03-04",
};

describe("booking enquiry rules", () => {
  it("requires name, phone and both dates", () => {
    expect(validateBooking(emptyBooking)).toEqual({
      name: "required",
      phone: "required",
      pickupDate: "required",
      returnDate: "required",
    });
  });

  it("rejects a return that is not after pickup", () => {
    expect(validateBooking({ ...filled, returnDate: "2027-03-01" })).toEqual({ returnDate: "returnBeforePickup" });
    expect(validateBooking(filled)).toEqual({});
  });

  it("counts rental days rounded up", () => {
    expect(rentalDays(filled)).toBe(3);
    expect(rentalDays({ ...filled, returnTime: "12:00" })).toBe(4);
  });
});

describe("WhatsApp enquiry", () => {
  it("goes to the agency number with an encoded message asking for confirmation", () => {
    const message = buildBookingMessage({ ...filled, vehicle: "Kia Picanto" }, "fr");
    expect(message).toContain("Véhicule souhaité: Kia Picanto");
    expect(message).toContain("Merci de me confirmer la disponibilité et le prix.");
    const url = whatsappUrl(message);
    expect(url.startsWith("https://wa.me/21621219565?text=")).toBe(true);
    expect(url).not.toContain(" ");
    expect(decodeURIComponent(url.split("?text=")[1] ?? "")).toBe(message);
  });
});
