import { useState, useEffect, useRef, useCallback } from "react";
import L from "leaflet";
import { usePlots, PlotRow } from "@/hooks/usePlots";
import { useRegions } from "@/hooks/useRegions";
import { PlotDetailPanel } from "@/components/PlotDetailPanel";
import { MapPin, Layers, Satellite } from "lucide-react";
import { cn } from "@/lib/utils";
import "leaflet/dist/leaflet.css";

type PlotStatus = "compliant" | "warning" | "violation";

const statusColors: Record<PlotStatus, { fill: string; stroke: string }> = {
  compliant: { fill: "rgba(46, 125, 50, 0.18)", stroke: "#2E7D32" },
  warning: { fill: "rgba(249, 168, 37, 0.22)", stroke: "#F9A825" },
  violation: { fill: "rgba(198, 40, 40, 0.22)", stroke: "#C62828" },
};

const MapView = () => {
  const { data: plots = [], isLoading: plotsLoading } = usePlots();
  const { data: regions = [], isLoading: regionsLoading } = useRegions();
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedPlot, setSelectedPlot] = useState<PlotRow | null>(null);
  const [statusFilter, setStatusFilter] = useState<PlotStatus | "all">("all");
  const [tileLayer, setTileLayer] = useState<"satellite" | "osm">("satellite");
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const polygonsRef = useRef<L.Polygon[]>([]);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  const region = regions.find(r => r.id === selectedRegion);
  const mapCenter: [number, number] = region
    ? [region.center_lat, region.center_lng]
    : regions.length > 0
      ? [regions[0].center_lat, regions[0].center_lng]
      : [21.2514, 81.6296];
  const mapZoom = region?.default_zoom ?? 13;

  const filteredPlots = plots.filter(p => {
    const regionMatch = selectedRegion === "all" || p.region_id === selectedRegion;
    const statusMatch = statusFilter === "all" || p.status === statusFilter;
    return regionMatch && statusMatch;
  });

  const handlePlotClick = useCallback((plot: PlotRow) => {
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

    L.control.zoom({ position: "topright" }).addTo(map);

    // Google Maps Satellite tiles
    const satelliteTile = L.tileLayer(
      "https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
      {
        attribution: "Satellite imagery: Google Maps",
        maxZoom: 20,
      }
    ).addTo(map);

    tileLayerRef.current = satelliteTile;
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Toggle tile layer
  useEffect(() => {
    if (!mapRef.current || !tileLayerRef.current) return;

    tileLayerRef.current.remove();

    const newTile = tileLayer === "satellite"
      ? L.tileLayer("https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}", {
          attribution: "Satellite imagery: Google Maps",
          maxZoom: 20,
        })
      : L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
        });

    newTile.addTo(mapRef.current);
    tileLayerRef.current = newTile;
  }, [tileLayer]);

  // Fly to region
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.flyTo(mapCenter, mapZoom, { duration: 0.8 });
  }, [mapCenter, mapZoom]);

  // Update polygons
  useEffect(() => {
    if (!mapRef.current) return;

    polygonsRef.current.forEach(p => p.remove());
    polygonsRef.current = [];

    filteredPlots.forEach(plot => {
      const colors = statusColors[plot.status];

      // Parse GeoJSON boundary to Leaflet coordinates
      let coordinates: [number, number][] = [];
      try {
        const geojson = typeof plot.boundary_geojson === "string"
          ? JSON.parse(plot.boundary_geojson)
          : plot.boundary_geojson;

        if (geojson?.coordinates?.[0]) {
          // GeoJSON is [lng, lat], Leaflet is [lat, lng]
          coordinates = geojson.coordinates[0].map((c: number[]) => [c[1], c[0]] as [number, number]);
        }
      } catch {
        // Fallback: create a small rectangle around center
        const d = 0.0008;
        coordinates = [
          [plot.center_lat - d, plot.center_lng - d],
          [plot.center_lat - d, plot.center_lng + d],
          [plot.center_lat + d, plot.center_lng + d],
          [plot.center_lat + d, plot.center_lng - d],
        ];
      }

      if (coordinates.length < 3) return;

      const polygon = L.polygon(coordinates, {
        color: colors.stroke,
        fillColor: colors.fill,
        fillOpacity: 0.5,
        weight: 2.5,
      }).addTo(mapRef.current!);

      polygon.bindTooltip(
        `<div style="font-family:Inter,sans-serif;font-size:11px;line-height:1.5;padding:2px 0">
          <strong style="font-size:12px;letter-spacing:-0.01em">${plot.plot_code}</strong> · ${plot.name}<br/>
          <span style="color:#777">${plot.allottee}</span><br/>
          <span style="font-size:9px;color:#999">${plot.region?.name ?? ""}</span><br/>
          <span style="font-weight:600;text-transform:uppercase;font-size:9px;letter-spacing:0.08em;color:${colors.stroke}">${plot.status}</span>
          <span style="font-size:9px;color:#999"> · Confidence: ${Math.round((plot.confidence_level ?? 0.85) * 100)}%</span>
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
      <div className="flex flex-1 flex-col">
        {/* Controls bar */}
        <div className="flex flex-wrap items-center gap-3 border-b bg-card px-5 py-2.5">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-2xs font-semibold uppercase tracking-[0.12em] text-muted-foreground mr-1">Region</span>
            <div className="flex gap-1">
              <FilterChip active={selectedRegion === "all"} onClick={() => setSelectedRegion("all")} label="All" />
              {regions.map(r => (
                <FilterChip
                  key={r.id}
                  active={selectedRegion === r.id}
                  onClick={() => setSelectedRegion(r.id)}
                  label={r.name.replace(" Industrial Area", "")}
                />
              ))}
            </div>
          </div>

          <div className="h-5 w-px bg-border" />

          <div className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-2xs font-semibold uppercase tracking-[0.12em] text-muted-foreground mr-1">Status</span>
            <div className="flex gap-1">
              {statusFilters.map(({ key, label }) => (
                <FilterChip key={key} active={statusFilter === key} onClick={() => setStatusFilter(key)} label={label} />
              ))}
            </div>
          </div>

          <div className="h-5 w-px bg-border" />

          {/* Tile layer toggle */}
          <div className="flex items-center gap-1.5">
            <Satellite className="h-3.5 w-3.5 text-muted-foreground" />
            <div className="flex gap-1">
              <FilterChip active={tileLayer === "satellite"} onClick={() => setTileLayer("satellite")} label="Satellite" />
              <FilterChip active={tileLayer === "osm"} onClick={() => setTileLayer("osm")} label="Map" />
            </div>
          </div>

          <div className="flex-1" />

          <span className="text-2xs font-mono font-medium text-muted-foreground tabular-nums">
            {filteredPlots.length} plot{filteredPlots.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Map */}
        <div className="flex-1 relative">
          <div ref={mapContainerRef} className="h-full w-full z-0" />

          {/* Legend */}
          <div className="absolute bottom-4 left-4 z-[1000] rounded-lg border bg-card/95 backdrop-blur-sm px-4 py-3 shadow-panel">
            <p className="text-2xs uppercase tracking-[0.14em] text-muted-foreground font-bold mb-2.5">Legend</p>
            <div className="space-y-2">
              <LegendItem color="bg-status-compliant" label="Compliant — No deviation" />
              <LegendItem color="bg-status-warning" label="Warning — Underutilization" />
              <LegendItem color="bg-status-violation" label="Violation — Encroachment" />
            </div>
          </div>

          {/* Data source attribution */}
          <div className="absolute top-4 left-4 z-[1000] rounded-lg border bg-card/95 backdrop-blur-sm px-3 py-2 shadow-panel">
            <p className="text-2xs text-muted-foreground">
              <span className="font-semibold">Data source:</span> Google Maps Satellite · Sentinel-2
            </p>
            <p className="text-2xs text-muted-foreground/60">
              Coordinates: Chhattisgarh, India · CSIDC Industrial Areas
            </p>
          </div>

          {plotsLoading && (
            <div className="absolute inset-0 z-[999] flex items-center justify-center bg-background/50 backdrop-blur-sm">
              <div className="rounded-lg bg-card border px-4 py-3 shadow-panel animate-pulse">
                <p className="text-sm text-muted-foreground font-medium">Loading plot data...</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detail Panel */}
      {selectedPlot && (
        <div className="w-[380px] flex-shrink-0 overflow-hidden">
          <PlotDetailPanel plot={selectedPlot} onClose={() => setSelectedPlot(null)} />
        </div>
      )}
    </div>
  );
};

const FilterChip = ({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) => (
  <button
    onClick={onClick}
    className={cn(
      "rounded-md px-2.5 py-1 text-2xs font-semibold transition-colors",
      active
        ? "bg-primary text-primary-foreground shadow-sm"
        : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
    )}
  >
    {label}
  </button>
);

const LegendItem = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center gap-2">
    <div className={`h-2.5 w-2.5 rounded-sm ${color}`} />
    <span className="text-2xs text-muted-foreground">{label}</span>
  </div>
);

export default MapView;
