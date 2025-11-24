import { Entity } from "@/types";

export const entities: Entity[] = [
  {
    id: "ent-001",
    name: "Tencent Holdings",
    type: "Company",
    country: "China",
    score: 72,
    badges: ["Watchlist", "Tech Sector"],
    narrative: "Tencent faces increasing regulatory pressure from both domestic and international authorities. Recent policy shifts in China's tech sector have impacted growth projections, while US-China tensions pose additional compliance challenges for their global operations.",
    drivers: [
      "Regulatory scrutiny from SAMR intensifying",
      "US investment restrictions under review",
      "Data localization requirements expanding",
      "Gaming license approvals delayed"
    ],
    relatedAlerts: ["alt-001", "alt-005"],
    lastUpdated: "2024-11-20"
  },
  {
    id: "ent-002",
    name: "Samsung Electronics",
    type: "Company",
    country: "South Korea",
    score: 45,
    badges: ["Under Review"],
    narrative: "Samsung maintains stable operations with moderate exposure to geopolitical risks. Supply chain diversification efforts are ongoing, with new facilities planned in Vietnam and Texas reducing China concentration.",
    drivers: [
      "Chip export controls affecting China sales",
      "Labor union negotiations ongoing",
      "Vietnam expansion progressing"
    ],
    relatedAlerts: ["alt-003"],
    lastUpdated: "2024-11-18"
  },
  {
    id: "ent-003",
    name: "Jack Ma",
    type: "Person",
    country: "China",
    score: 85,
    badges: ["High Profile", "Sanctioned"],
    narrative: "After a period of reduced public visibility, Jack Ma has gradually re-emerged in business circles. His status remains politically sensitive, with ongoing monitoring of his business affiliations and public statements.",
    drivers: [
      "Political sensitivity remains elevated",
      "Ant Group restructuring ongoing",
      "Limited public appearances"
    ],
    relatedAlerts: ["alt-002", "alt-006"],
    lastUpdated: "2024-11-22"
  },
  {
    id: "ent-004",
    name: "Mitsubishi Corporation",
    type: "Company",
    country: "Japan",
    score: 38,
    badges: ["Stable"],
    narrative: "Mitsubishi Corporation demonstrates solid fundamentals with diversified regional exposure. Recent government alignment on economic security measures positions the company favorably for infrastructure projects.",
    drivers: [
      "Government infrastructure contracts secured",
      "Myanmar operations under review",
      "LNG supply chain stable"
    ],
    relatedAlerts: [],
    lastUpdated: "2024-11-15"
  },
  {
    id: "ent-005",
    name: "Human Rights Watch Asia",
    type: "NGO",
    country: "Hong Kong",
    score: 68,
    badges: ["Under Review", "Civil Society"],
    narrative: "HRW Asia continues advocacy work despite operational constraints in multiple jurisdictions. Access restrictions in China and Hong Kong have shifted focus to remote monitoring and regional partnerships.",
    drivers: [
      "Hong Kong office closure risk",
      "Staff visa complications",
      "Funding diversification ongoing"
    ],
    relatedAlerts: ["alt-004"],
    lastUpdated: "2024-11-19"
  },
  {
    id: "ent-006",
    name: "PT Pertamina",
    type: "Company",
    country: "Indonesia",
    score: 52,
    badges: ["State-Owned"],
    narrative: "Indonesia's state oil company faces transition pressures amid global energy shifts. Government mandates for renewable investment compete with traditional hydrocarbon priorities.",
    drivers: [
      "Energy transition mandates",
      "Fuel subsidy reforms ongoing",
      "Refinery modernization delayed"
    ],
    relatedAlerts: ["alt-007"],
    lastUpdated: "2024-11-17"
  },
  {
    id: "ent-007",
    name: "Reliance Industries",
    type: "Company",
    country: "India",
    score: 41,
    badges: ["Conglomerate"],
    narrative: "Reliance continues aggressive diversification into retail and telecom while maintaining petrochemical dominance. Strong government relations provide regulatory tailwinds for expansion.",
    drivers: [
      "Jio platform expansion accelerating",
      "Green energy investments announced",
      "Retail acquisition pipeline active"
    ],
    relatedAlerts: [],
    lastUpdated: "2024-11-21"
  },
  {
    id: "ent-008",
    name: "CITIC Group",
    type: "Company",
    country: "China",
    score: 65,
    badges: ["State-Owned", "Watchlist"],
    narrative: "CITIC's state-owned status creates both opportunities and constraints. Belt and Road investments face increased scrutiny while domestic financial services remain resilient.",
    drivers: [
      "BRI project defaults in developing markets",
      "Real estate exposure concerns",
      "Mining investments in Australia reviewed"
    ],
    relatedAlerts: ["alt-008"],
    lastUpdated: "2024-11-16"
  },
  {
    id: "ent-009",
    name: "Grab Holdings",
    type: "Company",
    country: "Singapore",
    score: 35,
    badges: ["Tech Sector"],
    narrative: "Southeast Asia's leading super-app demonstrates improving unit economics. Regulatory clarity in key markets supports continued expansion of financial services.",
    drivers: [
      "Path to profitability improving",
      "Digital bank licenses secured",
      "Competition from GoTo intensifying"
    ],
    relatedAlerts: [],
    lastUpdated: "2024-11-20"
  },
  {
    id: "ent-010",
    name: "Adani Group",
    type: "Company",
    country: "India",
    score: 78,
    badges: ["High Profile", "Under Review"],
    narrative: "Adani Group faces continued scrutiny following short-seller reports. Debt restructuring and stake sales have stabilized immediate concerns, but governance questions persist.",
    drivers: [
      "Short-seller allegations ongoing",
      "Port expansion projects proceeding",
      "Coal investments under climate pressure",
      "US investor sentiment fragile"
    ],
    relatedAlerts: ["alt-009", "alt-010"],
    lastUpdated: "2024-11-22"
  },
  {
    id: "ent-011",
    name: "Vietnam Manufacturing Association",
    type: "NGO",
    country: "Vietnam",
    score: 28,
    badges: ["Industry Group"],
    narrative: "Trade association representing Vietnam's manufacturing sector. Actively lobbying for FTA benefits and supply chain development support.",
    drivers: [
      "EU FTA implementation advocacy",
      "Labor standards harmonization",
      "China+1 strategy beneficiary"
    ],
    relatedAlerts: [],
    lastUpdated: "2024-11-14"
  },
  {
    id: "ent-012",
    name: "Huawei Technologies",
    type: "Company",
    country: "China",
    score: 92,
    badges: ["Sanctioned", "High Profile", "Watchlist"],
    narrative: "Huawei remains under comprehensive US sanctions affecting global operations. Domestic market focus and chip self-sufficiency efforts continue amid restricted access to advanced semiconductors.",
    drivers: [
      "US Entity List restrictions",
      "5G market share declining globally",
      "HarmonyOS ecosystem development",
      "Automotive pivot accelerating"
    ],
    relatedAlerts: ["alt-001", "alt-011"],
    lastUpdated: "2024-11-23"
  }
];
