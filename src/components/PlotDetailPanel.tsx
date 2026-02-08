import { PlotData } from "@/data/types";
import { StatusBadge } from "./StatusBadge";
import { X, MapPin, Calendar, Building2, Ruler, TrendingDown, TrendingUp, FileText, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface PlotDetailPanelProps {
  plot: PlotData;
  onClose: () => void;
}

export const PlotDetailPanel = ({ plot, onClose }: PlotDetailPanelProps) => {
  const areaChange = plot.detectedArea - plot.allottedArea;
  const isOveruse = areaChange > 0;
  const usagePercent = Math.round((plot.detectedArea / plot.allottedArea) * 100);

  return (
    <div className="flex h-full flex-col border-l bg-card animate-slide-in-right">
      {/* Header */}
      <div className="flex items-start justify-between border-b px-5 py-4 bg-secondary/30">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-card-foreground tracking-tight">{plot.id}</h2>
            <StatusBadge status={plot.status} />
          </div>
          <p className="text-xs text-muted-foreground">{plot.name} — {plot.region}</p>
        </div>
        <button
          onClick={onClose}
          className="rounded-md p-1.5 hover:bg-secondary text-muted-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto px-5 py-5 space-y-6 custom-scrollbar">
        {/* Basic Info Grid */}
        <section className="space-y-3">
          <SectionLabel>Plot Information</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            <InfoItem icon={Building2} label="Allottee" value={plot.allottee} />
            <InfoItem icon={MapPin} label="Industry" value={plot.industryType} />
            <InfoItem
              icon={Calendar}
              label="Allotment Date"
              value={new Date(plot.allotmentDate).toLocaleDateString("en-IN", {
                day: "2-digit", month: "short", year: "numeric"
              })}
            />
            <InfoItem
              icon={Calendar}
              label="Last Survey"
              value={new Date(plot.lastSurveyDate).toLocaleDateString("en-IN", {
                day: "2-digit", month: "short", year: "numeric"
              })}
            />
          </div>
        </section>

        {/* Area Analysis */}
        <section className="space-y-3">
          <SectionLabel>Area Analysis</SectionLabel>
          <div className="rounded-lg border bg-secondary/20 divide-y">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs text-muted-foreground font-medium">Approved Area</span>
              <span className="text-sm font-bold font-mono tabular-nums text-card-foreground">
                {plot.allottedArea.toLocaleString()} m²
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs text-muted-foreground font-medium">Detected Area</span>
              <span className="text-sm font-bold font-mono tabular-nums text-card-foreground">
                {plot.detectedArea.toLocaleString()} m²
              </span>
            </div>
            <div className="px-4 py-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground">Deviation</span>
                <div className="flex items-center gap-1.5">
                  {isOveruse ? (
                    <TrendingUp className="h-3.5 w-3.5 text-status-violation" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5 text-status-warning" />
                  )}
                  <span className={cn(
                    "text-sm font-bold font-mono tabular-nums",
                    plot.status === "compliant" ? "text-status-compliant" :
                    plot.status === "warning" ? "text-status-warning" : "text-status-violation"
                  )}>
                    {plot.deviationPercent > 0 ? "+" : ""}{plot.deviationPercent}%
                  </span>
                </div>
              </div>
              {/* Usage bar */}
              <div className="relative h-2 rounded-full bg-secondary overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    plot.status === "compliant" ? "bg-status-compliant" :
                    plot.status === "warning" ? "bg-status-warning" : "bg-status-violation"
                  )}
                  style={{ width: `${Math.min(100, usagePercent)}%` }}
                />
                {/* 100% marker */}
                <div className="absolute top-0 bottom-0 border-r-2 border-foreground/20" style={{ left: "100%" }} />
              </div>
              <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                <span>0%</span>
                <span>{usagePercent}% used</span>
              </div>
            </div>
          </div>
        </section>

        {/* Violation Detail */}
        {plot.violationType && (
          <section className="space-y-3">
            <SectionLabel>Violation Detail</SectionLabel>
            <div className="rounded-lg border border-status-violation/15 bg-status-violation-bg px-4 py-3 space-y-1.5">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-3.5 w-3.5 text-status-violation flex-shrink-0" />
                <p className="text-xs font-bold text-status-violation uppercase tracking-wide">
                  {plot.violationType}
                </p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pl-5">
                {Math.abs(areaChange).toLocaleString()} m² {isOveruse ? "excess usage" : "deficit"} detected
              </p>
            </div>
          </section>
        )}

        {/* Explainability Report */}
        <section className="space-y-3">
          <SectionLabel icon={FileText}>Explainability Report</SectionLabel>
          <div className="rounded-lg border bg-secondary/20 px-4 py-3">
            <p className="text-sm leading-relaxed text-card-foreground">
              {plot.explanation}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

const SectionLabel = ({
  children,
  icon: Icon,
}: {
  children: React.ReactNode;
  icon?: typeof FileText;
}) => (
  <h3 className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
    {Icon && <Icon className="h-3 w-3" />}
    {children}
  </h3>
);

const InfoItem = ({ icon: Icon, label, value }: { icon: typeof Building2; label: string; value: string }) => (
  <div className="flex items-start gap-2">
    <Icon className="mt-0.5 h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground font-medium">{label}</p>
      <p className="text-xs font-medium text-card-foreground truncate">{value}</p>
    </div>
  </div>
);
