import { useMemo } from "react";
import { PlotRow } from "./usePlots";

export interface DashboardMetrics {
  totalPlots: number;
  compliant: number;
  warning: number;
  violation: number;
  totalAreaMonitored: number;
  avgDeviation: number;
  regionsCount: number;
  lastSurveyDate: string | null;
  estimatedSavings: number;
  droneSurveysReplaced: number;
}

export const useDashboardMetrics = (plots: PlotRow[]): DashboardMetrics => {
  return useMemo(() => {
    const compliant = plots.filter(p => p.status === "compliant").length;
    const warning = plots.filter(p => p.status === "warning").length;
    const violation = plots.filter(p => p.status === "violation").length;
    const totalArea = plots.reduce((sum, p) => sum + p.allotted_area_sqm, 0);
    const deviations = plots.map(p => Math.abs(p.deviation_percent));
    const avgDev = deviations.length > 0
      ? deviations.reduce((a, b) => a + b, 0) / deviations.length
      : 0;

    const uniqueRegions = new Set(plots.map(p => p.region_id).filter(Boolean));
    const surveyDates = plots.map(p => p.last_survey_date).filter(Boolean).sort();
    const lastSurvey = surveyDates.length > 0 ? surveyDates[surveyDates.length - 1] : null;

    return {
      totalPlots: plots.length,
      compliant,
      warning,
      violation,
      totalAreaMonitored: totalArea,
      avgDeviation: parseFloat(avgDev.toFixed(1)),
      regionsCount: uniqueRegions.size,
      lastSurveyDate: lastSurvey,
      estimatedSavings: plots.length * 185000, // estimated per-plot savings
      droneSurveysReplaced: plots.length * 2, // 2 surveys per plot per year
    };
  }, [plots]);
};
