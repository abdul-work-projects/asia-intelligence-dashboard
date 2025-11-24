// Entity Types
export type EntityType = "Company" | "Person" | "NGO";

export interface Entity {
  id: string;
  name: string;
  type: EntityType;
  country: string;
  score: number;
  badges: string[];
  narrative: string;
  drivers: string[];
  relatedAlerts: string[];
  lastUpdated: string;
}

// Alert Types
export type AlertSeverity = "Low" | "Medium" | "High" | "Critical";

export interface Alert {
  id: string;
  title: string;
  severity: AlertSeverity;
  summary: string;
  entityId?: string;
  country: string;
  date: string;
  tags?: string[];
}

// Country Types
export interface Country {
  code: string;
  name: string;
  summary: string;
  riskScore: number;
  narrative: string;
  trend: number[];
  relatedAlerts: string[];
  flag?: string;
}

// Field Note Types
export interface FieldNote {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  country: string;
  date: string;
  author?: string;
  thumbnail?: string;
}

// User Types
export type UserRole = "Analyst" | "Admin";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

// Forward Signal Types
export type SignalDirection = "Up" | "Down" | "Flat";

export interface ForwardSignal {
  id: string;
  title: string;
  description: string;
  direction: SignalDirection;
  confidence?: number;
}

// Analyst Brief Types
export interface AnalystBrief {
  id: string;
  title: string;
  content: string;
  date: string;
}

// Filter Types
export interface EntityFilters {
  country?: string;
  type?: EntityType;
  scoreMin?: number;
  scoreMax?: number;
  search?: string;
}

export interface AlertFilters {
  severity?: AlertSeverity;
  country?: string;
  search?: string;
}

export interface FieldNoteFilters {
  tag?: string;
  country?: string;
  search?: string;
}

// Risk Pillar Types
export type RiskPillarType = "regulatory" | "labor" | "political" | "sanctions";

export interface RiskPillar {
  id: RiskPillarType;
  name: string;
  score: number;
  previousScore: number;
  alertCount: number;
  trend: number[]; // 12 months of data
  description: string;
}

export interface CountryPillarRisk {
  countryCode: string;
  countryName: string;
  flag: string;
  regulatory: number;
  labor: number;
  political: number;
  sanctions: number;
  overall: number;
}

export interface MonthlyRiskTrend {
  month: string;
  regulatory: number;
  labor: number;
  political: number;
  sanctions: number;
  overall: number;
}

export interface AlertsByPillar {
  pillar: RiskPillarType;
  name: string;
  count: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
}
