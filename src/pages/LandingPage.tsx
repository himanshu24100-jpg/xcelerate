import { Link } from "react-router-dom";
import {
  Shield, ArrowRight, Satellite, FileCheck, BarChart3, MapPin,
  Eye, TrendingDown, AlertTriangle, CheckCircle2, Layers, Database,
  Clock, Building2
} from "lucide-react";
import dashboardPreview from "@/assets/dashboard-preview.jpg";
import satelliteOverlay from "@/assets/satellite-overlay.jpg";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Shield className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <span className="text-sm font-bold tracking-tight text-foreground">CSIDC Monitor</span>
              <span className="ml-2 rounded bg-secondary px-1.5 py-0.5 text-2xs font-semibold text-muted-foreground uppercase tracking-wider">
                Pilot v1.0
              </span>
            </div>
          </div>
          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Officer Login
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative border-b">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="grid gap-10 py-16 lg:grid-cols-[1fr,1.1fr] lg:gap-16 lg:py-24 items-center">
            {/* Left — Copy */}
            <div className="max-w-xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1">
                <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-2xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Chhattisgarh State Industrial Development Corporation
                </span>
              </div>

              <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
                Automated Monitoring of Industrial Land Allotments
              </h1>

              <p className="mt-5 text-base leading-relaxed text-muted-foreground" style={{ maxWidth: "38ch" }}>
                A centralized platform for monitoring land-use compliance using satellite imagery and official allotment records.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/auth"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Access Monitoring Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  How It Works
                </a>
              </div>

              {/* Quick stats row */}
              <div className="mt-10 grid grid-cols-3 gap-6 border-t pt-6">
                <div>
                  <p className="text-xl font-bold tracking-tight tabular-nums text-foreground">4</p>
                  <p className="text-2xs text-muted-foreground mt-0.5">Industrial Regions</p>
                </div>
                <div>
                  <p className="text-xl font-bold tracking-tight tabular-nums text-foreground">12</p>
                  <p className="text-2xs text-muted-foreground mt-0.5">Plots Monitored</p>
                </div>
                <div>
                  <p className="text-xl font-bold tracking-tight tabular-nums text-status-compliant">≈40%</p>
                  <p className="text-2xs text-muted-foreground mt-0.5">Cost Reduction</p>
                </div>
              </div>
            </div>

            {/* Right — Dashboard preview */}
            <div className="relative">
              <div className="overflow-hidden rounded-xl border bg-card shadow-elevated">
                <div className="flex items-center gap-1.5 border-b bg-secondary/50 px-4 py-2.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-muted-foreground/20" />
                  <div className="h-2.5 w-2.5 rounded-full bg-muted-foreground/20" />
                  <div className="h-2.5 w-2.5 rounded-full bg-muted-foreground/20" />
                  <span className="ml-3 text-2xs text-muted-foreground font-mono">
                    monitor.csidc.gov.in/dashboard
                  </span>
                </div>
                <img
                  src={dashboardPreview}
                  alt="CSIDC Land Monitoring Dashboard showing satellite map with compliance status indicators and data tables"
                  className="w-full"
                  loading="eager"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-3 rounded-lg border bg-card px-3 py-2 shadow-panel sm:-left-6">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-status-compliant-bg">
                    <CheckCircle2 className="h-4 w-4 text-status-compliant" />
                  </div>
                  <div>
                    <p className="text-2xs font-semibold text-foreground">Live Satellite Feed</p>
                    <p className="text-2xs text-muted-foreground">Updated every 72 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE ADMINISTRATIVE CHALLENGE ── */}
      <section className="border-b py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-2xs font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-3">
              The Administrative Challenge
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Manual Inspections Cannot Scale
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Industrial development corporations across India manage thousands of land allotments.
              Current inspection methods—physical site visits and periodic drone surveys—are
              expensive, slow, and unable to detect violations in a timely manner.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Clock,
                label: "Delayed Detection",
                desc: "Violations go unnoticed for months between scheduled inspections.",
              },
              {
                icon: TrendingDown,
                label: "High Survey Costs",
                desc: "Drone surveys cost ₹15–25 lakh per region per assessment cycle.",
              },
              {
                icon: AlertTriangle,
                label: "Inconsistent Records",
                desc: "Manual record-keeping leads to discrepancies between allotment and actual use.",
              },
              {
                icon: MapPin,
                label: "Limited Coverage",
                desc: "Field officers can physically inspect only 8–12 plots per day.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-lg border bg-card p-5 transition-shadow duration-200 hover:shadow-card-hover"
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                  <item.icon className="h-[18px] w-[18px] text-muted-foreground" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">{item.label}</h3>
                <p className="mt-1.5 text-2xs leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW THE SYSTEM WORKS ── */}
      <section id="how-it-works" className="border-b bg-card py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-2xs font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-3">
              System Architecture
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              How the Platform Works
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The system cross-references official allotment records with satellite-derived land-use
              data to identify deviations automatically.
            </p>
          </div>

          <div className="mt-14 grid gap-0 lg:grid-cols-4">
            {[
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
                desc: "High-resolution satellite imagery (Google Maps, Sentinel-2) is acquired at regular intervals for each monitored region.",
              },
              {
                step: "03",
                icon: Layers,
                title: "Automated Comparison",
                desc: "The platform computes area deviations between allotted boundaries and detected land-use, flagging encroachments and underutilization.",
              },
              {
                step: "04",
                icon: FileCheck,
                title: "Compliance Reporting",
                desc: "Officers receive prioritized alerts with explainability reports detailing each violation type, severity, and recommended action.",
              },
            ].map((item, i) => (
              <div key={i} className="relative flex flex-col items-center text-center px-5 py-6">
                {/* Connector line */}
                {i < 3 && (
                  <div className="hidden lg:block absolute top-12 right-0 w-1/2 border-t border-dashed border-border" />
                )}
                {i > 0 && (
                  <div className="hidden lg:block absolute top-12 left-0 w-1/2 border-t border-dashed border-border" />
                )}
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                  <item.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="mt-3 text-2xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Step {item.step}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-2xs leading-relaxed text-muted-foreground max-w-[26ch]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Satellite imagery strip */}
          <div className="mt-12 overflow-hidden rounded-xl border shadow-card">
            <div className="relative">
              <img
                src={satelliteOverlay}
                alt="Satellite view of industrial zone with plot boundaries for compliance monitoring"
                className="w-full object-cover"
                style={{ maxHeight: 320 }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-8">
                <p className="text-sm font-semibold text-primary-foreground">
                  Satellite imagery of Siltara Industrial Area, Raipur
                </p>
                <p className="mt-1 text-2xs text-primary-foreground/70">
                  Plot boundaries are overlaid on high-resolution imagery for automated area comparison.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT AUTHORITIES CAN DO ── */}
      <section className="border-b py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr,1.2fr] items-start">
            <div>
              <p className="text-2xs font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-3">
                Officer Capabilities
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                What Authorities Can Do
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-prose">
                The platform is designed for three categories of government officers—administrators,
                monitoring officers, and field inspectors—each with role-appropriate access and workflows.
              </p>

              <Link
                to="/auth"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
              >
                View Compliance Overview
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: Eye,
                  title: "Identify Violations",
                  desc: "Detect encroachments, unauthorized constructions, and boundary deviations through automated satellite comparison.",
                },
                {
                  icon: TrendingDown,
                  title: "Reduce Field Inspections",
                  desc: "Prioritize physical inspections only for high-risk plots, reducing survey costs by an estimated 40%.",
                },
                {
                  icon: BarChart3,
                  title: "Track Compliance Trends",
                  desc: "Monitor compliance rates across regions and time periods with structured dashboards and exportable reports.",
                },
                {
                  icon: AlertTriangle,
                  title: "Manage Grievances",
                  desc: "Citizens and officers can file complaints linked to specific plots, with full tracking from submission to resolution.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="rounded-lg border bg-card p-5 transition-shadow duration-200 hover:shadow-card-hover"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/5">
                    <item.icon className="h-[18px] w-[18px] text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-2xs leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST & CREDIBILITY ── */}
      <section className="border-b bg-card py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <p className="text-2xs font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-3">
              System Credentials
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Designed for Government Monitoring
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="rounded-lg border p-6">
              <h3 className="text-sm font-semibold text-foreground mb-3">Data Sources</h3>
              <ul className="space-y-2.5">
                {[
                  "Google Maps Satellite Imagery",
                  "Sentinel-2 Multispectral Data",
                  "Official CSIDC Allotment Records",
                  "Revenue Department Cadastral Maps",
                ].map((src, i) => (
                  <li key={i} className="flex items-start gap-2 text-2xs text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 flex-shrink-0 text-status-compliant" />
                    {src}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border p-6">
              <h3 className="text-sm font-semibold text-foreground mb-3">System Architecture</h3>
              <ul className="space-y-2.5">
                {[
                  "Role-based access control (RBAC)",
                  "Audit trail for all officer actions",
                  "Encrypted data at rest and in transit",
                  "Pilot-ready deployment architecture",
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-2xs text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 flex-shrink-0 text-status-compliant" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border p-6">
              <h3 className="text-sm font-semibold text-foreground mb-3">Compliance Standards</h3>
              <ul className="space-y-2.5">
                {[
                  "Government of India IT guidelines",
                  "National Data Sharing Policy compliant",
                  "Geospatial data standards (OGC)",
                  "Designed for NIC infrastructure",
                ].map((standard, i) => (
                  <li key={i} className="flex items-start gap-2 text-2xs text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-3 w-3 flex-shrink-0 text-status-compliant" />
                    {standard}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="border-b bg-primary py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 text-center">
          <h2 className="text-xl font-bold tracking-tight text-primary-foreground sm:text-2xl">
            Ready to Access the Monitoring System?
          </h2>
          <p className="mt-3 text-sm text-primary-foreground/70 max-w-lg mx-auto">
            Authorized government officers can log in to access the compliance dashboard,
            violation register, and spatial analysis tools.
          </p>
          <Link
            to="/auth"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
          >
            Access Monitoring Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 lg:py-10">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Shield className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-bold text-foreground">CSIDC Land Compliance Monitor</span>
              </div>
              <p className="text-2xs text-muted-foreground leading-relaxed max-w-sm">
                An initiative of the Chhattisgarh State Industrial Development Corporation
                for automated land-use monitoring and compliance enforcement.
              </p>
            </div>

            <div className="text-right space-y-1">
              <p className="text-2xs text-muted-foreground">
                System Version 1.0 · Pilot Release
              </p>
              <p className="text-2xs text-muted-foreground">
                For administrative access, contact the IT Cell, CSIDC Raipur
              </p>
              <p className="text-2xs text-muted-foreground/50">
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
