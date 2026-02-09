import { PlotRow } from "@/hooks/usePlots";
import { StatusBadge } from "./StatusBadge";
import { X, MapPin, Calendar, Building2, TrendingDown, TrendingUp, FileText, AlertCircle, Satellite, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface PlotDetailPanelProps {
  plot: PlotRow;
  onClose: () => void;
}

export const PlotDetailPanel = ({ plot, onClose }: PlotDetailPanelProps) => {
  const detectedArea = plot.detected_area_sqm ?? 0;
  const areaChange = detectedArea - plot.allotted_area_sqm;
  const isOveruse = areaChange > 0;
  const usagePercent = Math.round((detectedArea / plot.allotted_area_sqm) * 100);
  const confidencePercent = Math.round((plot.confidence_level ?? 0.85) * 100);

  return (
    <div className="flex h-full flex-col border-l bg-card animate-panel-slide">
      {/* Header */}
      <div className="flex items-start justify-between border-b px-5 py-4 bg-secondary/20">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-bold text-card-foreground tracking-tight font-mono">{plot.plot_code}</h2>
            <StatusBadge status={plot.status} />
          </div>
          <p className="text-xs text-muted-foreground leading-snug">
            {plot.name} · {plot.region?.name ?? "Unknown Region"}
          </p>
        </div>
        <button onClick={onClose} className="rounded-lg p-1.5 hover:bg-secondary text-muted-foreground transition-colors" aria-label="Close panel">
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-auto px-5 py-5 space-y-6 custom-scrollbar">
        {/* Data Source & Confidence */}
        <Section label="Data Source" icon={Satellite}>
          <div className="rounded-lg border bg-secondary/15 px-4 py-3 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Survey Source</span>
              <span className="font-medium text-card-foreground">{plot.survey_source ?? "Satellite"}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Confidence Level</span>
              <span className={cn(
                "font-bold font-mono tabular-nums",
                confidencePercent >= 90 ? "text-status-compliant" :
                confidencePercent >= 80 ? "text-status-warning" : "text-status-violation"
              )}>
                {confidencePercent}%
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Data Freshness</span>
              <span className="font-medium text-card-foreground">{plot.data_freshness_hours ?? 24}h</span>
            </div>
          </div>
        </Section>

        {/* Plot Information */}
        <Section label="Plot Information">
          <div className="grid grid-cols-2 gap-3">
            <InfoItem icon={Building2} label="Allottee" value={plot.allottee} />
            <InfoItem icon={MapPin} label="Industry" value={plot.industry_type ?? "—"} />
            <InfoItem
              icon={Calendar}
              label="Allotment"
              value={plot.allotment_date
                ? new Date(plot.allotment_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
                : "—"}
            />
            <InfoItem
              icon={Calendar}
              label="Last Survey"
              value={plot.last_survey_date
                ? new Date(plot.last_survey_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
                : "—"}
            />
          </div>
        </Section>

        {/* Area Analysis */}
        <Section label="Area Analysis">
          <div className="rounded-lg border bg-secondary/15 divide-y overflow-hidden">
            <AreaRow label="Approved Area" value={`${plot.allotted_area_sqm.toLocaleString()} m²`} />
            <AreaRow label="Detected Area" value={`${detectedArea.toLocaleString()} m²`} />

            <div className="px-4 py-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-2xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">Deviation</span>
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
                    {plot.deviation_percent > 0 ? "+" : ""}{plot.deviation_percent}%
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="relative h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      plot.status === "compliant" ? "bg-status-compliant" :
                      plot.status === "warning" ? "bg-status-warning" : "bg-status-violation"
                    )}
                    style={{ width: `${Math.min(100, usagePercent)}%` }}
                  />
                </div>
                <div className="flex justify-between text-2xs text-muted-foreground font-mono">
                  <span>0%</span>
                  <span className="font-semibold">{usagePercent}% utilized</span>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Violation Detail */}
        {plot.violation_type && (
          <Section label="Violation Detail">
            <div className="rounded-lg border border-status-violation/12 bg-status-violation-bg px-4 py-3.5 space-y-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-3.5 w-3.5 text-status-violation flex-shrink-0" />
                <p className="text-xs font-bold text-status-violation uppercase tracking-[0.06em]">
                  {plot.violation_type}
                </p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pl-[22px]">
                {Math.abs(areaChange).toLocaleString()} m² {isOveruse ? "excess usage" : "deficit"} detected
              </p>
            </div>
          </Section>
        )}

        {/* Explainability Report */}
        <Section label="Explainability Report" icon={FileText}>
          <div className="rounded-lg border bg-secondary/15 px-4 py-3.5">
            <p className="text-[13px] leading-relaxed text-card-foreground">
              {plot.explanation ?? "No detailed explanation available for this plot."}
            </p>
          </div>
          <p className="text-2xs text-muted-foreground/50 mt-2 italic">
            This assessment is auto-generated from satellite imagery analysis. Confidence: {confidencePercent}%.
          </p>
        </Section>

        {/* GPS Coordinates */}
        <Section label="Location Data" icon={MapPin}>
          <div className="rounded-lg border bg-secondary/15 px-4 py-3 space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Latitude</span>
              <span className="font-mono font-medium text-card-foreground tabular-nums">{plot.center_lat.toFixed(6)}°N</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Longitude</span>
              <span className="font-mono font-medium text-card-foreground tabular-nums">{plot.center_lng.toFixed(6)}°E</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Region</span>
              <span className="font-medium text-card-foreground">{plot.region?.name ?? "—"}</span>
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
};

/* --- Sub-components --- */

const Section = ({ label, icon: Icon, children }: { label: string; icon?: typeof FileText; children: React.ReactNode }) => (
  <section className="space-y-3">
    <h3 className="flex items-center gap-1.5 text-2xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
      {Icon && <Icon className="h-3 w-3" />}
      {label}
    </h3>
    {children}
  </section>
);

const InfoItem = ({ icon: Icon, label, value }: { icon: typeof Building2; label: string; value: string }) => (
  <div className="flex items-start gap-2">
    <Icon className="mt-0.5 h-3.5 w-3.5 text-muted-foreground/60 flex-shrink-0" />
    <div className="min-w-0">
      <p className="text-2xs uppercase tracking-[0.1em] text-muted-foreground/70 font-medium">{label}</p>
      <p className="text-xs font-medium text-card-foreground truncate mt-0.5">{value}</p>
    </div>
  </div>
);

const AreaRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between px-4 py-3">
    <span className="text-xs text-muted-foreground font-medium">{label}</span>
    <span className="text-sm font-bold font-mono tabular-nums text-card-foreground">{value}</span>
  </div>
);
