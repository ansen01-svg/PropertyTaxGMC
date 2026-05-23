// Mock data for the GMC Property Tax Intelligence Platform prototype.

export const WARDS = [
  "Ward 01 — Maligaon",
  "Ward 04 — Bharalumukh",
  "Ward 07 — Fancy Bazaar",
  "Ward 12 — Paltan Bazaar",
  "Ward 18 — Ulubari",
  "Ward 22 — Beltola",
  "Ward 25 — Hatigaon",
  "Ward 28 — Six Mile",
  "Ward 31 — Khanapara",
] as const;

export const KPIS = {
  totalProperties: 248_734,
  mappedProperties: 211_902,
  registeredOnRolls: 178_412,
  estimatedLeakageCr: 142.6, // Crore INR
  recoverablePotentialCr: 96.4,
  collectionEfficiency: 64.2,
  duplicateClusters: 4_812,
  underAssessedFlagged: 18_902,
  unregisteredDiscovered: 32_488,
  ytdCollectionCr: 187.3,
  ytdTargetCr: 320.0,
  fieldVerificationsThisMonth: 1_244,
};

export const COLLECTION_TREND = [
  { month: "Apr", target: 24, collected: 14, recovered: 1.2 },
  { month: "May", target: 26, collected: 16, recovered: 2.1 },
  { month: "Jun", target: 28, collected: 19, recovered: 3.0 },
  { month: "Jul", target: 28, collected: 22, recovered: 4.4 },
  { month: "Aug", target: 30, collected: 21, recovered: 5.1 },
  { month: "Sep", target: 30, collected: 24, recovered: 6.8 },
  { month: "Oct", target: 32, collected: 27, recovered: 8.0 },
  { month: "Nov", target: 32, collected: 26, recovered: 9.4 },
  { month: "Dec", target: 34, collected: 29, recovered: 11.2 },
];

export const WARD_PERFORMANCE = WARDS.map((w, i) => ({
  ward: w.split("—")[0].trim(),
  name: w.split("—")[1].trim(),
  collected: [12.4, 18.2, 22.1, 26.4, 14.8, 9.6, 11.2, 16.4, 7.9][i],
  leakage: [4.1, 6.8, 7.2, 9.4, 5.1, 3.8, 4.6, 5.9, 3.0][i],
  efficiency: [58, 71, 76, 82, 64, 51, 60, 68, 47][i],
  unregistered: [2410, 3120, 4220, 5180, 2880, 1990, 2410, 3110, 1740][i],
}));

export const REVENUE_LEAKAGE_BREAKDOWN = [
  { name: "Unregistered properties", value: 58.2, color: "var(--navy)" },
  { name: "Under-assessment", value: 41.4, color: "var(--emerald)" },
  { name: "Duplicate / ghost records", value: 18.6, color: "var(--gold)" },
  { name: "Use-type mismatch", value: 14.8, color: "var(--chart-4)" },
  { name: "Defaulter arrears", value: 9.6, color: "var(--chart-5)" },
];

export type Property = {
  id: string;
  pid: string;
  owner: string;
  address: string;
  ward: string;
  useType: "Residential" | "Commercial" | "Mixed" | "Industrial" | "Institutional";
  builtUpSqft: number;
  declaredSqft: number;
  assessedTax: number;
  estimatedTax: number;
  status: "Registered" | "Unregistered" | "Under Review" | "Flagged";
  flags: string[];
  lastVerified: string;
  confidence: number;
};

