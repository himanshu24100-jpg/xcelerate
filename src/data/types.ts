export type PlotStatus = "compliant" | "warning" | "violation";

export interface PlotData {
  id: string;
  name: string;
  region: string;
  allottee: string;
  allottedArea: number; // in sq meters
  detectedArea: number;
  status: PlotStatus;
  deviationPercent: number;
  violationType: string | null;
  explanation: string;
  coordinates: [number, number][]; // polygon coordinates [lat, lng]
  center: [number, number];
  allotmentDate: string;
  lastSurveyDate: string;
  industryType: string;
}

export interface RegionData {
  id: string;
  name: string;
  center: [number, number];
  zoom: number;
}

export interface DashboardMetrics {
  totalPlots: number;
  compliant: number;
  warning: number;
  violation: number;
  totalAreaMonitored: number;
  estimatedSavings: number;
  droneSurveysReplaced: number;
  lastUpdated: string;
}
