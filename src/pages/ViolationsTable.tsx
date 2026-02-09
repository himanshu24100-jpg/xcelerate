import { useState, useMemo } from "react";
import { usePlots, PlotRow } from "@/hooks/usePlots";
import { StatusBadge } from "@/components/StatusBadge";
import { MapPin, ArrowUpDown, Search, Eye, Database } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

type PlotStatus = "compliant" | "warning" | "violation";
type SortKey = "plot_code" | "status" | "region" | "deviation_percent" | "allottee";
type SortDir = "asc" | "desc";

const statusOrder: Record<PlotStatus, number> = { violation: 0, warning: 1, compliant: 2 };

const ViolationsTable = () => {
  const { data: plots = [], isLoading } = usePlots();
  const [sortKey, setSortKey] = useState<SortKey>("status");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [statusFilter, setStatusFilter] = useState<PlotStatus | "all">("all");
  const [search, setSearch] = useState("");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => d === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const filtered = useMemo(() => {
    let result = [...plots];

    if (statusFilter !== "all") {
      result = result.filter(p => p.status === statusFilter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.plot_code.toLowerCase().includes(q) ||
        p.allottee.toLowerCase().includes(q) ||
        (p.region?.name ?? "").toLowerCase().includes(q) ||
        (p.violation_type && p.violation_type.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case "plot_code":
          cmp = a.plot_code.localeCompare(b.plot_code);
          break;
        case "status":
          cmp = statusOrder[a.status] - statusOrder[b.status];
          break;
        case "region":
          cmp = (a.region?.name ?? "").localeCompare(b.region?.name ?? "");
          break;
        case "deviation_percent":
          cmp = Math.abs(b.deviation_percent) - Math.abs(a.deviation_percent);
          break;
        case "allottee":
          cmp = a.allottee.localeCompare(b.allottee);
          break;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return result;
  }, [plots, statusFilter, search, sortKey, sortDir]);

  const statusCounts = useMemo(() => ({
    all: plots.length,
    violation: plots.filter(p => p.status === "violation").length,
    warning: plots.filter(p => p.status === "warning").length,
    compliant: plots.filter(p => p.status === "compliant").length,
  }), [plots]);

  if (isLoading) {
    return (
      <div className="p-6 lg:p-8 space-y-6 max-w-[1440px] mx-auto">
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight text-foreground">Violations & Compliance Register</h1>
          <p className="text-sm text-muted-foreground">Loading data...</p>
        </div>
        <div className="rounded-lg border bg-card p-6 animate-pulse">
          <div className="h-4 w-48 bg-secondary rounded mb-4" />
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-10 bg-secondary rounded" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            Violations & Compliance Register
          </h1>
          <p className="text-sm text-muted-foreground">
            Sortable overview of all monitored plots with status, deviation, and violation type
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 rounded-lg bg-secondary/60 px-3 py-1.5">
          <Database className="h-3 w-3 text-muted-foreground" />
          <span className="text-2xs text-muted-foreground font-medium">Live Database</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-0.5 rounded-lg border bg-secondary/30 p-0.5">
          {(["all", "violation", "warning", "compliant"] as const).map(key => (
            <button
              key={key}
              onClick={() => setStatusFilter(key)}
              className={cn(
                "rounded-md px-3 py-1.5 text-2xs font-semibold transition-all duration-150",
                statusFilter === key
                  ? "bg-card text-card-foreground shadow-sm"
                  : "text-muted-foreground hover:text-secondary-foreground"
              )}
            >
              {key === "all" ? "All" : key.charAt(0).toUpperCase() + key.slice(1)}
              <span className="ml-1.5 font-mono text-muted-foreground/60">{statusCounts[key]}</span>
            </button>
          ))}
        </div>
        <div className="flex-1" />
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search plots…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="h-8 w-56 rounded-lg border bg-card pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-secondary/25">
                <SortableHeader label="Plot ID" sortKey="plot_code" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortableHeader label="Allottee" sortKey="allottee" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortableHeader label="Region" sortKey="region" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortableHeader label="Status" sortKey="status" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortableHeader label="Deviation" sortKey="deviation_percent" currentKey={sortKey} dir={sortDir} onSort={handleSort} align="right" />
                <th className="px-6 py-3 text-left text-2xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Violation Type</th>
                <th className="px-6 py-3 text-left text-2xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Industry</th>
                <th className="px-6 py-3 text-right text-2xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Area (m²)</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map(plot => (
                <tr
                  key={plot.id}
                  className={cn(
                    "table-row-hover transition-colors",
                    plot.status === "violation" ? "severity-border-violation" :
                    plot.status === "warning" ? "severity-border-warning" : "severity-border-compliant"
                  )}
                >
                  <td className="px-6 py-3 text-sm font-mono font-semibold text-card-foreground">{plot.plot_code}</td>
                  <td className="px-6 py-3 text-sm text-card-foreground font-medium">{plot.allottee}</td>
                  <td className="px-6 py-3">
                    <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3 flex-shrink-0" />
                      <span className="truncate max-w-[160px]">{plot.region?.name?.replace(" Industrial Area", "") ?? "—"}</span>
                    </span>
                  </td>
                  <td className="px-6 py-3"><StatusBadge status={plot.status} /></td>
                  <td className="px-6 py-3 text-right">
                    <span className={cn(
                      "text-sm font-mono font-bold tabular-nums",
                      plot.status === "violation" ? "text-status-violation" :
                      plot.status === "warning" ? "text-status-warning" : "text-status-compliant"
                    )}>
                      {plot.deviation_percent > 0 ? "+" : ""}{plot.deviation_percent}%
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm text-muted-foreground">{plot.violation_type || "—"}</td>
                  <td className="px-6 py-3 text-sm text-muted-foreground truncate max-w-[140px]">{plot.industry_type ?? "—"}</td>
                  <td className="px-6 py-3 text-right">
                    <div className="text-xs font-mono tabular-nums text-card-foreground font-semibold">
                      {plot.allotted_area_sqm.toLocaleString()}
                    </div>
                    <div className={cn(
                      "text-2xs font-mono tabular-nums mt-0.5",
                      (plot.detected_area_sqm ?? 0) > plot.allotted_area_sqm ? "text-status-violation" :
                      (plot.detected_area_sqm ?? 0) < plot.allotted_area_sqm * 0.8 ? "text-status-warning" : "text-muted-foreground"
                    )}>
                      Det: {(plot.detected_area_sqm ?? 0).toLocaleString()}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Search className="h-8 w-8 text-muted-foreground/30 mb-3" />
            <p className="text-sm font-semibold text-muted-foreground">No plots match your criteria</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Adjust filters or search term</p>
          </div>
        )}

        <div className="flex items-center justify-between border-t bg-secondary/15 px-6 py-3">
          <span className="text-2xs text-muted-foreground font-medium">
            Showing <span className="font-mono font-semibold">{filtered.length}</span> of{" "}
            <span className="font-mono font-semibold">{plots.length}</span> plots
          </span>
          <Link to="/map" className="inline-flex items-center gap-1.5 text-2xs font-semibold text-primary hover:underline transition-colors">
            <Eye className="h-3 w-3" />
            View on Map
          </Link>
        </div>
      </div>
    </div>
  );
};

const SortableHeader = ({
  label, sortKey, currentKey, dir, onSort, align = "left",
}: {
  label: string; sortKey: SortKey; currentKey: SortKey; dir: SortDir;
  onSort: (key: SortKey) => void; align?: "left" | "right";
}) => {
  const active = currentKey === sortKey;
  return (
    <th
      className={cn(
        "px-6 py-3 text-2xs font-semibold uppercase tracking-[0.12em] cursor-pointer select-none transition-colors hover:text-foreground",
        active ? "text-foreground" : "text-muted-foreground",
        align === "right" ? "text-right" : "text-left"
      )}
      onClick={() => onSort(sortKey)}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        <ArrowUpDown className={cn("h-3 w-3 transition-opacity", active ? "opacity-100" : "opacity-25")} />
      </span>
    </th>
  );
};

export default ViolationsTable;
