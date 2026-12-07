import { SHOP_CLOSE, SHOP_OPEN } from "@/lib/barbers";

// Dükkânın genel saatleri; berber bazında saatler src/lib/barbers.ts
export const SHOP_HOURS = `${SHOP_OPEN} — ${SHOP_CLOSE}`;

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_BARBER_NAME || "Oğulcan Ateş",
  brand: process.env.NEXT_PUBLIC_BARBER_BRAND || "OĞULCAN ATEŞ",
  tagline:
    process.env.NEXT_PUBLIC_BARBER_TAGLINE || "Barber's Club",
  phone: process.env.NEXT_PUBLIC_BARBER_PHONE || "0552 117 01 61",
  whatsapp: process.env.NEXT_PUBLIC_BARBER_WHATSAPP || "905521170161",
  instagram: process.env.NEXT_PUBLIC_BARBER_INSTAGRAM || "ogulcanatesofficial",
  address:
    process.env.NEXT_PUBLIC_BARBER_ADDRESS ||
    "Feyzullah Mah. 34843, Maltepe / İstanbul",
  mapUrl:
    process.env.NEXT_PUBLIC_BARBER_MAP ||
    "https://www.google.com/maps?q=Feyzullah+Mah.+Maltepe+%C4%B0stanbul&output=embed",
  workingHours: [
    { day: "Pazartesi", hours: SHOP_HOURS },
    { day: "Salı", hours: SHOP_HOURS },
    { day: "Çarşamba", hours: SHOP_HOURS },
    { day: "Perşembe", hours: SHOP_HOURS },
    { day: "Cuma", hours: SHOP_HOURS },
    { day: "Cumartesi", hours: SHOP_HOURS },
    { day: "Pazar", hours: "Kapalı", closed: true },
  ],
  stats: [
    { label: "Google Puanı", value: "5.0" },
    { label: "Google Yorumu", value: "25+" },
    { label: "Maltepe", value: "İstanbul" },
    { label: "Online Randevu", value: "7/24" },
  ],
  reviews: [
    {
      name: "Mehmet K.",
      service: "Anatomik Saç Kesimi",
      rating: 5,
      text: "Maltepe'de bu kalitede berber bulmak zor. Oğulcan usta yüz şeklime göre kesim önerdi, anlatmama bile gerek kalmadı. Modern berber kültürü ne demek burada anladım.",
    },
    {
      name: "Burak T.",
      service: "Saç + Sakal",
      rating: 5,
      text: "Saç kesimi keskin ve dengeli, sakal tasarımı çok temiz. Randevu saatinde başladı, ortam tertemiz, ilgi profesyonel. Artık sürekli müşteriyim.",
    },
    {
      name: "Cem Y.",
      service: "Damat Tıraşı",
      rating: 5,
      text: "Düğünüm için Oğulcan Ateş Barber's Club'ı tercih ettim. Cilt bakımı, sakal, saç hepsi tek elden, profesyonel. Eşim ve yakınlarım da çok beğendi. Tavsiye ederim.",
    },
    {
      name: "Onur D.",
      service: "Klasik Ustura Tıraşı",
      rating: 5,
      text: "Sıcak havlu ve usturayla tıraş başka bir his. Modern berber teknikleriyle klasik ritüeli birleştiriyor. Maltepe'nin en iyilerinden, fiyat performans çok iyi.",
    },
    {
      name: "Kaan S.",
      service: "Saç Kesimi",
      rating: 5,
      text: "İşinin gerçekten ehli. Modern ve klasik aynı anda. Online randevu da çok pratik, telefondan 30 saniyede aldım. Mekânın atmosferi de bir o kadar güzel.",
    },
  ],
  faqs: [
    {
      q: "Randevusuz gelebilir miyim?",
      a: "Yoğunluk sebebiyle randevusuz hizmet veremiyoruz. Online randevu almanız 30 saniye sürmektedir.",
    },
    {
      q: "Randevu iptali nasıl yapılır?",
      a: "Randevunuzu iptal etmek için en az 2 saat önceden bizi aramanız gerekmektedir. Aksi halde gelmeme sayılır.",
    },
    {
      q: "Saç + sakal işlemi ne kadar sürer?",
      a: "Saç + sakal ortalama 45 dakika, damat tıraşı paketi ise 90 dakika sürmektedir.",
    },
    {
      q: "Çocuk tıraşı yapıyor musunuz?",
      a: "Evet, çocuklara özel sabırlı ve nazik bir kesim sunuyoruz. 25 dakika ortalama süresi vardır.",
    },
    {
      q: "Damat tıraşı için özel paket var mı?",
      a: "Evet, damat paketimiz cilt bakımı, sakal tasarımı, saç kesimi ve sıcak havlu tıraşını kapsar.",
    },
    {
      q: "Kapora gerekiyor mu?",
      a: "Standart hizmetlerde kapora alınmamaktadır. Damat tıraşı gibi özel paketler için ön ödeme talep edilebilir.",
    },
    {
      q: "Hangi ödeme yöntemleri kabul ediliyor?",
      a: "Nakit, kredi kartı, banka kartı ve havale/EFT kabul edilmektedir.",
    },
  ],
  gallery: [
    {
      id: 1,
      label: "Anatomik Kesim",
      style: "classic",
      image:
        "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=80&auto=format&fit=crop",
    },
    {
      id: 2,
      label: "Modern Stil",
      style: "classic",
      image:
        "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80&auto=format&fit=crop",
    },
    {
      id: 3,
      label: "Klasik Kesim",
      style: "classic",
      image:
        "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&q=80&auto=format&fit=crop",
    },
    {
      id: 4,
      label: "Sakal Tasarımı",
      style: "beard",
      image:
        "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=800&q=80&auto=format&fit=crop",
    },
    {
      id: 5,
      label: "Detay Çalışması",
      style: "fade",
      image: "/about.jpg",
    },
    {
      id: 6,
      label: "Premium Bakım",
      style: "groom",
      image:
        "https://images.unsplash.com/photo-1567894340315-735d7c361db0?w=800&q=80&auto=format&fit=crop",
    },
    {
      id: 7,
      label: "Berber Atölyesi",
      style: "shop",
      image:
        "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80&auto=format&fit=crop",
    },
    {
      id: 8,
      label: "Ustura Tıraşı",
      style: "shave",
      image:
        "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=800&q=80&auto=format&fit=crop",
    },
  ],
};

export type SiteConfig = typeof siteConfig;
