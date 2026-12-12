/*
 * INTERNAL — never rendered to visitors.
 * Business information the agency owner still has to confirm. When an item is confirmed,
 * put the value in the content file named in `where` and set `confirmed: true`.
 */
export type RegisterItem = { id: number; item: string; where: string; confirmed: boolean; note?: string };

export const ownerRegister: RegisterItem[] = [
  { id: 1, item: "Current vehicle inventory", where: "src/content/vehicles.ts", confirmed: false },
  { id: 2, item: "Exact model years and trims", where: "vehicles.ts → modelYear, generation, engine, fuel", confirmed: false },
  { id: 3, item: "Vehicle photographs (exterior, interior, boot)", where: "vehicles.ts → images", confirmed: false },
  { id: 4, item: "Current daily prices", where: "vehicles.ts → pricing.daily", confirmed: false },
  { id: 5, item: "Weekly prices", where: "vehicles.ts → pricing.weekly", confirmed: false },
  { id: 6, item: "Monthly prices", where: "vehicles.ts → pricing.monthly", confirmed: false },
  { id: 7, item: "Current security deposit", where: "vehicles.ts → pricing.deposit; guide.ts → deposit", confirmed: false, note: "1,000 TND advertised in April 2025 — historical only" },
  { id: 8, item: "Minimum driver age", where: "guide.ts → driver", confirmed: false },
  { id: 9, item: "Minimum licence age", where: "guide.ts → driver", confirmed: false },
  { id: 10, item: "Accepted licences (foreign, international permit)", where: "guide.ts → driver", confirmed: false },
  { id: 11, item: "Required documents", where: "guide.ts → documents", confirmed: false },
  { id: 12, item: "Insurance coverage", where: "guide.ts → insurance", confirmed: false, note: "\"Assurance incluse\" appears on the i20 promotional visual" },
  { id: 13, item: "Excess / deductible", where: "guide.ts → insurance", confirmed: false },
  { id: 14, item: "Mileage allowance", where: "guide.ts → mileage", confirmed: false, note: "\"Kilométrage flexible\" appears on the i20 promotional visual" },
  { id: 15, item: "Fuel policy", where: "guide.ts → mileage", confirmed: false },
  { id: 16, item: "Payment methods", where: "guide.ts → payment", confirmed: false },
  { id: 17, item: "Cancellation policy", where: "guide.ts → booking; faq.ts → returns", confirmed: false },
  { id: 18, item: "Late return fees", where: "guide.ts → return", confirmed: false },
  { id: 19, item: "Additional driver policy", where: "guide.ts → driver", confirmed: false },
  { id: 20, item: "Airport delivery fees", where: "services.ts; guide.ts → airport", confirmed: false },
  { id: 21, item: "Hotel delivery fees", where: "guide.ts → pickup", confirmed: false },
  { id: 22, item: "Breakdown assistance", where: "guide.ts → incidents", confirmed: false },
  { id: 23, item: "Accident procedure", where: "guide.ts → incidents", confirmed: false },
  { id: 24, item: "Vehicle replacement policy", where: "guide.ts → incidents", confirmed: false },
  { id: 25, item: "Cross-governorate travel conditions", where: "guide.ts → driving", confirmed: false },
  { id: 26, item: "Cross-border restrictions", where: "guide.ts → driving", confirmed: false },
  { id: 27, item: "Child seat availability", where: "guide.ts → extras", confirmed: false },
  { id: 28, item: "Current business hours", where: "src/content/site.ts", confirmed: false },
  { id: 29, item: "Current 24/7 support availability", where: "site.ts; about page", confirmed: false },
  { id: 30, item: "Deposit refund conditions", where: "guide.ts → deposit", confirmed: false },
];
