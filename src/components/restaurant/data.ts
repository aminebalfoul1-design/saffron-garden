export interface MenuItem {
  id: string;
  name: string;
  nameAr?: string;
  description: string;
  price: number;
  category: string;
  image: string;
  tags: string[];
  spicy?: boolean;
  vegetarian?: boolean;
  popular?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const categories: Category[] = [
  { id: "all", name: "Alle", icon: "🍽️", description: "Unser komplettes Menü" },
  { id: "starters", name: "Vorspeisen", icon: "🥗", description: "Der perfekte Beginn" },
  { id: "arabic", name: "Arabisch", icon: "🧆", description: "Nahöstliche Aromen" },
  { id: "turkish", name: "Türkisch", icon: "🥘", description: "Anatolische Tradition" },
  { id: "asian", name: "Asiatisch", icon: "🍜", description: "Östliche Köstlichkeiten" },
  { id: "grills", name: "Grill", icon: "🔥", description: "Flammengeküsst" },
  { id: "desserts", name: "Desserts", icon: "🍰", description: "Süße Abschlüsse" },
  { id: "drinks", name: "Getränke", icon: "🥤", description: "Erfrischungen" },
];

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Hummus Teller",
    nameAr: "حمص",
    description: "Cremiges Kichererbsenpüree mit Olivenöl, Paprika und warmem Fladenbrot",
    price: 7.5,
    category: "starters",
    image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=600&h=400&fit=crop",
    tags: ["vegetarisch"],
    vegetarian: true,
    popular: true,
  },
  {
    id: "2",
    name: "Falafel Häppchen",
    nameAr: "فلافل",
    description: "Knusprige Kräuter-Kichererbsen-Bällchen mit Tahini-Sauce",
    price: 8.9,
    category: "starters",
    image: "https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?w=600&h=400&fit=crop",
    tags: ["vegetarisch"],
    vegetarian: true,
    popular: true,
  },
  {
    id: "3",
    name: "Moutabal",
    nameAr: "متبل",
    description: "Röstige Auberginenpaste mit Granatapfel und Walnüssen",
    price: 8.5,
    category: "starters",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop",
    tags: ["vegetarisch"],
    vegetarian: true,
  },
  {
    id: "4",
    name: "Lamm Kofta Kebab",
    nameAr: "كفتة لحم",
    description: "Gewürzte Lammkebabs mit Sumach-Zwiebeln und Knoblauch-Joghurt",
    price: 16.9,
    category: "arabic",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&h=400&fit=crop",
    tags: ["halal"],
    spicy: true,
    popular: true,
  },
  {
    id: "5",
    name: "Hähnchen Shawarma Teller",
    nameAr: "شاورما دجاج",
    description: "Mariniertes Langzeitbrathähnchen mit Reis, Pickles und Knoblauchsauce",
    price: 15.5,
    category: "arabic",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&h=400&fit=crop",
    tags: ["halal"],
    popular: true,
  },
  {
    id: "6",
    name: "Mansaf",
    nameAr: "منسف",
    description: "Traditioneller jordanischer Lammbraten in Joghurtsauce mit Reis",
    price: 19.9,
    category: "arabic",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&h=400&fit=crop",
    tags: ["halal", "signature"],
  },
  {
    id: "7",
    name: "Grillteller Mix",
    nameAr: "مشاوي مشكلة",
    description: "Auswahl an Lamm-, Hähnchen- und Rinderkebabs mit Reis und Salat",
    price: 24.9,
    category: "grills",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop",
    tags: ["halal", "zum Teilen"],
    popular: true,
  },
  {
    id: "8",
    name: "Adana Kebab",
    nameAr: "أدانا كباب",
    description: "Scharfes handgehacktes Lammkebab mit gegrillten Paprika und Fladenbrot",
    price: 17.5,
    category: "turkish",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&h=400&fit=crop",
    tags: ["halal", "scharf"],
    spicy: true,
  },
  {
    id: "9",
    name: "Pide",
    nameAr: "بيده",
    description: "Schiffchenförmiges Fladenbrot mit Hackfleisch, Käse und Ei",
    price: 13.9,
    category: "turkish",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop",
    tags: ["halal"],
    popular: true,
  },
  {
    id: "10",
    name: "Lahmacun",
    nameAr: "لحم عجين",
    description: "Dünner knuspriger Teig mit gewürztem Lammhack und Kräutern",
    price: 9.9,
    category: "turkish",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop",
    tags: ["halal"],
  },
  {
    id: "11",
    name: "Pad Thai",
    nameAr: "ผัดไทย",
    description: "Gebratene Reisnudeln mit Garnelen, Erdnüssen und Tamarindensauce",
    price: 14.5,
    category: "asian",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&h=400&fit=crop",
    tags: ["meeresfrüchte"],
    popular: true,
  },
  {
    id: "12",
    name: "Hähnchen Biryani",
    nameAr: "برياني دجاج",
    description: "Duftender Basmatireis geschichtet mit gewürztem Hähnchen und Safran",
    price: 15.9,
    category: "asian",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&h=400&fit=crop",
    tags: ["halal"],
    spicy: true,
    popular: true,
  },
  {
    id: "13",
    name: "Mango Lassi",
    nameAr: "مانجو لاسي",
    description: "Cremiges Joghurtgetränk mit süßem Alphonso-Mango",
    price: 5.5,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=600&h=400&fit=crop",
    tags: ["vegetarisch"],
    vegetarian: true,
  },
  {
    id: "14",
    name: "Türkischer Tee",
    nameAr: "چای ترکی",
    description: "Traditioneller Schwarztee in tulpenförmigem Glas serviert",
    price: 3.5,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&h=400&fit=crop",
    tags: ["heiß"],
  },
  {
    id: "15",
    name: "Baklava",
    nameAr: "بقلاوة",
    description: "Schichteteig mit Pistazien und Honigsirup",
    price: 7.9,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&h=400&fit=crop",
    tags: ["vegetarisch"],
    vegetarian: true,
    popular: true,
  },
  {
    id: "16",
    name: "Künefe",
    nameAr: "كنافة",
    description: "Warmer Fadenteig mit geschmolzenem Käse und Rosensirup",
    price: 9.5,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&h=400&fit=crop",
    tags: ["vegetarisch", "heiß"],
    vegetarian: true,
  },
  {
    id: "17",
    name: "Lammkoteletts",
    nameAr: "ريش لحم",
    description: "Kräutermarinierte Lammkoteletts perfekt gegrillt mit Chimichurri",
    price: 22.5,
    category: "grills",
    image: "https://images.unsplash.com/photo-1432139509613-5c4255a1d197?w=600&h=400&fit=crop",
    tags: ["halal", "signature"],
    popular: true,
  },
  {
    id: "18",
    name: "Sushi Platte",
    nameAr: "سوشي",
    description: "Köche-Auswahl von 12 Stücken inklusive Nigiri und Maki",
    price: 19.9,
    category: "asian",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop",
    tags: ["meeresfrüchte", "zum Teilen"],
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    text: "Unser Lieblingsrestaurant! Die Grillteller Mix ist unglaublich lecker. Wir kommen jeden Freitag.",
    rating: 5,
    date: "Vor 2 Wochen",
  },
  {
    id: 2,
    name: "Ahmed K.",
    text: "Der beste Shawarma in Berlin, kein Vergleich. Die Aromen erinnern mich an Zuhause. Authentisch!",
    rating: 5,
    date: "Vor 1 Monat",
  },
  {
    id: 3,
    name: "Lisa W.",
    text: "Die gemütliche Atmosphäre und die Kinderportionen sind super. Das Personal ist immer herzlich.",
    rating: 4,
    date: "Vor 3 Wochen",
  },
  {
    id: 4,
    name: "Mehmet T.",
    text: "Die Pide ist hervorragend! Perfekt knusprig und die Portionen sind sehr großzügig.",
    rating: 5,
    date: "Vor 1 Woche",
  },
  {
    id: 5,
    name: "Chen L.",
    text: "Tolle Auswahl an asiatischen Gerichten neben nahöstlichen. Für jeden etwas dabei!",
    rating: 4,
    date: "Vor 2 Monaten",
  },
];

export const openingHours = {
  monday: { open: "11:00", close: "22:00" },
  tuesday: { open: "11:00", close: "22:00" },
  wednesday: { open: "11:00", close: "22:00" },
  thursday: { open: "11:00", close: "22:00" },
  friday: { open: "11:00", close: "23:00" },
  saturday: { open: "11:00", close: "23:00" },
  sunday: { open: "12:00", close: "21:00" },
};

export function isRestaurantOpen(): boolean {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const day = days[dayOfWeek] as keyof typeof openingHours;
  const hours = openingHours[day];
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTime = currentHour * 60 + currentMinute;
  const [openH, openM] = hours.open.split(":").map(Number);
  const [closeH, closeM] = hours.close.split(":").map(Number);
  const openTime = openH * 60 + openM;
  const closeTime = closeH * 60 + closeM;
  return currentTime >= openTime && currentTime < closeTime;
}
