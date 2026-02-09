import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import {
  Shield, ArrowRight, Satellite, BarChart3, MapPin,
  CheckCircle2, FileText, AlertTriangle, Eye, Clock,
  Layers, Database, Users, ChevronRight
} from "lucide-react";

const Landing = () => {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground text-sm">Loading…</div>
      </div>
    );
  }

  if (session) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ─── Top Bar ─── */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="mx-auto max-w-6xl flex items-center justify-between h-14 px-5 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Shield className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <span className="text-[13px] font-bold tracking-tight text-foreground leading-none block">
                CSIDC Land Monitor
              </span>
              <span className="text-2xs text-muted-foreground leading-none block mt-0.5">
                Industrial Compliance System
              </span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-[13px] text-muted-foreground font-medium">
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
            <a href="#capabilities" className="hover:text-foreground transition-colors">Capabilities</a>
            <a href="#data-sources" className="hover:text-foreground transition-colors">Data Sources</a>
          </nav>
          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Officer Login
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </header>

      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="relative mx-auto max-w-6xl px-5 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="max-w-3xl">
            {/* Institutional label */}
            <div className="inline-flex items-center gap-2 rounded-md border bg-card px-3 py-1.5 mb-6">
              <div className="h-1.5 w-1.5 rounded-full bg-status-compliant" />
              <span className="text-2xs font-semibold text-muted-foreground uppercase tracking-[0.1em]">
                Government of Chhattisgarh · CSIDC
              </span>
            </div>

            <h1 className="text-[2rem] leading-[1.15] font-bold tracking-tight text-foreground sm:text-[2.5rem] lg:text-[3rem]">
              Automated Monitoring of<br />
              Industrial Land Allotments
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground max-w-2xl sm:text-lg">
              A centralized platform for monitoring land-use compliance across industrial 
              areas using satellite imagery and official allotment records — replacing 
              manual inspections with continuous, evidence-based oversight.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/auth"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Access Monitoring Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-lg border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
              >
                View System Overview
              </a>
            </div>

            {/* Key metrics strip */}
            <div className="mt-12 flex flex-wrap gap-8 border-t pt-8">
              <MetricPill label="Industrial Regions" value="4 Active" />
              <MetricPill label="Plots Monitored" value="12+" />
              <MetricPill label="Update Frequency" value="< 48 hrs" />
              <MetricPill label="Cost Reduction" value="~85%" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── The Administrative Challenge ─── */}
      <section className="border-t bg-card">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 py-16 lg:py-20">
          <SectionLabel>The Administrative Challenge</SectionLabel>
          <h2 className="mt-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl max-w-2xl">
            Manual land monitoring is expensive, inconsistent, and difficult to scale
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-2xl">
            Industrial development authorities currently rely on periodic physical inspections 
            and drone surveys to verify land-use compliance. These methods are resource-intensive, 
            produce inconsistent data, and cannot provide continuous monitoring across large regions.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ChallengeCard
              icon={Clock}
              title="Infrequent Monitoring"
              desc="Physical inspections occur quarterly or annually, leaving months of unmonitored activity between reviews."
            />
            <ChallengeCard
              icon={AlertTriangle}
              title="High Survey Costs"
              desc="Drone surveys cost ₹15,000–₹40,000 per site. Across hundreds of plots, costs become prohibitive for regular assessments."
            />
            <ChallengeCard
              icon={FileText}
              title="Inconsistent Records"
              desc="Paper-based reporting and manual measurements produce varying results across different inspection teams and visits."
            />
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section id="how-it-works" className="border-t">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 py-16 lg:py-20">
          <SectionLabel>How the System Works</SectionLabel>
          <h2 className="mt-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl max-w-2xl">
            Four-step automated compliance verification
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-2xl">
            The platform cross-references satellite imagery with official allotment records to 
            identify deviations — generating actionable compliance reports without requiring 
            physical site visits.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-px bg-border rounded-lg overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
            <WorkflowStep
              step="01"
              icon={Database}
              title="Reference Data Ingestion"
              desc="Official allotment records, plot boundaries, and area measurements are loaded as the compliance baseline."
            />
            <WorkflowStep
              step="02"
              icon={Satellite}
              title="Satellite Imagery Capture"
              desc="High-resolution satellite data is acquired at regular intervals for each monitored industrial region."
            />
            <WorkflowStep
              step="03"
              icon={Layers}
              title="Automated Comparison"
              desc="Detected land-use is compared against allotted boundaries. Area deviations and usage anomalies are flagged."
            />
            <WorkflowStep
              step="04"
              icon={BarChart3}
              title="Compliance Classification"
              desc="Each plot is classified as Compliant, Warning, or Violation with a detailed explainability report for review."
            />
          </div>
        </div>
      </section>

      {/* ─── Capabilities ─── */}
      <section id="capabilities" className="border-t bg-card">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 py-16 lg:py-20">
          <SectionLabel>What Authorities Can Do</SectionLabel>
          <h2 className="mt-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl max-w-2xl">
            Operational tools for monitoring officers
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <CapabilityItem
              icon={Eye}
              title="Identify encroachments and underutilization"
              desc="Automated area analysis detects when allotted land is being used beyond sanctioned boundaries or remains significantly underutilized."
            />
            <CapabilityItem
              icon={MapPin}
              title="Spatial visualization of all monitored plots"
              desc="Interactive map interface with satellite overlay showing plot boundaries, compliance status, and region-level summaries."
            />
            <CapabilityItem
              icon={BarChart3}
              title="Track high-risk plots with deviation metrics"
              desc="Dashboard highlights plots with the largest deviations, allowing officers to prioritize field visits for the most critical cases."
            />
            <CapabilityItem
              icon={FileText}
              title="Generate evidence-based compliance reports"
              desc="Each plot includes a detailed explainability report showing allotted vs. detected area, confidence levels, and violation classification."
            />
            <CapabilityItem
              icon={Users}
              title="Process citizen and field officer complaints"
              desc="Integrated grievance tracking system for managing complaints related to specific plots, with status tracking and resolution notes."
            />
            <CapabilityItem
              icon={Clock}
              title="Reduce dependency on physical inspections"
              desc="Continuous satellite monitoring replaces periodic site visits, reducing inspection costs by an estimated 80–90% while improving coverage."
            />
          </div>
        </div>
      </section>

      {/* ─── Data Sources & Trust ─── */}
      <section id="data-sources" className="border-t">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 py-16 lg:py-20">
          <SectionLabel>Data Sources & Architecture</SectionLabel>
          <h2 className="mt-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl max-w-2xl">
            Built on verified public data infrastructure
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <TrustCard
              label="Satellite Imagery"
              items={["Google Maps Satellite Tiles", "Sentinel-2 (ESA / Copernicus)", "Sub-meter resolution capture"]}
            />
            <TrustCard
              label="Reference Records"
              items={["Official CSIDC allotment data", "Survey of India boundaries", "Revenue department coordinates"]}
            />
            <TrustCard
              label="System Architecture"
              items={["Pilot-ready deployment", "Role-based access control", "Audit trail for all actions"]}
            />
          </div>

          <div className="mt-10 rounded-lg border bg-secondary/30 px-6 py-5">
            <p className="text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">Designed for Government Monitoring.</span>{" "}
              This platform is built to meet the operational requirements of industrial development 
              authorities. All data processing follows documented methodologies with full audit 
              trails. The system architecture supports multi-region deployment and role-based 
              access for administrative, field, and monitoring officers.
            </p>
          </div>
        </div>
      </section>

      {/* ─── CTA Band ─── */}
      <section className="border-t bg-primary">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 py-12 lg:py-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-lg font-bold text-primary-foreground sm:text-xl">
              Access the Monitoring Dashboard
            </h2>
            <p className="mt-1.5 text-sm text-primary-foreground/70">
              Authorized officers can view live compliance data across all monitored regions.
            </p>
          </div>
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary hover:bg-primary-foreground/90 transition-colors flex-shrink-0"
          >
            Officer Login
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t bg-card">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded bg-primary">
                <Shield className="h-3.5 w-3.5 text-primary-foreground" />
              </div>
              <div>
                <span className="text-xs font-bold text-foreground block leading-none">
                  CSIDC Land Monitoring System
                </span>
                <span className="text-2xs text-muted-foreground block mt-0.5 leading-none">
                  Industrial Compliance Platform
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-2xs text-muted-foreground">
              <span>Version 1.0 · Pilot Release</span>
              <span className="hidden sm:inline">·</span>
              <span>Chhattisgarh State Industrial Development Corporation</span>
              <span className="hidden sm:inline">·</span>
              <Link to="/auth" className="hover:text-foreground transition-colors font-medium">
                Administrative Access
              </Link>
            </div>
          </div>
          <div className="mt-6 pt-5 border-t">
            <p className="text-2xs text-muted-foreground/60 leading-relaxed max-w-3xl">
              This system is intended for use by authorized government personnel only. 
              Unauthorized access is prohibited. All user activity is logged and subject to audit. 
              Data presented is derived from satellite imagery and official records; field 
              verification is recommended for enforcement actions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

