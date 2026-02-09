import { usePlots } from "@/hooks/usePlots";
import { useDashboardMetrics } from "@/hooks/useDashboardMetrics";
import { StatsCard } from "@/components/StatsCard";
import { StatusBadge } from "@/components/StatusBadge";
import { ComplianceDonut } from "@/components/ComplianceDonut";
import { Link } from "react-router-dom";
import {
  BarChart3, ShieldCheck, AlertTriangle, ShieldAlert,
  MapPin, IndianRupee, Plane, ArrowRight, Eye, Database
} from "lucide-react";

const Dashboard = () => {
  const { data: plots = [], isLoading } = usePlots();
  const metrics = useDashboardMetrics(plots);

  const highRiskPlots = plots.filter(p => p.status === "violation" || p.status === "warning");
  const complianceRate = metrics.totalPlots > 0
    ? Math.round((metrics.compliant / metrics.totalPlots) * 100)
    : 0;

  if (isLoading) {
    return (
      <div className="p-6 lg:p-8 space-y-6 max-w-[1440px] mx-auto">
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight text-foreground">Monitoring Overview</h1>
          <p className="text-sm text-muted-foreground">Loading monitoring data...</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="rounded-lg border bg-card p-5 shadow-card animate-pulse">
              <div className="h-4 w-24 bg-secondary rounded mb-3" />
              <div className="h-8 w-16 bg-secondary rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            Monitoring Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Automated compliance status across {metrics.totalPlots} monitored industrial plots · {metrics.regionsCount} regions
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 rounded-lg bg-secondary/60 px-3 py-1.5">
          <Database className="h-3 w-3 text-muted-foreground" />
          <span className="text-2xs text-muted-foreground font-medium">
            Source: Google Maps Satellite + Sentinel-2
          </span>
        </div>
      </div>

      {/* Alert banner */}
      {metrics.violation > 0 && (
        <div className="flex items-center gap-3 rounded-lg border border-status-violation/15 bg-status-violation-bg px-5 py-3 animate-fade-in">
          <ShieldAlert className="h-4 w-4 text-status-violation flex-shrink-0" />
          <p className="text-sm text-status-violation font-semibold">
            {metrics.violation} active violation{metrics.violation > 1 ? "s" : ""} requiring immediate review
          </p>
          <Link
            to="/violations"
            className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-status-violation hover:underline transition-colors"
          >
            View details
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      )}

      {/* Primary Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Plots Monitored" value={metrics.totalPlots} subtitle={`${metrics.totalAreaMonitored.toLocaleString()} m² total area`} icon={BarChart3} />
        <StatsCard title="Compliant" value={metrics.compliant} subtitle={`${complianceRate}% compliance rate`} icon={ShieldCheck} variant="compliant" />
        <StatsCard title="Warnings" value={metrics.warning} subtitle="Underutilization detected" icon={AlertTriangle} variant="warning" />
        <StatsCard title="Violations" value={metrics.violation} subtitle="Immediate action required" icon={ShieldAlert} variant="violation" />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        <div className="rounded-lg border bg-card p-5 shadow-card flex flex-col justify-center">
          <h2 className="text-2xs font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-4">
            Compliance Distribution
          </h2>
          <ComplianceDonut compliant={metrics.compliant} warning={metrics.warning} violation={metrics.violation} />
        </div>

        <StatsCard
          title="Estimated Cost Savings"
          value={`₹${(metrics.estimatedSavings / 100000).toFixed(1)}L`}
          subtitle="Compared to manual drone surveys"
          icon={IndianRupee}
        />

        <StatsCard
          title="Drone Surveys Replaced"
          value={metrics.droneSurveysReplaced}
          subtitle="This fiscal year (FY 2025–26)"
          icon={Plane}
        />

        <div className="rounded-lg border bg-card p-5 shadow-card flex flex-col justify-center">
          <h2 className="text-2xs font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-3">
            Quick Summary
          </h2>
          <div className="space-y-3">
            <QuickStat label="Avg. Deviation" value={`${metrics.avgDeviation}%`} />
            <QuickStat label="Regions Covered" value={String(metrics.regionsCount)} />
            <QuickStat
              label="Last Survey"
              value={metrics.lastSurveyDate
                ? new Date(metrics.lastSurveyDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
                : "—"}
            />
          </div>
        </div>
      </div>

      {/* High Risk Plots Table */}
      <div className="rounded-lg border bg-card shadow-card overflow-hidden">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="text-sm font-bold text-card-foreground tracking-tight">
              High-Risk Plots
            </h2>
            <p className="text-2xs text-muted-foreground mt-0.5">
              {highRiskPlots.length} plots requiring review or corrective action
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/violations"
              className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground hover:bg-secondary/80 transition-colors"
            >
              <Eye className="h-3 w-3" />
              Full Register
            </Link>
            <Link
              to="/map"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <MapPin className="h-3 w-3" />
              View on Map
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-secondary/30">
                {["Plot ID", "Allottee", "Region", "Status", "Deviation", "Issue"].map(h => (
                  <th
                    key={h}
                    className={`px-6 py-3 text-2xs font-semibold uppercase tracking-[0.12em] text-muted-foreground ${
                      h === "Deviation" ? "text-right" : "text-left"
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {highRiskPlots.map(plot => (
                <tr
                  key={plot.id}
                  className={`table-row-hover transition-colors ${
                    plot.status === "violation" ? "severity-border-violation" : "severity-border-warning"
                  }`}
                >
                  <td className="px-6 py-3.5 text-sm font-mono font-semibold text-card-foreground">
                    {plot.plot_code}
                  </td>
                  <td className="px-6 py-3.5 text-sm text-card-foreground font-medium">
                    {plot.allottee}
                  </td>
                  <td className="px-6 py-3.5">
                    <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3 flex-shrink-0" />
                      <span className="truncate">{plot.region?.name?.replace(" Industrial Area", "") ?? "—"}</span>
                    </span>
                  </td>
                  <td className="px-6 py-3.5">
                    <StatusBadge status={plot.status} />
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <span className={`text-sm font-mono font-bold tabular-nums ${
                      plot.status === "violation" ? "text-status-violation" : "text-status-warning"
                    }`}>
                      {plot.deviation_percent > 0 ? "+" : ""}{plot.deviation_percent}%
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-sm text-muted-foreground">
                    {plot.violation_type || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const QuickStat = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between">
    <span className="text-xs text-muted-foreground">{label}</span>
    <span className="text-sm font-bold tabular-nums text-card-foreground font-mono tracking-tight">{value}</span>
  </div>
);

export default Dashboard;
