import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface RegionRow {
  id: string;
  name: string;
  district: string;
  state: string;
  center_lat: number;
  center_lng: number;
  default_zoom: number;
  total_area_hectares: number | null;
  established_year: number | null;
  managing_authority: string | null;
  data_source: string | null;
}

export const useRegions = () => {
  return useQuery({
    queryKey: ["regions"],
    queryFn: async (): Promise<RegionRow[]> => {
      const { data, error } = await supabase
        .from("industrial_regions")
        .select("*")
        .order("name", { ascending: true });

      if (error) throw error;
      return (data as any) ?? [];
    },
  });
};
