import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface ComplaintRow {
  id: string;
  complaint_code: string;
  plot_id: string | null;
  region_id: string | null;
  complainant_name: string;
  complainant_contact: string | null;
  complaint_type: string;
  description: string;
  location_lat: number | null;
  location_lng: number | null;
  status: "pending" | "under_review" | "investigating" | "resolved" | "dismissed";
  priority: "low" | "medium" | "high" | "critical";
  assigned_to: string | null;
  resolution_notes: string | null;
  source: string | null;
  submitted_at: string;
  resolved_at: string | null;
  plot?: { plot_code: string; name: string } | null;
  region?: { name: string } | null;
}

export const useComplaints = () => {
  return useQuery({
    queryKey: ["complaints"],
    queryFn: async (): Promise<ComplaintRow[]> => {
      const { data, error } = await supabase
        .from("complaints")
        .select("*, plot:plots(plot_code, name), region:industrial_regions(name)")
        .order("submitted_at", { ascending: false });

      if (error) throw error;
      return (data as any) ?? [];
    },
  });
};

export const useSubmitComplaint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (complaint: {
      complainant_name: string;
      complainant_contact?: string;
      complaint_type: string;
      description: string;
      plot_id?: string;
      region_id?: string;
      location_lat?: number;
      location_lng?: number;
      priority?: "low" | "medium" | "high" | "critical";
    }) => {
      const { data, error } = await supabase
        .from("complaints")
        .insert(complaint)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["complaints"] });
    },
  });
};
