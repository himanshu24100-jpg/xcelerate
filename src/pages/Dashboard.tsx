import { plots, dashboardMetrics } from "@/data/mockData";
import { StatsCard } from "@/components/StatsCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "react-router-dom";
import {
  BarChart3, ShieldCheck, AlertTriangle, ShieldAlert,
  MapPin, IndianRupee, Plane, ArrowRight
} from "lucide-react";

const Dashboard = () => {
  const violationPlots = plots.filter(p => p.status === "violation");
  const warningPlots = plots.filter(p => p.status === "warning");
  const highRiskPlots = [...violationPlots, ...warningPlots];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Monitoring Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Automated compliance overview across {dashboardMetrics.totalPlots} industrial plots
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Plots Monitored"
          value={dashboardMetrics.totalPlots}
          subtitle={`${dashboardMetrics.totalAreaMonitored.toLocaleString()} m² total area`}
          icon={BarChart3}
        />
        <StatsCard
          title="Compliant"
          value={dashboardMetrics.compliant}
          subtitle={`${Math.round((dashboardMetrics.compliant / dashboardMetrics.totalPlots) * 100)}% compliance rate`}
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

      {/* Savings Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StatsCard
          title="Est. Cost Savings"
          value={`₹${(dashboardMetrics.estimatedSavings / 100000).toFixed(1)} Lakh`}
          subtitle="Compared to manual drone surveys"
          icon={IndianRupee}
        />
        <StatsCard
          title="Drone Surveys Replaced"
          value={dashboardMetrics.droneSurveysReplaced}
          subtitle="This fiscal year"
          icon={Plane}
        />
      </div>

      {/* High Risk Plots Table */}
      <div className="rounded-lg border bg-card">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-card-foreground">High-Risk Plots</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Plots requiring immediate review or action</p>
          </div>
          <Link
            to="/map"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            View on Map
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-secondary/40">
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Plot ID</th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Allottee</th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Region</th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Deviation</th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Issue</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {highRiskPlots.map(plot => (
                <tr key={plot.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-5 py-3 text-sm font-mono font-medium text-card-foreground">{plot.id}</td>
                  <td className="px-5 py-3 text-sm text-card-foreground">{plot.allottee}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {plot.region}
                    </span>
                  </td>
                  <td className="px-5 py-3"><StatusBadge status={plot.status} /></td>
                  <td className="px-5 py-3 text-sm font-mono font-medium">
                    <span className={plot.status === "violation" ? "text-status-violation" : "text-status-warning"}>
                      {plot.deviationPercent > 0 ? "+" : ""}{plot.deviationPercent}%
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{plot.violationType || "—"}</td>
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
