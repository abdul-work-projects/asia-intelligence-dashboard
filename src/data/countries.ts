import { Country } from "@/types";

export const countries: Country[] = [
  {
    code: "CN",
    name: "China",
    summary: "Elevated regulatory and geopolitical risk environment with significant US-China tensions impacting business operations.",
    riskScore: 78,
    narrative: "China continues to navigate complex internal and external pressures. Domestically, the property sector crisis and demographic challenges weigh on growth prospects. Internationally, technology restrictions and trade tensions with Western nations persist. The regulatory environment for private enterprise remains unpredictable, though recent signals suggest measured support for economic stability.",
    trend: [65, 68, 72, 70, 75, 78, 76, 80, 82, 79, 77, 78],
    relatedAlerts: ["alt-001", "alt-002", "alt-005", "alt-006", "alt-008", "alt-011"],
    flag: "🇨🇳"
  },
  {
    code: "IN",
    name: "India",
    summary: "Growing economy with improving infrastructure but corporate governance concerns in select sectors.",
    riskScore: 52,
    narrative: "India presents a mixed risk profile with strong growth fundamentals offset by governance challenges in specific corporate groups. Government's production-linked incentive schemes attract manufacturing investment, while digital infrastructure expansion supports financial inclusion. Electoral cycle dynamics and state-level policy variations add complexity for investors.",
    trend: [48, 50, 49, 51, 53, 55, 54, 52, 50, 51, 53, 52],
    relatedAlerts: ["alt-009", "alt-010"],
    flag: "🇮🇳"
  },
  {
    code: "JP",
    name: "Japan",
    summary: "Stable operating environment with strengthening security posture and ally coordination.",
    riskScore: 25,
    narrative: "Japan maintains a low-risk profile with robust institutions and predictable regulatory framework. Enhanced defense spending and closer US alliance coordination reflect regional security concerns. Economic policy focuses on overcoming deflation through sustained monetary accommodation while addressing demographic headwinds.",
    trend: [28, 27, 26, 25, 26, 25, 24, 25, 26, 25, 25, 25],
    relatedAlerts: ["alt-015"],
    flag: "🇯🇵"
  },
  {
    code: "KR",
    name: "South Korea",
    summary: "Strategic technology hub navigating chip war pressures with improving regional relations.",
    riskScore: 42,
    narrative: "South Korea balances economic dependence on China with security alliance with the US. Semiconductor export controls create operational complexity for major manufacturers. Improved Japan relations and enhanced trilateral coordination provide diplomatic opportunities. Domestic political polarization remains a monitoring point.",
    trend: [45, 44, 43, 42, 44, 45, 43, 42, 41, 40, 41, 42],
    relatedAlerts: ["alt-003"],
    flag: "🇰🇷"
  },
  {
    code: "SG",
    name: "Singapore",
    summary: "Premier business hub with strong rule of law and regional connectivity.",
    riskScore: 18,
    narrative: "Singapore continues to serve as Asia's premier financial and operational hub. Neutral positioning and strong institutions attract regional headquarters. Tightening anti-money laundering enforcement reflects commitment to reputational integrity. Leadership transition proceeding smoothly with policy continuity expected.",
    trend: [20, 19, 18, 18, 19, 18, 17, 18, 18, 17, 18, 18],
    relatedAlerts: [],
    flag: "🇸🇬"
  },
  {
    code: "TW",
    name: "Taiwan",
    summary: "Critical semiconductor hub facing elevated cross-strait tension and military activity.",
    riskScore: 68,
    narrative: "Taiwan's strategic importance in global semiconductor supply chains continues to grow amid rising cross-strait tensions. Regular PLA military exercises and political messaging create uncertainty, though direct conflict remains unlikely near-term. TSMC capacity expansion in US and Japan represents strategic de-risking.",
    trend: [55, 58, 60, 62, 65, 68, 70, 72, 70, 68, 67, 68],
    relatedAlerts: ["alt-012"],
    flag: "🇹🇼"
  },
  {
    code: "HK",
    name: "Hong Kong",
    summary: "Business environment transformed by national security law with ongoing civil society constraints.",
    riskScore: 62,
    narrative: "Hong Kong's role as international financial center persists despite fundamental changes to political and civil liberties. National security law implementation continues to constrain civil society and media. Financial services remain robust, though some firms adjusting regional hub strategies.",
    trend: [45, 48, 52, 55, 58, 60, 62, 63, 62, 61, 62, 62],
    relatedAlerts: ["alt-004"],
    flag: "🇭🇰"
  },
  {
    code: "VN",
    name: "Vietnam",
    summary: "Manufacturing destination of choice with strong FDI inflows and improving infrastructure.",
    riskScore: 35,
    narrative: "Vietnam benefits significantly from supply chain diversification trends. Strong government support for manufacturing investment and improving infrastructure attract electronics and textile sectors. Political stability and predictable policy environment support long-term planning. Labor availability and environmental compliance becoming focus areas.",
    trend: [40, 38, 37, 36, 35, 34, 35, 36, 35, 34, 35, 35],
    relatedAlerts: [],
    flag: "🇻🇳"
  },
  {
    code: "ID",
    name: "Indonesia",
    summary: "Large domestic market with resource nationalism and energy transition challenges.",
    riskScore: 45,
    narrative: "Indonesia's large domestic market and commodity resources attract investment despite regulatory complexity. Downstreaming policies for minerals create both opportunities and constraints. Political transition following elections proceeding smoothly. Environmental and labor standards increasingly scrutinized.",
    trend: [48, 47, 46, 45, 46, 47, 46, 45, 44, 45, 45, 45],
    relatedAlerts: ["alt-007"],
    flag: "🇮🇩"
  },
  {
    code: "PH",
    name: "Philippines",
    summary: "Enhanced US alliance amid South China Sea tensions with growing BPO sector.",
    riskScore: 48,
    narrative: "Philippines navigates maritime disputes with China while strengthening US security ties. Business process outsourcing sector continues expansion. Infrastructure development priorities face implementation challenges. Electoral politics and policy reversals create some investment uncertainty.",
    trend: [42, 43, 44, 45, 46, 48, 50, 52, 50, 49, 48, 48],
    relatedAlerts: ["alt-014"],
    flag: "🇵🇭"
  },
  {
    code: "TH",
    name: "Thailand",
    summary: "Political stability improving post-election with auto industry transition pressures.",
    riskScore: 40,
    narrative: "Thailand's new government brings potential for policy reset and improved investor sentiment. Automotive sector faces EV transition challenges as Chinese manufacturers increase regional presence. Tourism recovery continues supporting economic growth. Border region security monitored.",
    trend: [44, 43, 42, 41, 42, 43, 42, 41, 40, 40, 40, 40],
    relatedAlerts: [],
    flag: "🇹🇭"
  },
  {
    code: "MY",
    name: "Malaysia",
    summary: "Stable investment environment with semiconductor manufacturing growth.",
    riskScore: 32,
    narrative: "Malaysia benefits from semiconductor packaging and testing investment as part of supply chain diversification. Political coalition remains stable. Moderate Islam positioning and ethnic balance shape domestic policy. Palm oil sustainability pressures from export markets.",
    trend: [35, 34, 33, 32, 33, 34, 33, 32, 31, 32, 32, 32],
    relatedAlerts: [],
    flag: "🇲🇾"
  },
  {
    code: "MM",
    name: "Myanmar",
    summary: "Conflict zone with significant humanitarian and operational risks.",
    riskScore: 88,
    narrative: "Myanmar remains in crisis with ongoing civil conflict affecting most regions. Military junta faces sustained resistance from ethnic armies and democratic forces. Humanitarian situation deteriorating. Most international business operations suspended or divested. China and Russia engagement continues.",
    trend: [75, 78, 80, 82, 84, 85, 86, 87, 88, 88, 88, 88],
    relatedAlerts: ["alt-013"],
    flag: "🇲🇲"
  }
];
