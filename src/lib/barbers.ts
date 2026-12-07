// Berberler ve randevu saatleri. Hem sunucu hem tarayıcı tarafında kullanılır;
// buraya sır veya telefon numarası koyma (bildirim numaraları src/lib/sms.ts
// içinde, sunucu .env'inden okunur).
//
// Saatler sunucunun yerel saat dilimine göredir (TZ=Europe/Istanbul).
// close: randevu bu saatten sonra bitmemeli.

export const BARBERS = [
  { id: "eren", name: "Eren Malçok", open: "10:00", close: "20:00" },
  {
    id: "ogulcan",
    name: process.env.NEXT_PUBLIC_BARBER_NAME || "Oğulcan Ateş",
    open: "20:00",
    close: "23:30",
  },
] as const;

export type Barber = (typeof BARBERS)[number];
export type BarberId = Barber["id"];

// Berber alanı olmadan gelen eski istekler ve eski randevular bu berbere aittir.
export const DEFAULT_BARBER: BarberId = "ogulcan";

// Dükkânın genel açılış/kapanışı: en erken açılan ve en geç kapanan berber
export const SHOP_OPEN = BARBERS.map((b) => b.open).sort()[0];
export const SHOP_CLOSE = BARBERS.map((b) => b.close).sort().reverse()[0];

// İstemciden gelen değeri sabit listeye göre doğrular (INP-01); geçersizse null.
export function parseBarberId(value: unknown): BarberId | null {
  if (typeof value !== "string") return null;
  return BARBERS.some((b) => b.id === value) ? (value as BarberId) : null;
}

export function getBarber(id: string): Barber | undefined {
  return BARBERS.find((b) => b.id === id);
}

export function barberName(id: string): string {
  return getBarber(id)?.name ?? id;
}
