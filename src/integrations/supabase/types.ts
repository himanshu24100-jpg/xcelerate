export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      audit_log: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          id: string
          ip_address: string | null
          record_id: string | null
          table_name: string
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          record_id?: string | null
          table_name: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          record_id?: string | null
          table_name?: string
          user_id?: string | null
        }
        Relationships: []
      }
      complaints: {
        Row: {
          assigned_to: string | null
          complainant_contact: string | null
          complainant_name: string
          complaint_code: string
          complaint_type: string
          created_at: string
          description: string
          id: string
          location_lat: number | null
          location_lng: number | null
          plot_id: string | null
          priority: Database["public"]["Enums"]["violation_severity"]
          region_id: string | null
          resolution_notes: string | null
          resolved_at: string | null
          source: string | null
          status: Database["public"]["Enums"]["complaint_status"]
          submitted_at: string
          updated_at: string
        }
        Insert: {
          assigned_to?: string | null
          complainant_contact?: string | null
          complainant_name: string
          complaint_code?: string
          complaint_type: string
          created_at?: string
          description: string
          id?: string
          location_lat?: number | null
          location_lng?: number | null
          plot_id?: string | null
          priority?: Database["public"]["Enums"]["violation_severity"]
          region_id?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["complaint_status"]
          submitted_at?: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          complainant_contact?: string | null
          complainant_name?: string
          complaint_code?: string
          complaint_type?: string
          created_at?: string
          description?: string
          id?: string
          location_lat?: number | null
          location_lng?: number | null
          plot_id?: string | null
          priority?: Database["public"]["Enums"]["violation_severity"]
          region_id?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["complaint_status"]
          submitted_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "complaints_plot_id_fkey"
            columns: ["plot_id"]
            isOneToOne: false
            referencedRelation: "plots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "complaints_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "industrial_regions"
            referencedColumns: ["id"]
          },
        ]
      }
      industrial_regions: {
        Row: {
          center_lat: number
          center_lng: number
          created_at: string
          data_source: string | null
          default_zoom: number
          district: string
          established_year: number | null
          id: string
          last_updated: string
          managing_authority: string | null
          name: string
          state: string
          total_area_hectares: number | null
        }
        Insert: {
          center_lat: number
          center_lng: number
          created_at?: string
          data_source?: string | null
          default_zoom?: number
          district: string
          established_year?: number | null
          id?: string
          last_updated?: string
          managing_authority?: string | null
          name: string
          state?: string
          total_area_hectares?: number | null
        }
        Update: {
          center_lat?: number
          center_lng?: number
          created_at?: string
          data_source?: string | null
          default_zoom?: number
          district?: string
          established_year?: number | null
          id?: string
          last_updated?: string
          managing_authority?: string | null
          name?: string
          state?: string
          total_area_hectares?: number | null
        }
        Relationships: []
      }
      plots: {
        Row: {
          allotment_date: string | null
          allotted_area_sqm: number
          allottee: string
          boundary_geojson: Json | null
          center_lat: number
          center_lng: number
          confidence_level: number | null
          created_at: string
          data_freshness_hours: number | null
          detected_area_sqm: number | null
          deviation_percent: number | null
          explanation: string | null
          id: string
          industry_type: string | null
          last_survey_date: string | null
          name: string
          plot_code: string
          region_id: string | null
          status: Database["public"]["Enums"]["plot_status"]
          survey_source: string | null
          updated_at: string
          violation_type: string | null
        }
        Insert: {
          allotment_date?: string | null
          allotted_area_sqm: number
          allottee: string
          boundary_geojson?: Json | null
          center_lat: number
          center_lng: number
          confidence_level?: number | null
          created_at?: string
          data_freshness_hours?: number | null
          detected_area_sqm?: number | null
          deviation_percent?: number | null
          explanation?: string | null
          id?: string
          industry_type?: string | null
          last_survey_date?: string | null
          name: string
          plot_code: string
          region_id?: string | null
          status?: Database["public"]["Enums"]["plot_status"]
          survey_source?: string | null
          updated_at?: string
          violation_type?: string | null
        }
        Update: {
          allotment_date?: string | null
          allotted_area_sqm?: number
          allottee?: string
          boundary_geojson?: Json | null
          center_lat?: number
          center_lng?: number
          confidence_level?: number | null
          created_at?: string
          data_freshness_hours?: number | null
          detected_area_sqm?: number | null
          deviation_percent?: number | null
          explanation?: string | null
          id?: string
          industry_type?: string | null
          last_survey_date?: string | null
          name?: string
          plot_code?: string
          region_id?: string | null
          status?: Database["public"]["Enums"]["plot_status"]
          survey_source?: string | null
          updated_at?: string
          violation_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "plots_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "industrial_regions"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          department: string | null
          designation: string | null
          district: string | null
          full_name: string
          id: string
          phone: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          designation?: string | null
          district?: string | null
          full_name: string
          id?: string
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          designation?: string | null
          district?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      satellite_metadata: {
        Row: {
          capture_date: string | null
          cloud_cover_percent: number | null
          coverage_bbox: Json | null
          created_at: string
          id: string
          region_id: string | null
          resolution_meters: number | null
          source: string
          tile_url_template: string | null
        }
        Insert: {
          capture_date?: string | null
          cloud_cover_percent?: number | null
          coverage_bbox?: Json | null
          created_at?: string
          id?: string
          region_id?: string | null
          resolution_meters?: number | null
          source?: string
          tile_url_template?: string | null
        }
        Update: {
          capture_date?: string | null
          cloud_cover_percent?: number | null
          coverage_bbox?: Json | null
          created_at?: string
          id?: string
          region_id?: string | null
          resolution_meters?: number | null
          source?: string
          tile_url_template?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "satellite_metadata_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "industrial_regions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          assigned_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          assigned_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          assigned_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      violations: {
        Row: {
          created_at: string
          description: string
          detected_by: string | null
          detected_date: string
          evidence_urls: string[] | null
          id: string
          plot_id: string
          resolution_notes: string | null
          resolution_status: string | null
          resolved_date: string | null
          reviewed_by: string | null
          severity: Database["public"]["Enums"]["violation_severity"]
          updated_at: string
          violation_type: string
        }
        Insert: {
          created_at?: string
          description: string
          detected_by?: string | null
          detected_date?: string
          evidence_urls?: string[] | null
          id?: string
          plot_id: string
          resolution_notes?: string | null
          resolution_status?: string | null
          resolved_date?: string | null
          reviewed_by?: string | null
          severity?: Database["public"]["Enums"]["violation_severity"]
          updated_at?: string
          violation_type: string
        }
        Update: {
          created_at?: string
          description?: string
          detected_by?: string | null
          detected_date?: string
          evidence_urls?: string[] | null
          id?: string
          plot_id?: string
          resolution_notes?: string | null
          resolution_status?: string | null
          resolved_date?: string | null
          reviewed_by?: string | null
          severity?: Database["public"]["Enums"]["violation_severity"]
          updated_at?: string
          violation_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "violations_plot_id_fkey"
            columns: ["plot_id"]
            isOneToOne: false
            referencedRelation: "plots"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "field_officer" | "monitoring_officer"
      complaint_status:
        | "pending"
        | "under_review"
        | "investigating"
        | "resolved"
        | "dismissed"
      plot_status: "compliant" | "warning" | "violation"
      violation_severity: "low" | "medium" | "high" | "critical"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "field_officer", "monitoring_officer"],
      complaint_status: [
        "pending",
        "under_review",
        "investigating",
        "resolved",
        "dismissed",
      ],
      plot_status: ["compliant", "warning", "violation"],
      violation_severity: ["low", "medium", "high", "critical"],
    },
  },
} as const
