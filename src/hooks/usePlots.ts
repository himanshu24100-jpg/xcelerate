import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface PlotRow {
  id: string;
  plot_code: string;
  name: string;
  region_id: string | null;
  allottee: string;
  allotted_area_sqm: number;
  detected_area_sqm: number | null;
  status: "compliant" | "warning" | "violation";
  deviation_percent: number;
  violation_type: string | null;
  explanation: string | null;
  boundary_geojson: any;
  center_lat: number;
  center_lng: number;
  allotment_date: string | null;
  last_survey_date: string | null;
  industry_type: string | null;
  survey_source: string | null;
  confidence_level: number | null;
  data_freshness_hours: number | null;
  region?: { name: string; district: string } | null;
}

export const usePlots = () => {
  return useQuery({
    queryKey: ["plots"],
    queryFn: async (): Promise<PlotRow[]> => {
      const { data, error } = await supabase
        .from("plots")
        .select("*, region:industrial_regions(name, district)")
        .order("plot_code", { ascending: true });

      if (error) throw error;
      return (data as any) ?? [];
    },
  });
};

export const usePlotsByRegion = (regionId: string | null) => {
  return useQuery({
    queryKey: ["plots", "region", regionId],
    queryFn: async (): Promise<PlotRow[]> => {
      let query = supabase
        .from("plots")
        .select("*, region:industrial_regions(name, district)")
        .order("plot_code", { ascending: true });

      if (regionId) {
        query = query.eq("region_id", regionId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return (data as any) ?? [];
    },
    enabled: true,
  });
};
