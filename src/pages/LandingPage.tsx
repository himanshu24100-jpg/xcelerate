import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  Shield, ArrowRight, Satellite, FileCheck, BarChart3, MapPin,
  Eye, TrendingDown, AlertTriangle, CheckCircle2, Layers, Database,
  Clock, Building2, ChevronRight, ExternalLink
} from "lucide-react";
import dashboardPreview from "@/assets/dashboard-preview.jpg";
import satelliteOverlay from "@/assets/satellite-overlay.jpg";

/* ───────────────────────────────────────────────────────────
   Scroll-reveal hook — subtle, engineered fade-in
   ─────────────────────────────────────────────────────────── */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

const Section = ({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) => {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      id={id}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
    >
      {children}
    </section>
  );
};

/* ───────────────────────────────────────────────────────────
   Metric counter — numbers that feel confident
   ─────────────────────────────────────────────────────────── */
const MetricBlock = ({
  value,
  unit,
  label,
}: {
  value: string;
  unit?: string;
  label: string;
}) => (
  <div>
    <div className="flex items-baseline gap-0.5">
      <span className="text-3xl font-extrabold tracking-tight tabular-nums font-mono text-hero-foreground">
        {value}
      </span>
      {unit && (
        <span className="text-sm font-semibold text-hero-muted">{unit}</span>
      )}
    </div>
    <p className="mt-1 text-xs text-hero-muted">{label}</p>
  </div>
);

