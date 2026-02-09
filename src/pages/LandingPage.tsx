import { Link } from "react-router-dom";
import { useEffect, useRef, useState, useCallback } from "react";
import {
  Shield, ArrowRight, Satellite, FileCheck, BarChart3, MapPin,
  Eye, TrendingDown, AlertTriangle, CheckCircle2, Layers, Database,
  Clock, Building2, ChevronRight, ExternalLink, Zap, Radar,
  ScanLine, Activity
} from "lucide-react";
import dashboardPreview from "@/assets/dashboard-preview.jpg";
import satelliteOverlay from "@/assets/satellite-overlay.jpg";

/* ═══════════════════════════════════════════════════════════
   SCROLL REVEAL HOOK
   ═══════════════════════════════════════════════════════════ */
function useReveal<T extends HTMLElement>(threshold = 0.1) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ═══════════════════════════════════════════════════════════
   PARALLAX HOOK — subtle depth on scroll
   ═══════════════════════════════════════════════════════════ */
function useParallax(speed = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const handle = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const viewCenter = window.innerHeight / 2;
      setOffset((center - viewCenter) * speed);
    };
    window.addEventListener("scroll", handle, { passive: true });
    handle();
    return () => window.removeEventListener("scroll", handle);
  }, [speed]);
  return { ref, offset };
}

/* ═══════════════════════════════════════════════════════════
   ANIMATED COUNTER — numbers that feel alive
   ═══════════════════════════════════════════════════════════ */
