import { Alert } from "@/types";

export const alerts: Alert[] = [
  {
    id: "alt-001",
    title: "New US Export Controls on Advanced Semiconductors",
    severity: "Critical",
    summary: "The US Commerce Department announced expanded export controls targeting advanced AI chips and semiconductor manufacturing equipment to China. Companies with significant China exposure face immediate compliance requirements.",
    entityId: "ent-001",
    country: "China",
    date: "2024-11-22",
    tags: ["Technology", "Sanctions", "Trade"]
  },
  {
    id: "alt-002",
    title: "Ant Group Regulatory Settlement Finalized",
    severity: "High",
    summary: "Chinese regulators have concluded their investigation into Ant Group with a substantial fine and restructuring requirements. This signals potential normalization of tech sector oversight.",
    entityId: "ent-003",
    country: "China",
    date: "2024-11-20",
    tags: ["Fintech", "Regulatory"]
  },
  {
    id: "alt-003",
    title: "South Korea Semiconductor Alliance Expansion",
    severity: "Medium",
    summary: "Seoul announced expanded cooperation with US and Japan on chip manufacturing security. Korean firms may face pressure to reduce China capacity investments.",
    entityId: "ent-002",
    country: "South Korea",
    date: "2024-11-19",
    tags: ["Technology", "Geopolitics"]
  },
  {
    id: "alt-004",
    title: "Hong Kong National Security Arrests Continue",
    severity: "High",
    summary: "Additional arrests under Hong Kong's national security law targeting civil society organizations. International NGOs reviewing operational presence.",
    entityId: "ent-005",
    country: "Hong Kong",
    date: "2024-11-18",
    tags: ["Civil Society", "Legal"]
  },
  {
    id: "alt-005",
    title: "China Gaming Regulations Tightened",
    severity: "Medium",
    summary: "New restrictions on gaming hours and monetization announced for minors. Major gaming companies adjusting revenue projections.",
    entityId: "ent-001",
    country: "China",
    date: "2024-11-17",
    tags: ["Technology", "Regulatory"]
  },
  {
    id: "alt-006",
    title: "Political Sensitivity Index Update - China Tech",
    severity: "Low",
    summary: "Monthly assessment indicates stable but elevated political sensitivity for China tech entrepreneurs. No immediate escalation expected.",
    entityId: "ent-003",
    country: "China",
    date: "2024-11-15",
    tags: ["Political Risk"]
  },
  {
    id: "alt-007",
    title: "Indonesia Fuel Subsidy Reform Progress",
    severity: "Medium",
    summary: "Government announces phased reduction of fuel subsidies with targeted cash transfers. Energy sector companies adjusting pricing strategies.",
    entityId: "ent-006",
    country: "Indonesia",
    date: "2024-11-14",
    tags: ["Energy", "Policy"]
  },
  {
    id: "alt-008",
    title: "Belt and Road Debt Restructuring - Sri Lanka",
    severity: "High",
    summary: "Sri Lanka debt restructuring negotiations with Chinese state creditors show progress. Implications for BRI investment framework being monitored.",
    entityId: "ent-008",
    country: "China",
    date: "2024-11-13",
    tags: ["BRI", "Debt", "Geopolitics"]
  },
  {
    id: "alt-009",
    title: "Adani Stock Volatility Following New Allegations",
    severity: "Critical",
    summary: "Fresh allegations regarding offshore fund flows trigger significant market reaction. Group-wide governance review announced.",
    entityId: "ent-010",
    country: "India",
    date: "2024-11-21",
    tags: ["Corporate Governance", "Market"]
  },
  {
    id: "alt-010",
    title: "Indian Port Security Review Initiated",
    severity: "Medium",
    summary: "Government announces strategic review of port infrastructure ownership. Companies with significant port assets preparing stakeholder engagement.",
    entityId: "ent-010",
    country: "India",
    date: "2024-11-16",
    tags: ["Infrastructure", "National Security"]
  },
  {
    id: "alt-011",
    title: "Huawei Automotive Joint Venture Announced",
    severity: "Low",
    summary: "Huawei expands EV partnership with domestic automaker. Signals continued pivot away from sanctioned smartphone/telecom business.",
    entityId: "ent-012",
    country: "China",
    date: "2024-11-19",
    tags: ["Automotive", "Technology"]
  },
  {
    id: "alt-012",
    title: "Taiwan Strait Military Activity Elevated",
    severity: "Critical",
    summary: "Increased PLA naval and air activity observed in Taiwan Strait. Regional security posture adjustments underway.",
    country: "Taiwan",
    date: "2024-11-23",
    tags: ["Military", "Geopolitics", "Regional Security"]
  },
  {
    id: "alt-013",
    title: "Myanmar Military Offensive Impacts Border Trade",
    severity: "High",
    summary: "Renewed fighting near Thai-Myanmar border disrupting cross-border commerce. Companies with Myanmar exposure reviewing contingency plans.",
    country: "Myanmar",
    date: "2024-11-22",
    tags: ["Conflict", "Trade", "Regional Security"]
  },
  {
    id: "alt-014",
    title: "Philippines-China South China Sea Tensions",
    severity: "High",
    summary: "Latest incident at Second Thomas Shoal escalates maritime disputes. Regional shipping routes remain open but risk premiums increasing.",
    country: "Philippines",
    date: "2024-11-21",
    tags: ["Maritime", "Geopolitics"]
  },
  {
    id: "alt-015",
    title: "Japan-South Korea Security Cooperation Deepens",
    severity: "Low",
    summary: "New bilateral intelligence sharing agreement signed. Positive signal for regional stability and US alliance coordination.",
    country: "Japan",
    date: "2024-11-18",
    tags: ["Diplomacy", "Regional Security"]
  }
];
