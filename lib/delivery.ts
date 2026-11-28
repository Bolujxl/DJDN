/**
 * Where DJDN delivers in Lagos, and what each area costs. This is the one
 * place to change a price or add an area: checkout, the order summary and the
 * Customer care page all read from this list.
 *
 * Fees are written in naira here and turned into kobo (the catalogue's unit)
 * by `feeKobo`. Delivery times and a free-delivery threshold are not decided
 * yet, so nothing on the site claims either.
 *
 * Area names are Deji's list, spelled out in full where he used shorthand
 * (Vi, Mile2, VGC). Worth a quick check that these read the way he means.
 *
 * No React in this file, so server and client code can both import it.
 */
export type DeliveryZone = {
  area: string;
  /** Delivery fee in naira. */
  fee: number;
};

export const DELIVERY_ZONES: readonly DeliveryZone[] = [
  { area: "Abraham Adesanya", fee: 11_000 },
  { area: "Abule Egba", fee: 4_000 },
  { area: "Agege", fee: 4_000 },
  { area: "Ayobo", fee: 3_000 },
  { area: "Cele", fee: 4_000 },
  { area: "Egbeda", fee: 2_000 },
  { area: "Ikorodu", fee: 7_000 },
  { area: "Ikoyi", fee: 8_000 },
  { area: "Lagos Island", fee: 7_000 },
  { area: "Lekki", fee: 9_000 },
  { area: "Mile 2", fee: 6_000 },
  { area: "Ogba", fee: 4_000 },
  { area: "Oshodi", fee: 4_000 },
  { area: "VGC (Victoria Garden City)", fee: 11_000 },
  { area: "Victoria Island", fee: 8_000 },
  { area: "Yaba", fee: 5_000 },
];

/**
 * How delivery runs. Bolt delivers between 9am and 7pm, and an order placed
 * before 2pm can go out the same day. The wording is fixed text, not a live
 * clock: it can't know which time zone the shopper's device is in.
 */
export const DELIVERY_INFO = {
  courier: "Bolt",
  hours: "9am to 7pm",
  cutoff: "2pm",
} as const;

/**
 * Collecting an order instead of having it delivered. Free. `address` is left
 * empty until DJDN confirms where customers collect: while it is empty,
 * checkout says the address and time are sent once the order is ready, instead
 * of showing a made-up one. Fill it in as plain text, for example
 * "12 Example Street, Yaba, Lagos. Monday to Saturday, 10am to 6pm."
 */
export const PICKUP = {
  address: "" as string,
} as const;

/** The state every listed area is in. Shown in the address and saved with the order. */
export const DELIVERY_STATE = "Lagos";

/** The delivery fee for an area, in kobo, or null if it isn't one we deliver to. */
export function feeKobo(area: string): number | null {
  const zone = DELIVERY_ZONES.find((z) => z.area === area);
  return zone ? zone.fee * 100 : null;
}