function AnimatedCounter({ end, suffix = "", duration = 1800 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const { ref, visible } = useReveal<HTMLSpanElement>(0.5);

  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [visible, end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════
   SECTION WRAPPER with reveal
   ═══════════════════════════════════════════════════════════ */
const RevealSection = ({
  children,
  className = "",
  id,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}) => {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      id={id}
      className={`transition-all ease-out ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transitionDuration: "800ms",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════
   FLOATING ORB — ambient background element
   ═══════════════════════════════════════════════════════════ */
const Orb = ({
  color,
  size,
  top,
  left,
  delay = 0,
}: {
  color: "lime" | "violet";
  size: number;
  top: string;
  left: string;
  delay?: number;
}) => (
  <div
    className="absolute rounded-full pointer-events-none animate-float-slow"
    style={{
      width: size,
      height: size,
      top,
      left,
      background:
        color === "lime"
          ? "radial-gradient(circle, hsl(82 100% 55% / 0.12) 0%, transparent 70%)"
          : "radial-gradient(circle, hsl(270 100% 65% / 0.1) 0%, transparent 70%)",
      filter: `blur(${size * 0.3}px)`,
      animationDelay: `${delay}s`,
    }}
  />
);

/* ═══════════════════════════════════════════════════════════
   BENTO CARD — glassmorphism + neo-brutalist shadow
   ═══════════════════════════════════════════════════════════ */
const BentoCard = ({
  children,
  className = "",
  glowColor = "lime",
  span = "",
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: "lime" | "violet" | "none";
  span?: string;
}) => (
  <div
    className={`
      glass-card rounded-2xl p-6 lg:p-8
      transition-all duration-300 ease-out
      hover:scale-[1.02] hover:shadow-glow-${glowColor === "violet" ? "violet" : "lime"}
      ${span}
      ${className}
    `}
  >
    {children}
  </div>
);

/* ═══════════════════════════════════════════════════════════
   STEP INDICATOR — process pipeline
   ═══════════════════════════════════════════════════════════ */
const StepPill = ({ number, active = false }: { number: string; active?: boolean }) => (
  <div
    className={`
      flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold
      transition-all duration-300
      ${active
        ? "bg-lime text-landing-base shadow-glow-lime"
        : "glass-card text-landing-text-muted"
      }
    `}
  >
    {number}
  </div>
);

/* ═══════════════════════════════════════════════════════════
   MAIN LANDING PAGE
   ═══════════════════════════════════════════════════════════ */
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-landing-base text-landing-text overflow-x-hidden grain-overlay">

      {/* ─── NAVIGATION ─── */}
      <header className="sticky top-0 z-50 glass-card-strong border-b border-landing-border/50">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime/10 border border-lime/20">
              <Shield className="h-4 w-4 text-lime" />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-sm font-bold tracking-tight font-grotesk text-landing-text">
                CSIDC
              </span>
              <span className="hidden sm:inline rounded-full border border-landing-border px-2.5 py-0.5 text-[9px] font-bold text-landing-text-muted uppercase tracking-[0.15em] font-mono">
                Pilot v1.0
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-landing-text-muted font-grotesk">
            <a href="#challenge" className="hover:text-lime transition-colors duration-200">Challenge</a>
            <a href="#system" className="hover:text-lime transition-colors duration-200">System</a>
            <a href="#capabilities" className="hover:text-lime transition-colors duration-200">Capabilities</a>
          </nav>

          <Link
            to="/auth"
            className="holo-glow inline-flex items-center gap-2 rounded-xl bg-lime px-5 py-2.5 text-[13px] font-bold text-landing-base transition-all duration-200 hover:bg-lime/90 active:scale-[0.97] font-grotesk"
          >
            Access System
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* ─── HERO — OVERSIZED TYPOGRAPHY + Z-DEPTH ─── */}
      <div className="relative min-h-[92vh] flex items-center overflow-hidden">
        {/* Ambient orbs */}
        <Orb color="lime" size={600} top="-10%" left="-5%" delay={0} />
        <Orb color="violet" size={500} top="40%" left="70%" delay={2} />
        <Orb color="lime" size={300} top="70%" left="20%" delay={4} />

        {/* Grid lines background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10 py-20 lg:py-0 w-full">
          <div className="grid gap-12 lg:grid-cols-[1.618fr,1fr] lg:gap-16 items-center">
            {/* Left — Kinetic typography block */}
            <div>
              {/* Small metadata — Swiss precision */}
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-8 bg-lime/40" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-lime/70">
                  Land Monitoring Platform
                </span>
              </div>

              {/* OVERSIZED serif heading */}
              <h1 className="font-display text-display-xl text-landing-text leading-[0.95]">
                <span className="block">Automated</span>
                <span className="block mt-1">
                  <span className="italic text-lime">Industrial</span>
                </span>
                <span className="block mt-1">Land Compliance</span>
              </h1>

              {/* Precise sans-serif body — contrast against serif */}
              <p className="mt-8 text-[15px] leading-[1.8] text-landing-text-muted font-grotesk max-w-[440px]">
                Satellite-driven compliance monitoring replacing expensive drone surveys.
                Built for government authorities managing industrial land allotments across Chhattisgarh.
              </p>

              {/* CTA row */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  to="/auth"
                  className="holo-glow group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-lime px-8 py-4 text-sm font-bold text-landing-base font-grotesk transition-all duration-200 hover:bg-lime/90 active:scale-[0.97]"
                >
                  Access Dashboard
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <a
                  href="#system"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-landing-border px-6 py-4 text-sm font-medium text-landing-text-muted font-grotesk transition-all duration-200 hover:bg-landing-surface hover:text-landing-text hover:border-landing-text-muted/30"
                >
                  See How It Works
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Metrics strip — monospace, heavy, confident */}
              <div className="mt-14 flex gap-12 items-end">
                <div>
                  <p className="text-4xl font-black font-mono text-landing-text tracking-tight">
                    <AnimatedCounter end={4} />
                  </p>
                  <p className="mt-1 text-[10px] font-mono uppercase tracking-[0.15em] text-landing-text-muted">
                    Regions
                  </p>
                </div>
                <div>
                  <p className="text-4xl font-black font-mono text-landing-text tracking-tight">
                    <AnimatedCounter end={12} />
                  </p>
                  <p className="mt-1 text-[10px] font-mono uppercase tracking-[0.15em] text-landing-text-muted">
                    Plots
                  </p>
                </div>
                <div>
                  <p className="text-4xl font-black font-mono text-lime tracking-tight">
                    <AnimatedCounter end={40} suffix="%" />
                  </p>
                  <p className="mt-1 text-[10px] font-mono uppercase tracking-[0.15em] text-landing-text-muted">
                    Cost Saved
                  </p>
                </div>
              </div>
            </div>

            {/* Right — Floating dashboard with Z-depth */}
            <div className="relative">
              <div className="animate-float relative">
                <div className="glass-card-strong rounded-2xl overflow-hidden shadow-brutal animate-pulse-glow">
                  <div className="flex items-center gap-1.5 border-b border-landing-border/30 px-4 py-3 bg-landing-surface/50">
                    <div className="h-2.5 w-2.5 rounded-full bg-status-violation/60" />
                    <div className="h-2.5 w-2.5 rounded-full bg-status-warning/60" />
                    <div className="h-2.5 w-2.5 rounded-full bg-status-compliant/60" />
                    <span className="ml-3 text-[10px] text-landing-text-muted/40 font-mono">
                      monitor.csidc.gov.in
                    </span>
                  </div>
                  <img
                    src={dashboardPreview}
                    alt="CSIDC monitoring dashboard with satellite map and compliance indicators"
                    className="w-full opacity-90"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating status card — overlapping element */}
              <div className="absolute -bottom-6 -left-6 glass-card-strong rounded-xl px-4 py-3 shadow-glow-lime iridescent-border z-20">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime/10">
                    <Activity className="h-4 w-4 text-lime" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-landing-text font-grotesk">Live Feed Active</p>
                    <p className="text-[10px] text-landing-text-muted font-mono">72h refresh cycle</p>
                  </div>
                </div>
              </div>

              {/* Floating scan indicator — top right */}
              <div className="absolute -top-4 -right-4 glass-card rounded-lg px-3 py-2 shadow-glow-violet z-20 hidden lg:block">
                <div className="flex items-center gap-2">
                  <ScanLine className="h-3.5 w-3.5 text-violet" />
                  <span className="text-[10px] font-mono font-bold text-violet">SCANNING</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── THE CHALLENGE — BENTO GRID ─── */}
      <RevealSection id="challenge" className="py-24 lg:py-36 relative">
        <Orb color="violet" size={400} top="10%" left="80%" delay={1} />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
          {/* Section header — extreme scale contrast */}
          <div className="mb-16 lg:mb-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-violet/40" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-violet/70">
                01 — The Challenge
              </span>
            </div>
            <h2 className="font-display text-display-lg text-landing-text max-w-[600px]">
              Manual Inspections{" "}
              <span className="italic text-violet">Cannot</span> Scale
            </h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-landing-text-muted font-grotesk max-w-[520px]">
              Thousands of industrial land allotments. Physical inspections and drone
              surveys can't keep up — violations go undetected for months.
            </p>
          </div>

          {/* Bento grid — asymmetric, golden ratio */}
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 auto-rows-[180px]">
            <BentoCard glowColor="violet" span="lg:col-span-5 lg:row-span-2" className="flex flex-col justify-between">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-status-warning/10 mb-5">
                  <Clock className="h-5 w-5 text-status-warning" />
                </div>
                <h3 className="text-lg font-bold font-grotesk text-landing-text">Delayed Detection</h3>
                <p className="mt-3 text-sm leading-relaxed text-landing-text-muted font-grotesk">
                  Violations remain unnoticed for months between scheduled inspections. By the time
                  they're discovered, encroachments are established and harder to reverse.
                </p>
              </div>
              <div className="flex items-center gap-2 mt-6">
                <div className="h-1.5 w-1.5 rounded-full bg-status-warning animate-pulse" />
                <span className="text-[10px] font-mono text-status-warning uppercase tracking-wider">
                  High Impact
                </span>
              </div>
            </BentoCard>

            <BentoCard glowColor="lime" span="lg:col-span-7" className="flex items-center gap-6">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-status-violation/10">
                <TrendingDown className="h-6 w-6 text-status-violation" />
              </div>
              <div>
                <h3 className="text-[15px] font-bold font-grotesk text-landing-text">High Survey Costs</h3>
                <p className="mt-1.5 text-sm text-landing-text-muted font-grotesk">
                  Drone surveys cost ₹15–25 lakh per region per assessment cycle.
                </p>
              </div>
              <div className="ml-auto hidden lg:block">
                <span className="text-3xl font-black font-mono text-status-violation/40">₹25L</span>
              </div>
            </BentoCard>

            <BentoCard glowColor="none" span="lg:col-span-4" className="flex flex-col justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/10 mb-4">
                <AlertTriangle className="h-5 w-5 text-violet" />
              </div>
              <h3 className="text-[15px] font-bold font-grotesk text-landing-text">Inconsistent Records</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-landing-text-muted font-grotesk">
                Manual record-keeping causes discrepancies between allotment data and actual land-use.
              </p>
            </BentoCard>

            <BentoCard glowColor="none" span="lg:col-span-3" className="flex flex-col justify-center items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-landing-surface-2 mb-4">
                <MapPin className="h-5 w-5 text-lime" />
              </div>
              <h3 className="text-[15px] font-bold font-grotesk text-landing-text">8–12</h3>
              <p className="text-xs text-landing-text-muted font-grotesk">
                Plots inspected per officer per day
              </p>
            </BentoCard>
          </div>
        </div>
      </RevealSection>

      {/* ─── HOW IT WORKS — PIPELINE ─── */}
      <RevealSection id="system" className="py-24 lg:py-36 relative border-t border-landing-border/30">
        <Orb color="lime" size={500} top="20%" left="-10%" delay={0} />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-16 lg:mb-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-lime/40" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-lime/70">
                02 — System Architecture
              </span>
            </div>
            <h2 className="font-display text-display-lg text-landing-text max-w-[600px]">
              How the Platform{" "}
              <span className="italic text-lime">Works</span>
            </h2>
          </div>

          {/* Process steps — large format */}
          <div className="grid gap-6 lg:grid-cols-4">
            {([
              {
                step: "01",
                icon: Database,
                title: "Data Ingestion",
                desc: "Official allotment records, plot boundaries, and sanctioned categories loaded.",
                active: true,
              },
              {
                step: "02",
                icon: Satellite,
                title: "Imagery Acquisition",
                desc: "High-resolution satellite imagery acquired at regular intervals per region.",
                active: false,
              },
              {
                step: "03",
                icon: Layers,
                title: "Automated Comparison",
                desc: "Area deviations computed between allotted boundaries and detected land-use.",
                active: false,
              },
              {
                step: "04",
                icon: FileCheck,
                title: "Compliance Reporting",
                desc: "Officers receive prioritized alerts with explainability reports.",
                active: false,
              },
            ] as const).map((item, i) => (
              <BentoCard key={i} glowColor={item.active ? "lime" : "none"} className="relative">
                <StepPill number={item.step} active={item.active} />
                <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-landing-surface-2">
                  <item.icon className="h-5 w-5 text-landing-text-muted" />
                </div>
                <h3 className="mt-4 text-[15px] font-bold font-grotesk text-landing-text">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-landing-text-muted font-grotesk">
                  {item.desc}
                </p>
                {/* Connector arrow (desktop) */}
                {i < 3 && (
                  <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                    <ChevronRight className="h-5 w-5 text-landing-border" />
                  </div>
                )}
              </BentoCard>
            ))}
          </div>

          {/* Satellite imagery — full-bleed with overlapping text */}
          <div className="mt-16 relative rounded-2xl overflow-hidden">
            <img
              src={satelliteOverlay}
              alt="Satellite view of Siltara Industrial Area with compliance monitoring overlays"
              className="w-full object-cover"
              style={{ maxHeight: 400 }}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-landing-base via-landing-base/30 to-transparent" />

            {/* Overlapping typography */}
            <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-display text-2xl lg:text-4xl italic text-landing-text">
                    Siltara Industrial Area
                  </p>
                  <p className="mt-2 text-xs text-landing-text-muted font-mono uppercase tracking-wider">
                    Raipur District · Chhattisgarh
                  </p>
                </div>
                <div className="hidden lg:flex items-center gap-3 glass-card rounded-xl px-4 py-3">
                  <Radar className="h-4 w-4 text-lime" />
                  <span className="text-xs font-mono font-bold text-lime">LIVE MONITORING</span>
                </div>
              </div>
            </div>

            {/* Iridescent top edge */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime/30 to-transparent" />
          </div>
        </div>
      </RevealSection>

      {/* ─── CAPABILITIES — ASYMMETRIC GOLDEN RATIO ─── */}
      <RevealSection id="capabilities" className="py-24 lg:py-36 relative border-t border-landing-border/30">
        <Orb color="violet" size={350} top="50%" left="90%" delay={3} />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr,1.618fr] items-start">
            {/* Left — sticky header block */}
            <div className="lg:sticky lg:top-32">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-violet/40" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-violet/70">
                  03 — Capabilities
                </span>
              </div>
              <h2 className="font-display text-display-md text-landing-text">
                What Officers{" "}
                <span className="italic text-violet">Can Do</span>
              </h2>
              <p className="mt-5 text-sm leading-[1.75] text-landing-text-muted font-grotesk max-w-[340px]">
                Role-based workflows for administrators, monitoring officers, and field inspectors.
              </p>
              <Link
                to="/auth"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-lime font-grotesk transition-colors duration-200 hover:text-lime/80"
              >
                View Dashboard
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Right — Capability cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {([
                {
                  icon: Eye,
                  title: "Identify Violations",
                  desc: "Detect encroachments, unauthorized constructions, and boundary deviations through automated satellite comparison.",
                  accent: "border-l-status-violation",
                  tag: "Detection",
                },
                {
                  icon: TrendingDown,
                  title: "Reduce Inspections",
                  desc: "Prioritize physical inspections only for high-risk plots, reducing survey costs by ~40%.",
                  accent: "border-l-lime",
                  tag: "Efficiency",
                },
                {
                  icon: BarChart3,
                  title: "Track Compliance",
                  desc: "Monitor compliance rates across regions with structured dashboards and exportable reports.",
                  accent: "border-l-violet",
                  tag: "Analytics",
                },
                {
                  icon: AlertTriangle,
                  title: "Manage Grievances",
                  desc: "File complaints linked to specific plots with full lifecycle tracking from submission to resolution.",
                  accent: "border-l-status-warning",
                  tag: "Workflow",
                },
              ] as const).map((item, i) => (
                <BentoCard key={i} glowColor="none" className={`border-l-2 ${item.accent}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-landing-surface-2">
                      <item.icon className="h-[18px] w-[18px] text-landing-text-muted" />
                    </div>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-[0.15em] text-landing-text-muted/50">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-bold font-grotesk text-landing-text">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-landing-text-muted font-grotesk">{item.desc}</p>
                </BentoCard>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* ─── TRUST — CREDENTIALS GRID ─── */}
      <RevealSection className="py-24 lg:py-36 relative border-t border-landing-border/30">
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-8 bg-landing-text-muted/20" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-landing-text-muted">
                04 — Credentials
              </span>
              <div className="h-px w-8 bg-landing-text-muted/20" />
            </div>
            <h2 className="font-display text-display-md text-landing-text">
              Built for <span className="italic text-lime">Government</span> Scale
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {([
              {
                title: "Data Sources",
                icon: Database,
                items: [
                  "Google Maps Satellite Imagery",
                  "Sentinel-2 Multispectral Data",
                  "Official CSIDC Allotment Records",
                  "Revenue Department Cadastral Maps",
                ],
              },
              {
                title: "Security Architecture",
                icon: Shield,
                items: [
                  "Role-based access control (RBAC)",
                  "Audit trail for all officer actions",
                  "Encrypted data at rest and in transit",
                  "Pilot-ready deployment architecture",
                ],
              },
              {
                title: "Compliance Standards",
                icon: FileCheck,
                items: [
                  "Government of India IT guidelines",
                  "National Data Sharing Policy",
                  "Geospatial data standards (OGC)",
                  "Designed for NIC infrastructure",
                ],
              },
            ] as const).map((col, ci) => (
              <BentoCard key={ci} glowColor="none">
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-landing-surface-2">
                    <col.icon className="h-4 w-4 text-lime" />
                  </div>
                  <h3 className="text-[15px] font-bold font-grotesk text-landing-text">{col.title}</h3>
                </div>
                <ul className="space-y-3">
                  {col.items.map((item, ii) => (
                    <li key={ii} className="flex items-start gap-2.5 text-xs text-landing-text-muted font-grotesk leading-relaxed">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-lime/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </BentoCard>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ─── CTA BAND — HOLOGRAPHIC ─── */}
      <RevealSection className="relative py-20 lg:py-28 border-t border-landing-border/30 overflow-hidden">
        <Orb color="lime" size={400} top="-20%" left="30%" />
        <Orb color="violet" size={300} top="40%" left="70%" delay={2} />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="glass-card-strong rounded-3xl p-10 lg:p-16 text-center relative overflow-hidden">
            {/* Gradient top edge */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime/40 to-transparent" />

            <h2 className="font-display text-display-md text-landing-text">
              Ready to <span className="italic text-lime">Access</span> the System?
            </h2>
            <p className="mt-4 text-sm text-landing-text-muted font-grotesk max-w-lg mx-auto leading-relaxed">
              Authorized government officers can log in to access the compliance dashboard,
              violation register, and spatial analysis tools.
            </p>
            <Link
              to="/auth"
              className="holo-glow mt-8 inline-flex items-center gap-2.5 rounded-2xl bg-lime px-8 py-4 text-sm font-bold text-landing-base font-grotesk transition-all duration-200 hover:bg-lime/90 active:scale-[0.97]"
            >
              Access Monitoring Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* ─── FOOTER — OFFICIAL ─── */}
      <footer className="border-t border-landing-border/30 py-10 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime/10 border border-lime/20">
                  <Shield className="h-3.5 w-3.5 text-lime" />
                </div>
                <span className="text-sm font-bold text-landing-text font-grotesk tracking-tight">
                  CSIDC Land Compliance Monitor
                </span>
              </div>
              <p className="text-xs text-landing-text-muted font-grotesk leading-relaxed max-w-[420px]">
                An initiative of the Chhattisgarh State Industrial Development Corporation
                for automated land-use monitoring and compliance enforcement.
              </p>
            </div>

            <div className="sm:text-right space-y-2">
              <p className="text-xs text-landing-text-muted font-mono">
                v1.0.0 · Pilot Release
              </p>
              <p className="text-[11px] text-landing-text-muted/50 font-grotesk">
                IT Cell, CSIDC Raipur · Administrative Access
              </p>
              <p className="text-[11px] text-landing-text-muted/30 font-grotesk">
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