const OWNERS = [
  "Rakesh Sharma", "Priya Das", "Arnab Bhattacharya", "Nilima Kalita",
  "Hemanga Baruah", "Junmoni Saikia", "Bhaskar Goswami", "Mridul Choudhury",
  "Anamika Hazarika", "Pranjal Deka", "Rituparna Bora", "Debojit Talukdar",
  "Sangeeta Roy", "Manash Pegu", "Kakali Medhi", "Ankur Borah",
];
const STREETS = [
  "GS Road", "Zoo Road", "RG Baruah Road", "Lachit Nagar Lane",
  "MG Road", "Lamb Road", "AT Road", "Rajgarh Road", "Sarania Hill",
];

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export const PROPERTIES: Property[] = (() => {
  const r = rand(42);
  const list: Property[] = [];
  for (let i = 0; i < 64; i++) {
    const ward = WARDS[Math.floor(r() * WARDS.length)];
    const useType = (["Residential", "Commercial", "Mixed", "Industrial", "Institutional"] as const)[
      Math.floor(r() * 5)
    ];
    const builtUp = Math.round(600 + r() * 6400);
    const declared = Math.round(builtUp * (0.55 + r() * 0.45));
    const rate = useType === "Commercial" ? 32 : useType === "Industrial" ? 24 : 14;
    const estimatedTax = Math.round(builtUp * rate);
    const assessedTax = Math.round(declared * rate * (0.8 + r() * 0.2));
    const gap = (estimatedTax - assessedTax) / estimatedTax;
    const status: Property["status"] =
      r() < 0.18
        ? "Unregistered"
        : gap > 0.35
        ? "Flagged"
        : gap > 0.15
        ? "Under Review"
        : "Registered";
    const flags: string[] = [];
    if (declared < builtUp * 0.8) flags.push("Area mismatch");
    if (gap > 0.25) flags.push("Under-assessed");
    if (r() < 0.12) flags.push("Duplicate cluster");
    if (r() < 0.08) flags.push("Use-type mismatch");
    list.push({
      id: `P-${10000 + i}`,
      pid: `GMC/${ward.slice(5, 7)}/${String(2000 + i).padStart(5, "0")}`,
      owner: OWNERS[Math.floor(r() * OWNERS.length)],
      address: `${Math.floor(r() * 220) + 1}, ${STREETS[Math.floor(r() * STREETS.length)]}, ${ward.split("—")[1].trim()}`,
      ward,
      useType,
      builtUpSqft: builtUp,
      declaredSqft: declared,
      assessedTax,
      estimatedTax,
      status,
      flags,
      lastVerified: `2026-${String(Math.floor(r() * 5) + 1).padStart(2, "0")}-${String(Math.floor(r() * 28) + 1).padStart(2, "0")}`,
      confidence: Math.round((0.6 + r() * 0.4) * 100),
    });
  }
  return list;
})();

export type DuplicateCluster = {
  id: string;
  size: number;
  confidence: number;
  revenueImpact: number; // INR
  reason: string;
  ward: string;
  records: { pid: string; owner: string; address: string; assessedTax: number }[];
};

export const DUPLICATE_CLUSTERS: DuplicateCluster[] = [
  {
    id: "DC-2041",
    size: 3,
    confidence: 94,
    revenueImpact: 184_600,
    reason: "Same address, near-identical owner name (fuzzy 0.93)",
    ward: "Ward 12 — Paltan Bazaar",
    records: [
      { pid: "GMC/12/02041", owner: "Rakesh Sharma", address: "44, MG Road", assessedTax: 38_400 },
      { pid: "GMC/12/04188", owner: "Rakesh Sarma", address: "44 MG Road", assessedTax: 41_200 },
      { pid: "GMC/12/06022", owner: "R. Sharma", address: "44/A MG Road", assessedTax: 39_900 },
    ],
  },
  {
    id: "DC-2078",
    size: 2,
    confidence: 88,
    revenueImpact: 96_400,
    reason: "Coordinates within 4m, identical built-up area",
    ward: "Ward 07 — Fancy Bazaar",
    records: [
      { pid: "GMC/07/01890", owner: "Priya Das", address: "12, AT Road", assessedTax: 52_800 },
      { pid: "GMC/07/03311", owner: "Pria Das", address: "12 AT Rd", assessedTax: 49_900 },
    ],
  },
  {
    id: "DC-2102",
    size: 4,
    confidence: 82,
    revenueImpact: 312_800,
    reason: "Same parcel polygon overlap > 95%",
    ward: "Ward 22 — Beltola",
    records: [
      { pid: "GMC/22/00781", owner: "Hemanga Baruah", address: "9, Beltola Tiniali", assessedTax: 71_200 },
      { pid: "GMC/22/00782", owner: "H Baruah", address: "9, Beltola Tiniali", assessedTax: 68_800 },
      { pid: "GMC/22/02901", owner: "Hemanga B.", address: "9/1 Beltola Tiniali", assessedTax: 70_400 },
      { pid: "GMC/22/04501", owner: "Hemang Baruah", address: "9A Beltola Tiniali", assessedTax: 72_900 },
    ],
  },
  {
    id: "DC-2188",
    size: 2,
    confidence: 76,
    revenueImpact: 64_200,
    reason: "Phone + PAN match across two records",
    ward: "Ward 04 — Bharalumukh",
    records: [
      { pid: "GMC/04/01211", owner: "Nilima Kalita", address: "22, Lamb Road", assessedTax: 33_800 },
      { pid: "GMC/04/05002", owner: "Nilima K.", address: "22-B Lamb Rd", assessedTax: 30_400 },
    ],
  },
];

