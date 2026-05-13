// Mock data for FH Insights Pro
// Sprzedawca: UrbanEdge (Pro seller)

const SELLER = {
  name: "UrbanEdge",
  tier: "Pro",
  joined: "Mar 2024",
  categories: ["Sneakers", "Outerwear", "Hoodies"],
};

// Per-product data
const PRODUCTS = [
  { id: "cloud-runner", name: "Cloud Runner", color: "Jet Black", price: 479, units: 412, revenue: 197348, returns: 156, returnRate: 38, conversion: 4.2, views: 9810, stock: 84, category: "Sneakers", trend: [22, 28, 31, 26, 34, 41, 47, 52, 58, 61, 68, 72] },
  { id: "trail-pacer", name: "Trail Pacer", color: "Forest Green", price: 559, units: 287, revenue: 160433, returns: 78, returnRate: 27, conversion: 3.8, views: 7546, stock: 42, category: "Sneakers", trend: [18, 22, 19, 24, 28, 31, 29, 34, 38, 42, 48, 52] },
  { id: "dash-sport", name: "Dash Sport", color: "Storm Blue", price: 579, units: 198, revenue: 114642, returns: 91, returnRate: 46, conversion: 2.9, views: 6821, stock: 12, category: "Sneakers", trend: [38, 34, 32, 29, 28, 26, 24, 22, 21, 19, 18, 16] },
  { id: "lightweight-jacket", name: "Lightweight Jacket", color: "Black", price: 509, units: 168, revenue: 85512, returns: 41, returnRate: 24, conversion: 3.4, views: 4922, stock: 67, category: "Outerwear", trend: [12, 14, 18, 22, 28, 34, 38, 42, 47, 51, 56, 62] },
  { id: "street-runner-x", name: "Street Runner X", color: "Triple Black", price: 499, units: 156, revenue: 77844, returns: 32, returnRate: 21, conversion: 4.6, views: 3398, stock: 109, category: "Sneakers", trend: [28, 32, 36, 41, 38, 42, 44, 47, 52, 49, 54, 58] },
  { id: "stealth-hoodie", name: "Stealth Hoodie", color: "Washed Black", price: 429, units: 142, revenue: 60918, returns: 22, returnRate: 15, conversion: 5.1, views: 2784, stock: 156, category: "Hoodies", trend: [14, 18, 22, 26, 31, 35, 39, 43, 48, 52, 58, 64] },
  { id: "edge-runner-pro", name: "Edge Runner Pro", color: "Cement", price: 549, units: 119, revenue: 65331, returns: 38, returnRate: 32, conversion: 3.2, views: 3712, stock: 8, category: "Sneakers", trend: [22, 24, 21, 26, 28, 24, 27, 29, 31, 28, 32, 34] },
  { id: "heavyweight-crewneck", name: "Heavyweight Crewneck", color: "Washed Black", price: 369, units: 98, revenue: 36162, returns: 14, returnRate: 14, conversion: 4.8, views: 2046, stock: 122, category: "Hoodies", trend: [8, 11, 14, 18, 22, 27, 32, 36, 41, 46, 52, 58] },
];

// Competitor pricing per category — snapshot
const COMPETITORS = [
  {
    category: "Sneakers — Premium",
    yourAvg: 524,
    marketAvg: 489,
    marketLow: 379,
    marketHigh: 689,
    position: 0.62,
    trend: "up",
    delta: "+7.2%",
    sellers: 142,
  },
  {
    category: "Outerwear",
    yourAvg: 509,
    marketAvg: 478,
    marketLow: 299,
    marketHigh: 749,
    position: 0.46,
    trend: "down",
    delta: "-2.1%",
    sellers: 86,
  },
  {
    category: "Hoodies & Crewnecks",
    yourAvg: 399,
    marketAvg: 349,
    marketLow: 189,
    marketHigh: 559,
    position: 0.57,
    trend: "up",
    delta: "+4.4%",
    sellers: 213,
  },
];

