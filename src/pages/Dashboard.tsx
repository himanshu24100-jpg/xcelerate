import { plots, dashboardMetrics } from "@/data/mockData";
import { StatsCard } from "@/components/StatsCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "react-router-dom";
import {
  BarChart3, ShieldCheck, AlertTriangle, ShieldAlert,
  MapPin, IndianRupee, Plane, ArrowRight, TrendingUp, Eye
} from "lucide-react";

const Dashboard = () => {
  const violationPlots = plots.filter(p => p.status === "violation");
  const warningPlots = plots.filter(p => p.status === "warning");
  const highRiskPlots = [...violationPlots, ...warningPlots];
  const complianceRate = Math.round((dashboardMetrics.compliant / dashboardMetrics.totalPlots) * 100);

  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          Monitoring Overview
        </h1>
        <p className="text-sm text-muted-foreground">
          Automated compliance status across {dashboardMetrics.totalPlots} monitored industrial plots
        </p>
      </div>

      {/* Alert banner if violations exist */}
      {dashboardMetrics.violation > 0 && (
        <div className="flex items-center gap-3 rounded-lg border border-status-violation/20 bg-status-violation-bg px-5 py-3 animate-fade-in">
          <ShieldAlert className="h-4 w-4 text-status-violation flex-shrink-0" />
          <p className="text-sm text-status-violation font-medium">
            {dashboardMetrics.violation} active violation{dashboardMetrics.violation > 1 ? "s" : ""} requiring immediate review
          </p>
          <Link
            to="/violations"
            className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-status-violation hover:underline"
          >
            View details
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      )}

      {/* Primary Stats — 4-column grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Plots Monitored"
          value={dashboardMetrics.totalPlots}
          subtitle={`${dashboardMetrics.totalAreaMonitored.toLocaleString()} m² total area`}
          icon={BarChart3}
        />
        <StatsCard
          title="Compliant"
          value={dashboardMetrics.compliant}
          subtitle={`${complianceRate}% compliance rate`}
          icon={ShieldCheck}
          variant="compliant"
        />
        <StatsCard
          title="Warnings"
          value={dashboardMetrics.warning}
          subtitle="Underutilization detected"
          icon={AlertTriangle}
          variant="warning"
        />
        <StatsCard
          title="Violations"
          value={dashboardMetrics.violation}
          subtitle="Immediate action required"
          icon={ShieldAlert}
          variant="violation"
        />
      </div>

      {/* Secondary Stats — 2-column */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StatsCard
          title="Estimated Cost Savings"
          value={`₹${(dashboardMetrics.estimatedSavings / 100000).toFixed(1)} Lakh`}
          subtitle="Compared to manual drone surveys"
          icon={IndianRupee}
        />
        <StatsCard
          title="Drone Surveys Replaced"
          value={dashboardMetrics.droneSurveysReplaced}
          subtitle="This fiscal year (FY 2025–26)"
          icon={Plane}
        />
      </div>

      {/* High Risk Plots Table */}
      <div className="rounded-lg border bg-card shadow-card overflow-hidden">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="text-sm font-semibold text-card-foreground">High-Risk Plots</h2>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {highRiskPlots.length} plots requiring immediate review or action
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/violations"
              className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground hover:bg-secondary/80 transition-colors"
            >
              <Eye className="h-3 w-3" />
              Full Table
            </Link>
            <Link
              to="/map"
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <MapPin className="h-3 w-3" />
              View on Map
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-secondary/40">
                <th className="px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Plot ID
                </th>
                <th className="px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Allottee
                </th>
                <th className="px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Region
                </th>
                <th className="px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Deviation
                </th>
                <th className="px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Issue
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {highRiskPlots.map(plot => (
                <tr key={plot.id} className="table-row-hover transition-colors">
                  <td className="px-6 py-3.5 text-sm font-mono font-semibold text-card-foreground">
                    {plot.id}
                  </td>
                  <td className="px-6 py-3.5 text-sm text-card-foreground">{plot.allottee}</td>
                  <td className="px-6 py-3.5">
                    <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3 flex-shrink-0" />
                      <span className="truncate">{plot.region}</span>
                    </span>
                  </td>
                  <td className="px-6 py-3.5">
                    <StatusBadge status={plot.status} />
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <span className={`text-sm font-mono font-bold tabular-nums ${
                      plot.status === "violation" ? "text-status-violation" : "text-status-warning"
                    }`}>
                      {plot.deviationPercent > 0 ? "+" : ""}{plot.deviationPercent}%
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-sm text-muted-foreground">
                    {plot.violationType || "—"}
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

export default Dashboard;