/* ───────────────────────────────────────────────────────────
   LANDING PAGE
   ─────────────────────────────────────────────────────────── */
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ──────────────────── NAVIGATION ──────────────────── */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex h-[56px] max-w-[1120px] items-center justify-between px-5 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Shield className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight text-foreground">
                CSIDC Monitor
              </span>
              <span className="hidden sm:inline rounded border border-border px-1.5 py-0.5 text-[9px] font-semibold text-muted-foreground uppercase tracking-[0.12em]">
                Pilot v1.0
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-muted-foreground">
            <a href="#challenge" className="hover:text-foreground transition-colors duration-150">The Challenge</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors duration-150">How It Works</a>
            <a href="#capabilities" className="hover:text-foreground transition-colors duration-150">Capabilities</a>
          </nav>

          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground transition-all duration-150 hover:bg-primary/90 active:scale-[0.98]"
          >
            Officer Login
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* ──────────────────── HERO ──────────────────── */}
      <div className="bg-hero border-b border-hero-border">
        <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
          <div className="grid gap-10 py-16 lg:grid-cols-[1fr,1.15fr] lg:gap-20 lg:py-[88px] items-center">
            {/* Left — Command presence */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-hero-border bg-hero-surface px-3.5 py-1.5">
                <Building2 className="h-3.5 w-3.5 text-hero-muted" />
                <span className="text-[10px] font-semibold text-hero-muted uppercase tracking-[0.14em]">
                  Chhattisgarh State Industrial Development Corporation
                </span>
              </div>

              <h1 className="text-[2rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-hero-foreground sm:text-[2.5rem] lg:text-[2.85rem]">
                Automated Monitoring of Industrial Land Allotments
              </h1>

              <p className="mt-5 text-[15px] leading-[1.7] text-hero-muted max-w-[420px]">
                A centralized platform for monitoring land-use compliance using satellite imagery and official allotment records.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/auth"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-foreground px-6 py-3 text-[13px] font-bold text-primary transition-all duration-150 hover:bg-primary-foreground/90 active:scale-[0.98]"
                >
                  Access Monitoring Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-hero-border px-5 py-3 text-[13px] font-medium text-hero-muted transition-colors duration-150 hover:bg-hero-surface hover:text-hero-foreground"
                >
                  How It Works
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Authority metrics */}
              <div className="mt-12 flex gap-10 border-t border-hero-border pt-7">
                <MetricBlock value="4" label="Industrial Regions" />
                <MetricBlock value="12" label="Plots Monitored" />
                <MetricBlock value="~40" unit="%" label="Cost Reduction" />
              </div>
            </div>

            {/* Right — Dashboard preview (control-room aesthetic) */}
            <div className="relative">
              <div className="overflow-hidden rounded-xl border border-hero-border bg-hero-surface shadow-elevated">
                <div className="flex items-center gap-1.5 border-b border-hero-border px-4 py-2.5">
                  <div className="h-2 w-2 rounded-full bg-hero-muted/30" />
                  <div className="h-2 w-2 rounded-full bg-hero-muted/30" />
                  <div className="h-2 w-2 rounded-full bg-hero-muted/30" />
                  <span className="ml-3 text-[10px] text-hero-muted/50 font-mono tracking-wide">
                    monitor.csidc.gov.in/dashboard
                  </span>
                </div>
                <img
                  src={dashboardPreview}
                  alt="CSIDC Land Monitoring Dashboard showing satellite map with compliance status indicators"
                  className="w-full"
                  loading="eager"
                />
              </div>

              {/* Floating status badge */}
              <div className="absolute -bottom-5 -left-4 rounded-lg border border-border bg-card px-4 py-2.5 shadow-panel sm:-left-6">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-status-compliant-bg">
                    <CheckCircle2 className="h-4 w-4 text-status-compliant" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">Live Satellite Feed</p>
                    <p className="text-[10px] text-muted-foreground">Updated every 72 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ──────────────────── THE ADMINISTRATIVE CHALLENGE ──────────────────── */}
      <Section id="challenge" className="border-b py-20 lg:py-28">
        <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
          <div className="mx-auto max-w-[560px] text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground mb-3">
              The Administrative Challenge
            </p>
            <h2 className="text-[1.65rem] font-extrabold tracking-[-0.015em] text-foreground sm:text-3xl">
              Manual Inspections Cannot Scale
            </h2>
            <p className="mt-4 text-sm leading-[1.75] text-muted-foreground">
              Industrial development corporations manage thousands of land allotments.
              Current methods—physical inspections and periodic drone surveys—are
              expensive, slow, and unable to detect violations promptly.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {([
              {
                icon: Clock,
                label: "Delayed Detection",
                desc: "Violations go unnoticed for months between scheduled site inspections.",
                accent: "bg-status-warning-bg text-status-warning",
              },
              {
                icon: TrendingDown,
                label: "High Survey Costs",
                desc: "Drone surveys cost ₹15–25 lakh per region per assessment cycle.",
                accent: "bg-status-violation-bg text-status-violation",
              },
              {
                icon: AlertTriangle,
                label: "Inconsistent Records",
                desc: "Manual record-keeping causes discrepancies between allotment and actual use.",
                accent: "bg-status-warning-bg text-status-warning",
              },
              {
                icon: MapPin,
                label: "Limited Coverage",
                desc: "Field officers can physically inspect only 8–12 plots per day.",
                accent: "bg-secondary text-muted-foreground",
              },
            ] as const).map((item, i) => (
              <div
                key={i}
                className="group rounded-lg border bg-card p-6 transition-all duration-200 hover:shadow-card-hover hover:border-border"
              >
                <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg ${item.accent}`}>
                  <item.icon className="h-[18px] w-[18px]" />
                </div>
                <h3 className="text-[13px] font-bold text-foreground">{item.label}</h3>
                <p className="mt-2 text-xs leading-[1.65] text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ──────────────────── HOW THE SYSTEM WORKS ──────────────────── */}
      <Section id="how-it-works" className="border-b bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
          <div className="mx-auto max-w-[560px] text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground mb-3">
              System Architecture
            </p>
            <h2 className="text-[1.65rem] font-extrabold tracking-[-0.015em] text-foreground sm:text-3xl">
              How the Platform Works
            </h2>
            <p className="mt-4 text-sm leading-[1.75] text-muted-foreground">
              The system cross-references official allotment records with satellite-derived
              land-use data to identify deviations automatically.
            </p>
          </div>

          {/* Process pipeline */}
          <div className="mt-16 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden lg:block absolute top-[44px] left-[12.5%] right-[12.5%] h-px border-t border-dashed border-border" />

            <div className="grid gap-8 lg:grid-cols-4 lg:gap-0">
              {([
                {
                  step: "01",
                  icon: Database,
                  title: "Reference Data Ingestion",
                  desc: "Official allotment records, plot boundaries, and sanctioned land-use categories are loaded into the system.",
                },
                {
                  step: "02",
                  icon: Satellite,
                  title: "Satellite Imagery Acquisition",
                  desc: "High-resolution satellite imagery is acquired at regular intervals for each monitored region.",
                },
                {
                  step: "03",
                  icon: Layers,
                  title: "Automated Comparison",
                  desc: "The platform computes area deviations between allotted boundaries and detected land-use patterns.",
                },
                {
                  step: "04",
                  icon: FileCheck,
                  title: "Compliance Reporting",
                  desc: "Officers receive prioritized alerts with explainability reports for each violation.",
                },
              ] as const).map((item, i) => (
                <div key={i} className="relative flex flex-col items-center text-center px-6 lg:px-5">
                  <div className="relative z-10 flex h-[56px] w-[56px] items-center justify-center rounded-2xl bg-primary shadow-card">
                    <item.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground font-mono">
                    Step {item.step}
                  </span>
                  <h3 className="mt-2 text-[13px] font-bold text-foreground leading-snug">{item.title}</h3>
                  <p className="mt-2 text-xs leading-[1.65] text-muted-foreground max-w-[220px]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Satellite imagery panel */}
          <div className="mt-16 overflow-hidden rounded-xl border shadow-card">
            <div className="relative">
              <img
                src={satelliteOverlay}
                alt="Satellite view of industrial zone with plot boundaries for compliance monitoring"
                className="w-full object-cover"
                style={{ maxHeight: 340 }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hero/80 via-hero/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <p className="text-sm font-bold text-hero-foreground">
                  Siltara Industrial Area, Raipur District
                </p>
                <p className="mt-1.5 text-xs text-hero-muted leading-relaxed max-w-lg">
                  Plot boundaries overlaid on high-resolution satellite imagery for automated area comparison and deviation analysis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ──────────────────── OFFICER CAPABILITIES ──────────────────── */}
      <Section id="capabilities" className="border-b py-20 lg:py-28">
        <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[0.85fr,1.15fr] items-start">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground mb-3">
                Officer Capabilities
              </p>
              <h2 className="text-[1.65rem] font-extrabold tracking-[-0.015em] text-foreground sm:text-3xl">
                What Authorities<br className="hidden sm:block" /> Can Do
              </h2>
              <p className="mt-4 text-sm leading-[1.75] text-muted-foreground max-w-[380px]">
                Designed for administrators, monitoring officers, and field inspectors—each with role-appropriate access and workflows.
              </p>

              <Link
                to="/auth"
                className="mt-7 inline-flex items-center gap-1.5 text-[13px] font-bold text-primary transition-colors duration-150 hover:text-primary/80"
              >
                View Compliance Overview
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {([
                {
                  icon: Eye,
                  title: "Identify Violations",
                  desc: "Detect encroachments, unauthorized constructions, and boundary deviations through automated satellite comparison.",
                  border: "border-l-2 border-l-status-violation",
                },
                {
                  icon: TrendingDown,
                  title: "Reduce Field Inspections",
                  desc: "Prioritize physical inspections only for high-risk plots, reducing survey costs by an estimated 40%.",
                  border: "border-l-2 border-l-status-compliant",
                },
                {
                  icon: BarChart3,
                  title: "Track Compliance Trends",
                  desc: "Monitor compliance rates across regions with structured dashboards and exportable reports.",
                  border: "border-l-2 border-l-primary",
                },
                {
                  icon: AlertTriangle,
                  title: "Manage Grievances",
                  desc: "Citizens and officers can file complaints linked to specific plots, with tracking from submission to resolution.",
                  border: "border-l-2 border-l-status-warning",
                },
              ] as const).map((item, i) => (
                <div
                  key={i}
                  className={`rounded-lg border bg-card p-5 transition-all duration-200 hover:shadow-card-hover ${item.border}`}
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <item.icon className="h-[18px] w-[18px] text-foreground/70" />
                  </div>
                  <h3 className="text-[13px] font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-xs leading-[1.65] text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ──────────────────── TRUST & CREDIBILITY ──────────────────── */}
      <Section className="border-b bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
          <div className="mx-auto max-w-[560px] text-center mb-14">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground mb-3">
              System Credentials
            </p>
            <h2 className="text-[1.65rem] font-extrabold tracking-[-0.015em] text-foreground sm:text-3xl">
              Designed for Government Monitoring
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {([
              {
                title: "Data Sources",
                items: [
                  "Google Maps Satellite Imagery",
                  "Sentinel-2 Multispectral Data",
                  "Official CSIDC Allotment Records",
                  "Revenue Department Cadastral Maps",
                ],
              },
              {
                title: "System Architecture",
                items: [
                  "Role-based access control (RBAC)",
                  "Audit trail for all officer actions",
                  "Encrypted data at rest and in transit",
                  "Pilot-ready deployment architecture",
                ],
              },
              {
                title: "Compliance Standards",
                items: [
                  "Government of India IT guidelines",
                  "National Data Sharing Policy compliant",
                  "Geospatial data standards (OGC)",
                  "Designed for NIC infrastructure",
                ],
              },
            ] as const).map((col, ci) => (
              <div key={ci} className="rounded-lg border p-6">
                <h3 className="text-[13px] font-bold text-foreground mb-4">{col.title}</h3>
                <ul className="space-y-3">
                  {col.items.map((item, ii) => (
                    <li key={ii} className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-status-compliant" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ──────────────────── CTA BAND ──────────────────── */}
      <Section className="bg-primary py-14 lg:py-20">
        <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
          <div className="flex flex-col items-center text-center lg:flex-row lg:text-left lg:justify-between lg:items-center">
            <div className="lg:max-w-lg">
              <h2 className="text-xl font-extrabold tracking-tight text-primary-foreground sm:text-2xl">
                Ready to Access the Monitoring System?
              </h2>
              <p className="mt-3 text-sm text-primary-foreground/65 leading-relaxed">
                Authorized government officers can log in to access the compliance dashboard,
                violation register, and spatial analysis tools.
              </p>
            </div>
            <Link
              to="/auth"
              className="mt-6 lg:mt-0 inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-7 py-3.5 text-[13px] font-bold text-primary transition-all duration-150 hover:bg-primary-foreground/90 active:scale-[0.98]"
            >
              Access Monitoring Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* ──────────────────── FOOTER ──────────────────── */}
      <footer className="py-10 lg:py-12 border-t">
        <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
                  <Shield className="h-3.5 w-3.5 text-primary-foreground" />
                </div>
                <span className="text-sm font-bold text-foreground tracking-tight">
                  CSIDC Land Compliance Monitor
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-[400px]">
                An initiative of the Chhattisgarh State Industrial Development Corporation
                for automated land-use monitoring and compliance enforcement.
              </p>
            </div>

            <div className="sm:text-right space-y-1.5">
              <p className="text-xs text-muted-foreground font-medium">
                System Version 1.0 · Pilot Release
              </p>
              <p className="text-[11px] text-muted-foreground/70">
                For administrative access, contact the IT Cell, CSIDC Raipur
              </p>
              <p className="text-[11px] text-muted-foreground/40">
                © {new Date().getFullYear()} CSIDC. Government of Chhattisgarh.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