export type VerificationCase = {
  id: string;
  pid: string;
  owner: string;
  address: string;
  assignedTo: string;
  status: "Pending" | "In Progress" | "Submitted" | "Approved" | "Rejected";
  reason: string;
  due: string;
  priority: "High" | "Medium" | "Low";
};

export const VERIFICATION_CASES: VerificationCase[] = [
  { id: "V-9012", pid: "GMC/12/02041", owner: "Rakesh Sharma", address: "44, MG Road", assignedTo: "Insp. Borah", status: "In Progress", reason: "Suspected duplicate cluster DC-2041", due: "2026-05-26", priority: "High" },
  { id: "V-9013", pid: "GMC/22/00781", owner: "Hemanga Baruah", address: "9, Beltola Tiniali", assignedTo: "Insp. Deka", status: "Submitted", reason: "Polygon overlap; reassessment", due: "2026-05-24", priority: "High" },
  { id: "V-9014", pid: "GMC/07/03311", owner: "Pria Das", address: "12 AT Rd", assignedTo: "Insp. Saikia", status: "Pending", reason: "Under-assessed by 38%", due: "2026-05-29", priority: "Medium" },
  { id: "V-9015", pid: "GMC/18/00921", owner: "Manash Pegu", address: "7, Ulubari Bylane", assignedTo: "Insp. Kalita", status: "Approved", reason: "Use-type changed Residential → Commercial", due: "2026-05-20", priority: "Medium" },
  { id: "V-9016", pid: "GMC/28/04122", owner: "Sangeeta Roy", address: "55, Six Mile", assignedTo: "Insp. Choudhury", status: "Rejected", reason: "Field photo mismatch", due: "2026-05-19", priority: "Low" },
  { id: "V-9017", pid: "GMC/04/05002", owner: "Nilima K.", address: "22-B Lamb Rd", assignedTo: "Insp. Borah", status: "Pending", reason: "Duplicate verification — cluster DC-2188", due: "2026-05-30", priority: "Medium" },
];

export type PaymentTxn = {
  id: string;
  pid: string;
  owner: string;
  amount: number;
  method: "UPI" | "Card" | "Net Banking" | "Counter" | "Cheque";
  date: string;
  status: "Success" | "Pending" | "Failed";
};

export const PAYMENTS: PaymentTxn[] = [
  { id: "TXN-77001", pid: "GMC/12/02041", owner: "Rakesh Sharma", amount: 38_400, method: "UPI", date: "2026-05-22", status: "Success" },
  { id: "TXN-77002", pid: "GMC/22/00781", owner: "Hemanga Baruah", amount: 71_200, method: "Net Banking", date: "2026-05-22", status: "Success" },
  { id: "TXN-77003", pid: "GMC/07/01890", owner: "Priya Das", amount: 52_800, method: "Card", date: "2026-05-21", status: "Pending" },
  { id: "TXN-77004", pid: "GMC/18/00921", owner: "Manash Pegu", amount: 18_900, method: "UPI", date: "2026-05-21", status: "Success" },
  { id: "TXN-77005", pid: "GMC/04/01211", owner: "Nilima Kalita", amount: 33_800, method: "Counter", date: "2026-05-20", status: "Success" },
  { id: "TXN-77006", pid: "GMC/28/04122", owner: "Sangeeta Roy", amount: 14_200, method: "UPI", date: "2026-05-20", status: "Failed" },
  { id: "TXN-77007", pid: "GMC/25/03100", owner: "Ankur Borah", amount: 26_400, method: "UPI", date: "2026-05-19", status: "Success" },
];

export const PAYMENT_METHOD_SPLIT = [
  { method: "UPI", value: 48 },
  { method: "Net Banking", value: 21 },
  { method: "Card", value: 14 },
  { method: "Counter", value: 12 },
  { method: "Cheque", value: 5 },
];

export function formatINR(n: number): string {
  return n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
export function formatCr(n: number): string {
  return `₹${n.toFixed(1)} Cr`;
}
