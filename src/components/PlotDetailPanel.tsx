import { PlotData } from "@/data/types";
import { StatusBadge } from "./StatusBadge";
import { X, MapPin, Calendar, Building2, Ruler, TrendingDown, TrendingUp, FileText } from "lucide-react";

interface PlotDetailPanelProps {
  plot: PlotData;
  onClose: () => void;
}

export const PlotDetailPanel = ({ plot, onClose }: PlotDetailPanelProps) => {
  const areaChange = plot.detectedArea - plot.allottedArea;
  const isOveruse = areaChange > 0;

  return (
    <div className="flex h-full flex-col border-l bg-card animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-5 py-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-card-foreground">{plot.id}</h2>
            <StatusBadge status={plot.status} />
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">{plot.name} — {plot.region}</p>
        </div>
        <button onClick={onClose} className="rounded-md p-1.5 hover:bg-secondary text-muted-foreground">
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto px-5 py-4 space-y-6">
        {/* Basic Info */}
        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Plot Information</h3>
          <div className="grid grid-cols-2 gap-3">
            <InfoItem icon={Building2} label="Allottee" value={plot.allottee} />
            <InfoItem icon={MapPin} label="Industry" value={plot.industryType} />
            <InfoItem icon={Calendar} label="Allotment Date" value={new Date(plot.allotmentDate).toLocaleDateString("en-IN")} />
            <InfoItem icon={Calendar} label="Last Survey" value={new Date(plot.lastSurveyDate).toLocaleDateString("en-IN")} />
          </div>
        </section>

        {/* Area Comparison */}
        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Area Analysis</h3>
          <div className="rounded-lg border bg-secondary/30 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Approved Area</span>
              <span className="text-sm font-semibold font-mono">{plot.allottedArea.toLocaleString()} m²</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Detected Area</span>
              <span className="text-sm font-semibold font-mono">{plot.detectedArea.toLocaleString()} m²</span>
            </div>
            <div className="border-t pt-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Deviation</span>
                <div className="flex items-center gap-1.5">
                  {isOveruse ? (
                    <TrendingUp className="h-4 w-4 text-status-violation" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-status-warning" />
                  )}
                  <span className={`text-sm font-bold font-mono ${
                    plot.status === "compliant" ? "text-status-compliant" :
                    plot.status === "warning" ? "text-status-warning" : "text-status-violation"
                  }`}>
                    {plot.deviationPercent > 0 ? "+" : ""}{plot.deviationPercent}%
                  </span>
                </div>
              </div>
              {/* Progress bar */}
              <div className="mt-2 h-2 rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    plot.status === "compliant" ? "bg-status-compliant" :
                    plot.status === "warning" ? "bg-status-warning" : "bg-status-violation"
                  }`}
                  style={{ width: `${Math.min(100, (plot.detectedArea / plot.allottedArea) * 100)}%` }}
                />
              </div>
              <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
                <span>0%</span>
                <span>Approved (100%)</span>
                <span>120%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Violation Info */}
        {plot.violationType && (
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Violation Detail</h3>
            <div className="rounded-lg border border-status-violation/20 bg-status-violation-bg p-4">
              <p className="text-sm font-semibold text-status-violation">{plot.violationType}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {Math.abs(areaChange).toLocaleString()} m² {isOveruse ? "excess" : "deficit"} detected
              </p>
            </div>
          </section>
        )}

        {/* Explanation */}
        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5" />
            Explainability Report
          </h3>
          <div className="rounded-lg border bg-secondary/30 p-4">
            <p className="text-sm leading-relaxed text-card-foreground">{plot.explanation}</p>
          </div>
        </section>
      </div>
    </div>
  );
};

const InfoItem = ({ icon: Icon, label, value }: { icon: typeof Building2; label: string; value: string }) => (
  <div className="flex items-start gap-2">
    <Icon className="mt-0.5 h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
    <div>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="text-sm font-medium text-card-foreground">{value}</p>
    </div>
  </div>
);