/* ─── Sub-components ─── */

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="text-2xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
    {children}
  </span>
);

const MetricPill = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="text-2xs text-muted-foreground uppercase tracking-[0.1em] font-medium">{label}</p>
    <p className="text-lg font-bold text-foreground mt-0.5 tabular-nums tracking-tight">{value}</p>
  </div>
);

const ChallengeCard = ({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) => (
  <div className="rounded-lg border bg-background p-5">
    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary mb-4">
      <Icon className="h-4 w-4 text-muted-foreground" />
    </div>
    <h3 className="text-sm font-bold text-foreground">{title}</h3>
    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{desc}</p>
  </div>
);

const WorkflowStep = ({ step, icon: Icon, title, desc }: { step: string; icon: any; title: string; desc: string }) => (
  <div className="bg-card p-6 flex flex-col">
    <div className="flex items-center gap-3 mb-4">
      <span className="text-2xs font-bold text-muted-foreground/40 font-mono">{step}</span>
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
        <Icon className="h-4 w-4 text-foreground" />
      </div>
    </div>
    <h3 className="text-sm font-bold text-foreground">{title}</h3>
    <p className="mt-2 text-xs leading-relaxed text-muted-foreground flex-1">{desc}</p>
  </div>
);

const CapabilityItem = ({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) => (
  <div className="flex gap-4 p-4 rounded-lg border bg-background">
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary flex-shrink-0 mt-0.5">
      <Icon className="h-[18px] w-[18px] text-foreground" />
    </div>
    <div>
      <h3 className="text-sm font-bold text-foreground">{title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  </div>
);

const TrustCard = ({ label, items }: { label: string; items: string[] }) => (
  <div className="rounded-lg border bg-card p-5">
    <h3 className="text-xs font-bold text-foreground uppercase tracking-[0.08em]">{label}</h3>
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <CheckCircle2 className="h-3.5 w-3.5 text-status-compliant mt-0.5 flex-shrink-0" />
          <span className="text-xs text-muted-foreground leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default Landing;
