import { useState, useEffect, useRef, useCallback } from "react";
import L from "leaflet";
import { regions, plots } from "@/data/mockData";
import { PlotData, PlotStatus } from "@/data/types";
import { PlotDetailPanel } from "@/components/PlotDetailPanel";
import { StatusBadge } from "@/components/StatusBadge";
import "leaflet/dist/leaflet.css";

const statusColors: Record<PlotStatus, { fill: string; stroke: string }> = {
  compliant: { fill: "rgba(34, 150, 79, 0.25)", stroke: "#22964f" },
  warning: { fill: "rgba(234, 170, 0, 0.30)", stroke: "#d97706" },
  violation: { fill: "rgba(220, 38, 38, 0.30)", stroke: "#dc2626" },
};

const RegionSelector = ({
  selectedRegion,
  onSelect,
}: {
  selectedRegion: string;
  onSelect: (id: string) => void;
}) => (
  <div className="flex flex-wrap gap-2">
    <button
      onClick={() => onSelect("all")}
      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
        selectedRegion === "all"
          ? "bg-primary text-primary-foreground"
          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
      }`}
    >
      All Regions
    </button>
    {regions.map((r) => (
      <button
        key={r.id}
        onClick={() => onSelect(r.id)}
        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
          selectedRegion === r.id
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
        }`}
      >
        {r.name}
      </button>
    ))}
  </div>
);

const MapView = () => {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedPlot, setSelectedPlot] = useState<PlotData | null>(null);
  const [statusFilter, setStatusFilter] = useState<PlotStatus | "all">("all");
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const polygonsRef = useRef<L.Polygon[]>([]);

  const region = regions.find((r) => r.id === selectedRegion);
  const mapCenter: [number, number] = region ? region.center : [21.2514, 81.6296];
  const mapZoom = region ? region.zoom : 14;

  const filteredPlots = plots.filter((p) => {
    const regionMatch =
      selectedRegion === "all" || p.region === regions.find((r) => r.id === selectedRegion)?.name;
    const statusMatch = statusFilter === "all" || p.status === statusFilter;
    return regionMatch && statusMatch;
  });

  const handlePlotClick = useCallback((plot: PlotData) => {
    setSelectedPlot(plot);
  }, []);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: mapCenter,
      zoom: mapZoom,
      scrollWheelZoom: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // Only init once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fly to region when selection changes
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.flyTo(mapCenter, mapZoom, { duration: 1 });
  }, [mapCenter, mapZoom]);

  // Update polygons when filters change
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing polygons
    polygonsRef.current.forEach((p) => p.remove());
    polygonsRef.current = [];

    // Add new polygons
    filteredPlots.forEach((plot) => {
      const colors = statusColors[plot.status];
      const polygon = L.polygon(plot.coordinates, {
        color: colors.stroke,
        fillColor: colors.fill,
        fillOpacity: 0.5,
        weight: 2,
      }).addTo(mapRef.current!);

      polygon.bindTooltip(
        `<div style="font-size:12px"><strong>${plot.id}</strong> — ${plot.name}<br/>${plot.allottee}<br/>Status: ${plot.status.charAt(0).toUpperCase() + plot.status.slice(1)}</div>`,
        { direction: "top", offset: [0, -10], sticky: true }
      );

      polygon.on("click", () => handlePlotClick(plot));

      polygonsRef.current.push(polygon);
    });
  }, [filteredPlots, handlePlotClick]);

  // Invalidate map size when panel opens/closes
  useEffect(() => {
    if (!mapRef.current) return;
    setTimeout(() => mapRef.current?.invalidateSize(), 300);
  }, [selectedPlot]);

  return (
    <div className="flex h-full">
      {/* Map area */}
      <div className="flex flex-1 flex-col">
        {/* Controls bar */}
        <div className="flex flex-wrap items-center gap-4 border-b bg-card px-5 py-3">
          <RegionSelector selectedRegion={selectedRegion} onSelect={setSelectedRegion} />
          <div className="h-6 w-px bg-border" />
          <div className="flex gap-1.5">
            {(["all", "compliant", "warning", "violation"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  statusFilter === s
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {s === "all" ? "All Status" : <StatusBadge status={s} size="sm" />}
              </button>
            ))}
          </div>
        </div>

        {/* Map */}
        <div className="flex-1 relative">
          <div ref={mapContainerRef} className="h-full w-full z-0" />

          {/* Legend */}
          <div className="absolute bottom-4 left-4 z-[1000] rounded-lg border bg-card/95 backdrop-blur-sm px-4 py-3 shadow-md">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">Legend</p>
            <div className="space-y-1.5">
              <LegendItem color="#22964f" label="Compliant — No deviation" />
              <LegendItem color="#d97706" label="Warning — Underutilization" />
              <LegendItem color="#dc2626" label="Violation — Encroachment" />
            </div>
          </div>

          {/* Plot count */}
          <div className="absolute top-4 right-4 z-[1000] rounded-lg border bg-card/95 backdrop-blur-sm px-3 py-2 shadow-md">
            <p className="text-xs font-medium text-card-foreground">
              {filteredPlots.length} plot{filteredPlots.length !== 1 ? "s" : ""} displayed
            </p>
          </div>
        </div>
      </div>

      {/* Detail Panel */}
      {selectedPlot && (
        <div className="w-[400px] flex-shrink-0 overflow-hidden">
          <PlotDetailPanel plot={selectedPlot} onClose={() => setSelectedPlot(null)} />
        </div>
      )}
    </div>
  );
};

const LegendItem = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center gap-2">
    <div className="h-3 w-3 rounded-sm border" style={{ backgroundColor: color, borderColor: color }} />
    <span className="text-xs text-muted-foreground">{label}</span>
  </div>
);

export default MapView;
