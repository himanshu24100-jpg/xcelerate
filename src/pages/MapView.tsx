import { useState, useEffect, useRef, useCallback } from "react";
import L from "leaflet";
import { regions, plots } from "@/data/mockData";
import { PlotData, PlotStatus } from "@/data/types";
import { PlotDetailPanel } from "@/components/PlotDetailPanel";
import { StatusBadge } from "@/components/StatusBadge";
import { MapPin, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import "leaflet/dist/leaflet.css";

const statusColors: Record<PlotStatus, { fill: string; stroke: string }> = {
  compliant: { fill: "rgba(46, 125, 50, 0.20)", stroke: "#2E7D32" },
  warning: { fill: "rgba(249, 168, 37, 0.25)", stroke: "#F9A825" },
  violation: { fill: "rgba(198, 40, 40, 0.25)", stroke: "#C62828" },
};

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
      zoomControl: false,
    });

    // Add zoom control to top-right
    L.control.zoom({ position: "topright" }).addTo(map);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fly to region
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.flyTo(mapCenter, mapZoom, { duration: 0.8 });
  }, [mapCenter, mapZoom]);

  // Update polygons
  useEffect(() => {
    if (!mapRef.current) return;

    polygonsRef.current.forEach((p) => p.remove());
    polygonsRef.current = [];

    filteredPlots.forEach((plot) => {
      const colors = statusColors[plot.status];
      const polygon = L.polygon(plot.coordinates, {
        color: colors.stroke,
        fillColor: colors.fill,
        fillOpacity: 0.5,
        weight: 2.5,
      }).addTo(mapRef.current!);

      polygon.bindTooltip(
        `<div style="font-family:Inter,sans-serif;font-size:11px;line-height:1.4;padding:2px 0">
          <strong style="font-size:12px">${plot.id}</strong> · ${plot.name}<br/>
          <span style="color:#666">${plot.allottee}</span><br/>
          <span style="font-weight:600;text-transform:uppercase;font-size:10px;letter-spacing:0.05em">${plot.status}</span>
        </div>`,
        { direction: "top", offset: [0, -10], sticky: true }
      );

      polygon.on("click", () => handlePlotClick(plot));
      polygonsRef.current.push(polygon);
    });
  }, [filteredPlots, handlePlotClick]);

  // Invalidate map size when panel opens/closes
  useEffect(() => {
    if (!mapRef.current) return;
    setTimeout(() => mapRef.current?.invalidateSize(), 250);
  }, [selectedPlot]);

  const statusFilters: { key: PlotStatus | "all"; label: string }[] = [
    { key: "all", label: "All" },
    { key: "compliant", label: "Compliant" },
    { key: "warning", label: "Warning" },
    { key: "violation", label: "Violation" },
  ];

  return (
    <div className="flex h-full">
      {/* Map area */}
      <div className="flex flex-1 flex-col">
        {/* Controls bar */}
        <div className="flex flex-wrap items-center gap-3 border-b bg-card px-5 py-2.5 shadow-card">
          {/* Region selector */}
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground mr-1">
              Region
            </span>
            <div className="flex gap-1">
              <FilterChip
                active={selectedRegion === "all"}
                onClick={() => setSelectedRegion("all")}
              >
                All
              </FilterChip>
              {regions.map((r) => (
                <FilterChip
                  key={r.id}
                  active={selectedRegion === r.id}
                  onClick={() => setSelectedRegion(r.id)}
                >
                  {r.name.replace(" Industrial Area", "")}
                </FilterChip>
              ))}
            </div>
          </div>

          <div className="h-5 w-px bg-border" />

          {/* Status filter */}
          <div className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground mr-1">
              Status
            </span>
            <div className="flex gap-1">
              {statusFilters.map(({ key, label }) => (
                <FilterChip
                  key={key}
                  active={statusFilter === key}
                  onClick={() => setStatusFilter(key)}
                >
                  {label}
                </FilterChip>
              ))}
            </div>
          </div>

          <div className="flex-1" />

          {/* Plot count */}
          <span className="text-[11px] font-mono text-muted-foreground tabular-nums">
            {filteredPlots.length} plot{filteredPlots.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Map */}
        <div className="flex-1 relative">
          <div ref={mapContainerRef} className="h-full w-full z-0" />

          {/* Legend */}
          <div className="absolute bottom-4 left-4 z-[1000] rounded-lg border bg-card/95 backdrop-blur-sm px-4 py-3 shadow-panel">
            <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-bold mb-2">
              Legend
            </p>
            <div className="space-y-1.5">
              <LegendItem color="#2E7D32" label="Compliant — No deviation" />
              <LegendItem color="#F9A825" label="Warning — Underutilization" />
              <LegendItem color="#C62828" label="Violation — Encroachment" />
            </div>
          </div>
        </div>
      </div>

      {/* Detail Panel */}
      {selectedPlot && (
        <div className="w-[380px] flex-shrink-0 overflow-hidden border-l">
          <PlotDetailPanel plot={selectedPlot} onClose={() => setSelectedPlot(null)} />
        </div>
      )}
    </div>
  );
};

const FilterChip = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    onClick={onClick}
    className={cn(
      "rounded px-2.5 py-1 text-[11px] font-medium transition-colors",
      active
        ? "bg-primary text-primary-foreground shadow-sm"
        : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
    )}
  >
    {children}
  </button>
);

const LegendItem = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center gap-2">
    <div
      className="h-2.5 w-2.5 rounded-sm border border-black/10"
      style={{ backgroundColor: color }}
    />
    <span className="text-[11px] text-muted-foreground">{label}</span>
  </div>
);

export default MapView;
