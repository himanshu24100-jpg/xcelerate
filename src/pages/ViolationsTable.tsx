import { useState, useMemo } from "react";
import { plots } from "@/data/mockData";
import { PlotData, PlotStatus } from "@/data/types";
import { StatusBadge } from "@/components/StatusBadge";
import { MapPin, ArrowUpDown, ChevronDown, Search, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

type SortKey = "id" | "status" | "region" | "deviationPercent" | "allottee";
type SortDir = "asc" | "desc";

const statusOrder: Record<PlotStatus, number> = { violation: 0, warning: 1, compliant: 2 };

const ViolationsTable = () => {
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
        p.id.toLowerCase().includes(q) ||
        p.allottee.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        (p.violationType && p.violationType.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case "id":
          cmp = a.id.localeCompare(b.id);
          break;
        case "status":
          cmp = statusOrder[a.status] - statusOrder[b.status];
          break;
        case "region":
          cmp = a.region.localeCompare(b.region);
          break;
        case "deviationPercent":
          cmp = Math.abs(b.deviationPercent) - Math.abs(a.deviationPercent);
          break;
        case "allottee":
          cmp = a.allottee.localeCompare(b.allottee);
          break;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return result;
  }, [statusFilter, search, sortKey, sortDir]);

  const statusCounts = useMemo(() => ({
    all: plots.length,
    violation: plots.filter(p => p.status === "violation").length,
    warning: plots.filter(p => p.status === "warning").length,
    compliant: plots.filter(p => p.status === "compliant").length,
  }), []);

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          Violations & Compliance Register
        </h1>
        <p className="text-sm text-muted-foreground">
          Sortable overview of all monitored plots with status, deviation, and violation type
        </p>
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Status tabs */}
        <div className="flex gap-1 rounded-lg border bg-secondary/40 p-0.5">
          {(["all", "violation", "warning", "compliant"] as const).map(key => (
            <button
              key={key}
              onClick={() => setStatusFilter(key)}
              className={cn(
                "rounded-md px-3 py-1.5 text-[11px] font-semibold transition-colors",
                statusFilter === key
                  ? "bg-card text-card-foreground shadow-sm"
                  : "text-muted-foreground hover:text-secondary-foreground"
              )}
            >
              {key === "all" ? "All" : key.charAt(0).toUpperCase() + key.slice(1)}
              <span className="ml-1.5 text-[10px] font-mono text-muted-foreground">
                {statusCounts[key]}
              </span>
            </button>
          ))}
        </div>

        <div className="flex-1" />

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search plots…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="h-8 w-60 rounded-md border bg-card pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-secondary/40">
                <SortableHeader label="Plot ID" sortKey="id" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortableHeader label="Allottee" sortKey="allottee" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortableHeader label="Region" sortKey="region" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortableHeader label="Status" sortKey="status" currentKey={sortKey} dir={sortDir} onSort={handleSort} />
                <SortableHeader label="Deviation" sortKey="deviationPercent" currentKey={sortKey} dir={sortDir} onSort={handleSort} align="right" />
                <th className="px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Violation Type
                </th>
                <th className="px-6 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Industry
                </th>
                <th className="px-6 py-3 text-right text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Area (m²)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map(plot => (
                <tr key={plot.id} className="table-row-hover transition-colors">
                  <td className="px-6 py-3 text-sm font-mono font-semibold text-card-foreground">
                    {plot.id}
                  </td>
                  <td className="px-6 py-3 text-sm text-card-foreground">{plot.allottee}</td>
                  <td className="px-6 py-3">
                    <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3 flex-shrink-0" />
                      <span className="truncate max-w-[180px]">{plot.region}</span>
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <StatusBadge status={plot.status} />
                  </td>
                  <td className="px-6 py-3 text-right">
                    <span className={cn(
                      "text-sm font-mono font-bold tabular-nums",
                      plot.status === "violation" ? "text-status-violation" :
                      plot.status === "warning" ? "text-status-warning" : "text-status-compliant"
                    )}>
                      {plot.deviationPercent > 0 ? "+" : ""}{plot.deviationPercent}%
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm text-muted-foreground">
                    {plot.violationType || "—"}
                  </td>
                  <td className="px-6 py-3 text-sm text-muted-foreground truncate max-w-[160px]">
                    {plot.industryType}
                  </td>
                  <td className="px-6 py-3 text-right">
                    <div className="text-xs font-mono tabular-nums text-card-foreground">
                      {plot.allottedArea.toLocaleString()}
                    </div>
                    <div className={cn(
                      "text-[10px] font-mono tabular-nums",
                      plot.detectedArea > plot.allottedArea ? "text-status-violation" :
                      plot.detectedArea < plot.allottedArea * 0.8 ? "text-status-warning" : "text-muted-foreground"
                    )}>
                      Detected: {plot.detectedArea.toLocaleString()}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Search className="h-8 w-8 text-muted-foreground/40 mb-3" />
            <p className="text-sm font-medium text-muted-foreground">No plots match your criteria</p>
            <p className="text-xs text-muted-foreground/70 mt-0.5">Adjust filters or search term</p>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t bg-secondary/20 px-6 py-3">
          <span className="text-[11px] text-muted-foreground">
            Showing {filtered.length} of {plots.length} plots
          </span>
          <Link
            to="/map"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-primary hover:underline"
          >
            <Eye className="h-3 w-3" />
            View on Map
          </Link>
        </div>
      </div>
    </div>
  );
};

const SortableHeader = ({
  label,
  sortKey,
  currentKey,
  dir,
  onSort,
  align = "left",
}: {
  label: string;
  sortKey: SortKey;
  currentKey: SortKey;
  dir: SortDir;
  onSort: (key: SortKey) => void;
  align?: "left" | "right";
}) => {
  const active = currentKey === sortKey;
  return (
    <th
      className={cn(
        "px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.1em] cursor-pointer select-none transition-colors hover:text-foreground",
        active ? "text-foreground" : "text-muted-foreground",
        align === "right" ? "text-right" : "text-left"
      )}
      onClick={() => onSort(sortKey)}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        <ArrowUpDown className={cn(
          "h-3 w-3 transition-opacity",
          active ? "opacity-100" : "opacity-30"
        )} />
      </span>
    </th>
  );
};

export default ViolationsTable;