// Trending categories (marketplace-wide, last 30d)
const TRENDING = [
  { name: "Wide-leg jeans", growth: 187, volume: 24800, hot: true, fit: "high" },
  { name: "Knit sets", growth: 142, volume: 18420, hot: true, fit: "low" },
  { name: "Suede boots", growth: 96, volume: 31200, hot: true, fit: "med" },
  { name: "Cropped jackets", growth: 78, volume: 22600, hot: false, fit: "high" },
  { name: "Cargo pants", growth: 64, volume: 41800, hot: false, fit: "med" },
  { name: "Slip dresses", growth: 52, volume: 16400, hot: false, fit: "low" },
];

// Search keywords
const KEYWORDS = [
  { term: "cloud runner", impressions: 18420, clicks: 2104, ctr: 11.4, position: 1.2 },
  { term: "czarne sneakersy", impressions: 14812, clicks: 1198, ctr: 8.1, position: 3.4 },
  { term: "lightweight jacket", impressions: 9216, clicks: 824, ctr: 8.9, position: 2.8 },
  { term: "stealth hoodie", impressions: 6604, clicks: 712, ctr: 10.8, position: 1.6 },
  { term: "buty do biegania", impressions: 22104, clicks: 982, ctr: 4.4, position: 6.2 },
];

// Demographics — buyers
const DEMOGRAPHICS = {
  age: [
    { range: "18-24", pct: 18 },
    { range: "25-34", pct: 38 },
    { range: "35-44", pct: 26 },
    { range: "45-54", pct: 12 },
    { range: "55+", pct: 6 },
  ],
  gender: [
    { label: "Mężczyźni", pct: 64 },
    { label: "Kobiety", pct: 33 },
    { label: "Inne", pct: 3 },
  ],
  cities: [
    { name: "Warszawa", pct: 24 },
    { name: "Kraków", pct: 14 },
    { name: "Wrocław", pct: 11 },
    { name: "Poznań", pct: 8 },
    { name: "Gdańsk", pct: 7 },
    { name: "Pozostałe", pct: 36 },
  ],
};

// Daily revenue last 30 days (in zł)
const DAILY_REVENUE = [
  4820, 5210, 4940, 6180, 7240, 8120, 6480, 5920, 5430, 4810, 5640, 6720, 7890, 8410, 9120,
  7820, 6940, 7210, 8460, 9240, 9810, 10240, 8920, 7640, 8120, 8910, 9420, 10120, 11240, 12480,
];

// Returns reasons breakdown
const RETURN_REASONS = [
  { reason: "Zły rozmiar", pct: 42, count: 312 },
  { reason: "Niezgodne ze zdjęciem", pct: 24, count: 178 },
  { reason: "Jakość poniżej oczekiwań", pct: 14, count: 104 },
  { reason: "Zmiana decyzji", pct: 12, count: 89 },
  { reason: "Uszkodzony", pct: 8, count: 59 },
];

// Inventory health
const INVENTORY_ALERTS = [
  { id: "edge-runner-pro", name: "Edge Runner Pro", color: "Cement", stock: 8, daysLeft: 4, status: "critical" },
  { id: "dash-sport", name: "Dash Sport", color: "Storm Blue", stock: 12, daysLeft: 7, status: "low" },
  { id: "trail-pacer", name: "Trail Pacer", color: "Forest Green", stock: 42, daysLeft: 18, status: "ok" },
];

// Headline KPIs
const KPIS_FREE = {
  revenue: { value: 742810, label: "Przychód (30d)", delta: 12.4 },
  orders: { value: 1580, label: "Zamówienia (30d)", delta: 8.2 },
  units: { value: 1822, label: "Sztuki sprzedane", delta: 9.8 },
  returns: { value: 38, label: "Wskaźnik zwrotów", delta: -2.1, suffix: "%" },
};

Object.assign(window, {
  SELLER, PRODUCTS, COMPETITORS, TRENDING, KEYWORDS, DEMOGRAPHICS,
  DAILY_REVENUE, RETURN_REASONS, INVENTORY_ALERTS, KPIS_FREE,
});
