import { ForwardSignal, AnalystBrief } from "@/types";

export const forwardSignals: ForwardSignal[] = [
  {
    id: "sig-001",
    title: "US-China Tech Decoupling",
    description: "Export control expansion likely in semiconductor equipment and AI models",
    direction: "Up",
    confidence: 85
  },
  {
    id: "sig-002",
    title: "ASEAN Manufacturing Growth",
    description: "Supply chain diversification driving sustained FDI inflows",
    direction: "Up",
    confidence: 78
  },
  {
    id: "sig-003",
    title: "China Property Sector",
    description: "Stabilization measures gaining traction but recovery remains gradual",
    direction: "Flat",
    confidence: 65
  },
  {
    id: "sig-004",
    title: "Taiwan Strait Tensions",
    description: "Elevated military activity expected through election cycle",
    direction: "Up",
    confidence: 72
  },
  {
    id: "sig-005",
    title: "India Digital Infrastructure",
    description: "Rapid expansion of UPI and digital services creating opportunities",
    direction: "Up",
    confidence: 80
  },
  {
    id: "sig-006",
    title: "Japan Defense Spending",
    description: "Sustained increase in military procurement and alliance cooperation",
    direction: "Up",
    confidence: 88
  }
];

export const analystBriefs: AnalystBrief[] = [
  {
    id: "brief-001",
    title: "Weekly Asia Intelligence Summary",
    content: `This week's developments center on escalating technology controls and their ripple effects across the region. The US Commerce Department's expanded semiconductor restrictions will force significant operational adjustments for companies with China exposure.

In Southeast Asia, Vietnam continues to attract manufacturing investment as firms accelerate supply chain diversification. The Philippines-China maritime tensions at Second Thomas Shoal warrant close monitoring, though direct military conflict remains unlikely.

India's Adani Group faces renewed scrutiny following fresh allegations, though broader market stability has been maintained. Looking ahead, Taiwan's election cycle and cross-strait dynamics will be key focus areas.`,
    date: "2024-11-22"
  },
  {
    id: "brief-002",
    title: "China Tech Sector Outlook",
    content: `The regulatory environment for China's technology sector has entered a new phase characterized by more predictable enforcement but structurally lower growth expectations. Companies that have adapted to enhanced data governance and platform responsibility requirements are operating more sustainably.

Key developments to watch include the gaming license approval process, cross-border data transfer regulations, and the evolution of AI governance frameworks. The sector's pivot toward "hard tech" aligned with national priorities continues.`,
    date: "2024-11-20"
  }
];
