
-- Enable PostGIS extension for geospatial support
CREATE EXTENSION IF NOT EXISTS postgis;

-- Create role enum
CREATE TYPE public.app_role AS ENUM ('admin', 'field_officer', 'monitoring_officer');

-- Create violation severity enum
CREATE TYPE public.violation_severity AS ENUM ('low', 'medium', 'high', 'critical');

-- Create complaint status enum
CREATE TYPE public.complaint_status AS ENUM ('pending', 'under_review', 'investigating', 'resolved', 'dismissed');

-- Create plot status enum
CREATE TYPE public.plot_status AS ENUM ('compliant', 'warning', 'violation');

-- ============================================================
-- PROFILES TABLE
-- ============================================================
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  designation TEXT,
  department TEXT,
  district TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- USER ROLES TABLE
-- ============================================================
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL DEFAULT 'monitoring_officer',
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles (prevents recursive RLS)
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Function to get user role
CREATE OR REPLACE FUNCTION public.get_user_role(_user_id UUID)
RETURNS app_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.user_roles
  WHERE user_id = _user_id
  LIMIT 1
$$;

CREATE POLICY "Users can view own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage roles"
  ON public.user_roles FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- INDUSTRIAL REGIONS TABLE
-- ============================================================
CREATE TABLE public.industrial_regions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  district TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'Chhattisgarh',
  center_lat DOUBLE PRECISION NOT NULL,
  center_lng DOUBLE PRECISION NOT NULL,
  default_zoom INTEGER NOT NULL DEFAULT 15,
  total_area_hectares DOUBLE PRECISION,
  established_year INTEGER,
  managing_authority TEXT,
  data_source TEXT DEFAULT 'Government GIS Portal',
  last_updated TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.industrial_regions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Regions are publicly readable"
  ON public.industrial_regions FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage regions"
  ON public.industrial_regions FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- PLOTS TABLE (core monitoring data)
-- ============================================================
CREATE TABLE public.plots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plot_code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  region_id UUID REFERENCES public.industrial_regions(id) ON DELETE SET NULL,
  allottee TEXT NOT NULL,
  allotted_area_sqm DOUBLE PRECISION NOT NULL,
  detected_area_sqm DOUBLE PRECISION,
  status plot_status NOT NULL DEFAULT 'compliant',
  deviation_percent DOUBLE PRECISION DEFAULT 0,
  violation_type TEXT,
  explanation TEXT,
  boundary_geojson JSONB,
  center_lat DOUBLE PRECISION NOT NULL,
  center_lng DOUBLE PRECISION NOT NULL,
  allotment_date DATE,
  last_survey_date DATE,
  industry_type TEXT,
  survey_source TEXT DEFAULT 'Sentinel-2 Satellite',
  confidence_level DOUBLE PRECISION DEFAULT 0.85,
  data_freshness_hours INTEGER DEFAULT 24,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.plots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view plots"
  ON public.plots FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins and field officers can manage plots"
  ON public.plots FOR ALL
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin') 
    OR public.has_role(auth.uid(), 'field_officer')
  );

-- ============================================================
-- VIOLATIONS TABLE (detailed violation records)
-- ============================================================
CREATE TABLE public.violations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plot_id UUID REFERENCES public.plots(id) ON DELETE CASCADE NOT NULL,
  severity violation_severity NOT NULL DEFAULT 'medium',
  violation_type TEXT NOT NULL,
  description TEXT NOT NULL,
  detected_date DATE NOT NULL DEFAULT CURRENT_DATE,
  resolution_status TEXT DEFAULT 'open',
  resolution_notes TEXT,
  resolved_date DATE,
  detected_by TEXT DEFAULT 'Automated Satellite Analysis',
  reviewed_by UUID REFERENCES auth.users(id),
  evidence_urls TEXT[],
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.violations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view violations"
  ON public.violations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins and field officers can manage violations"
  ON public.violations FOR ALL
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin') 
    OR public.has_role(auth.uid(), 'field_officer')
  );

-- ============================================================
-- COMPLAINTS TABLE
-- ============================================================
CREATE TABLE public.complaints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  complaint_code TEXT NOT NULL UNIQUE DEFAULT 'CMP-' || LPAD(floor(random() * 100000)::text, 5, '0'),
  plot_id UUID REFERENCES public.plots(id) ON DELETE SET NULL,
  region_id UUID REFERENCES public.industrial_regions(id) ON DELETE SET NULL,
  complainant_name TEXT NOT NULL,
  complainant_contact TEXT,
  complaint_type TEXT NOT NULL,
  description TEXT NOT NULL,
  location_lat DOUBLE PRECISION,
  location_lng DOUBLE PRECISION,
  status complaint_status NOT NULL DEFAULT 'pending',
  priority violation_severity NOT NULL DEFAULT 'medium',
  assigned_to UUID REFERENCES auth.users(id),
  resolution_notes TEXT,
  source TEXT DEFAULT 'Portal',
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.complaints ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view complaints"
  ON public.complaints FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can submit complaints"
  ON public.complaints FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Admins and field officers can manage complaints"
  ON public.complaints FOR UPDATE
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin') 
    OR public.has_role(auth.uid(), 'field_officer')
  );

-- ============================================================
-- SATELLITE METADATA TABLE
-- ============================================================
CREATE TABLE public.satellite_metadata (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  region_id UUID REFERENCES public.industrial_regions(id) ON DELETE CASCADE,
  source TEXT NOT NULL DEFAULT 'Google Maps Satellite',
  capture_date DATE,
  resolution_meters DOUBLE PRECISION,
  cloud_cover_percent DOUBLE PRECISION,
  tile_url_template TEXT,
  coverage_bbox JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.satellite_metadata ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view satellite metadata"
  ON public.satellite_metadata FOR SELECT
  TO authenticated
  USING (true);

-- ============================================================
-- AUDIT LOG TABLE
-- ============================================================
CREATE TABLE public.audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  action TEXT NOT NULL,
  table_name TEXT NOT NULL,
  record_id UUID,
  details JSONB,
  ip_address TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view audit logs"
  ON public.audit_log FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "System can insert audit logs"
  ON public.audit_log FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- ============================================================
-- TRIGGERS FOR UPDATED_AT
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_plots_updated_at
  BEFORE UPDATE ON public.plots
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_violations_updated_at
  BEFORE UPDATE ON public.violations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_complaints_updated_at
  BEFORE UPDATE ON public.complaints
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email));
  
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'monitoring_officer');
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================
CREATE INDEX idx_plots_region ON public.plots(region_id);
CREATE INDEX idx_plots_status ON public.plots(status);
CREATE INDEX idx_plots_center ON public.plots(center_lat, center_lng);
CREATE INDEX idx_violations_plot ON public.violations(plot_id);
CREATE INDEX idx_violations_severity ON public.violations(severity);
CREATE INDEX idx_complaints_plot ON public.complaints(plot_id);
CREATE INDEX idx_complaints_status ON public.complaints(status);
CREATE INDEX idx_complaints_region ON public.complaints(region_id);
CREATE INDEX idx_audit_user ON public.audit_log(user_id);
CREATE INDEX idx_audit_action ON public.audit_log(action);
