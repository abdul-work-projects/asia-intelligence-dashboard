import {
  RiskPillar,
  CountryPillarRisk,
  MonthlyRiskTrend,
  AlertsByPillar,
} from "@/types";

// Core Risk Pillars with current scores and trends
export const riskPillars: RiskPillar[] = [
  {
    id: "regulatory",
    name: "Regulatory",
    score: 58,
    previousScore: 54,
    alertCount: 8,
    trend: [45, 48, 52, 50, 53, 55, 54, 56, 55, 57, 54, 58],
    description: "Compliance requirements, licensing changes, and regulatory enforcement actions",
  },
  {
    id: "labor",
    name: "Labor",
    score: 42,
    previousScore: 45,
    alertCount: 5,
    trend: [52, 50, 48, 47, 45, 44, 46, 45, 43, 44, 45, 42],
    description: "Workforce stability, union activity, labor law changes, and strike risks",
  },
  {
    id: "political",
    name: "Political",
    score: 71,
    previousScore: 64,
    alertCount: 12,
    trend: [55, 54, 56, 58, 60, 62, 64, 63, 65, 68, 64, 71],
    description: "Government stability, policy shifts, elections, and geopolitical tensions",
  },
  {
    id: "sanctions",
    name: "Sanctions",
    score: 35,
    previousScore: 36,
    alertCount: 3,
    trend: [38, 37, 36, 35, 36, 35, 34, 35, 36, 35, 36, 35],
    description: "OFAC, UN, and EU sanctions exposure and compliance requirements",
  },
];

// Country-specific pillar risk scores
export const countryPillarRisks: CountryPillarRisk[] = [
  {
    countryCode: "CN",
    countryName: "China",
    flag: "🇨🇳",
    regulatory: 72,
    labor: 45,
    political: 78,
    sanctions: 65,
    overall: 78,
  },
  {
    countryCode: "VN",
    countryName: "Vietnam",
    flag: "🇻🇳",
    regulatory: 55,
    labor: 68,
    political: 42,
    sanctions: 25,
    overall: 65,
  },
  {
    countryCode: "IN",
    countryName: "India",
    flag: "🇮🇳",
    regulatory: 48,
    labor: 52,
    political: 45,
    sanctions: 20,
    overall: 52,
  },
  {
    countryCode: "HK",
    countryName: "Hong Kong",
    flag: "🇭🇰",
    regulatory: 68,
    labor: 32,
    political: 75,
    sanctions: 55,
    overall: 72,
  },
  {
    countryCode: "JP",
    countryName: "Japan",
    flag: "🇯🇵",
    regulatory: 35,
    labor: 28,
    political: 22,
    sanctions: 15,
    overall: 28,
  },
  {
    countryCode: "KR",
    countryName: "South Korea",
    flag: "🇰🇷",
    regulatory: 38,
    labor: 42,
    political: 35,
    sanctions: 22,
    overall: 34,
  },
  {
    countryCode: "TW",
    countryName: "Taiwan",
    flag: "🇹🇼",
    regulatory: 32,
    labor: 25,
    political: 68,
    sanctions: 35,
    overall: 45,
  },
  {
    countryCode: "SG",
    countryName: "Singapore",
    flag: "🇸🇬",
    regulatory: 28,
    labor: 18,
    political: 15,
    sanctions: 12,
    overall: 18,
  },
];

// 6-month historical trend data
export const monthlyRiskTrends: MonthlyRiskTrend[] = [
  { month: "Jun", regulatory: 52, labor: 48, political: 58, sanctions: 36, overall: 52 },
  { month: "Jul", regulatory: 53, labor: 47, political: 60, sanctions: 35, overall: 53 },
  { month: "Aug", regulatory: 54, labor: 46, political: 62, sanctions: 35, overall: 54 },
  { month: "Sep", regulatory: 55, labor: 45, political: 65, sanctions: 35, overall: 56 },
  { month: "Oct", regulatory: 56, labor: 44, political: 68, sanctions: 36, overall: 58 },
  { month: "Nov", regulatory: 58, labor: 42, political: 71, sanctions: 35, overall: 61 },
];

// Alert distribution by pillar
export const alertsByPillar: AlertsByPillar[] = [
  {
    pillar: "regulatory",
    name: "Regulatory",
    count: 8,
    critical: 1,
    high: 3,
    medium: 3,
    low: 1,
  },
  {
    pillar: "labor",
    name: "Labor",
    count: 5,
    critical: 0,
    high: 2,
    medium: 2,
    low: 1,
  },
  {
    pillar: "political",
    name: "Political",
    count: 12,
    critical: 3,
    high: 5,
    medium: 3,
    low: 1,
  },
  {
    pillar: "sanctions",
    name: "Sanctions",
    count: 3,
    critical: 1,
    high: 1,
    medium: 1,
    low: 0,
  },
];

// Weekly alert velocity (last 8 weeks)
export const alertVelocity = [
  { week: "W1", count: 4 },
  { week: "W2", count: 6 },
  { week: "W3", count: 5 },
  { week: "W4", count: 8 },
  { week: "W5", count: 12 },
  { week: "W6", count: 9 },
  { week: "W7", count: 7 },
  { week: "W8", count: 11 },
];

// Top risk movers this week
export const topRiskMovers = [
  { name: "Tencent Holdings", change: +8, score: 72, country: "China" },
  { name: "Alibaba Group", change: +5, score: 68, country: "China" },
  { name: "Samsung Electronics", change: -4, score: 34, country: "South Korea" },
  { name: "Vingroup JSC", change: +6, score: 58, country: "Vietnam" },
  { name: "Reliance Industries", change: -3, score: 45, country: "India" },
];
