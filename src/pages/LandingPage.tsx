import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  Shield, ArrowRight, Satellite, FileCheck, BarChart3,
  Eye, TrendingDown, AlertTriangle, CheckCircle2, Layers, Database,
  Clock, MapPin, ChevronRight, ExternalLink,
  Activity, ScanLine, Radar, Crosshair
} from "lucide-react";
import dashboardPreview from "@/assets/dashboard-preview.jpg";
import satelliteOverlay from "@/assets/satellite-overlay.jpg";

/* ═══════════════════════════════════════════════════════
   HOOKS
   ═══════════════════════════════════════════════════════ */

function useReveal<T extends HTMLElement>(threshold = 0.08) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function useParallax(speed = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [y, setY] = useState(0);
  useEffect(() => {
    const tick = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      setY((center - window.innerHeight / 2) * speed);
    };
    window.addEventListener("scroll", tick, { passive: true });
    tick();
    return () => window.removeEventListener("scroll", tick);
  }, [speed]);
  return { ref, y };
}

/* ═══════════════════════════════════════════════════════
   ANIMATED COUNTER — numbers snap in with weight
   ═══════════════════════════════════════════════════════ */
function AnimatedCounter({ end, suffix = "", prefix = "" }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, visible } = useReveal<HTMLSpanElement>(0.5);
  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    const dur = 1600;
    const step = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setCount(Math.floor(eased * end));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [visible, end]);
  return <span ref={ref} className="tabular-nums">{prefix}{count}{suffix}</span>;
}

/* ═══════════════════════════════════════════════════════
   SECTION REVEAL WRAPPER
   ═══════════════════════════════════════════════════════ */
const Reveal = ({
  children, className = "", id, delay = 0
}: {
  children: React.ReactNode; className?: string; id?: string; delay?: number;
}) => {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <section
      ref={ref} id={id} className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
        transition: `opacity 900ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >{children}</section>
  );
};

/* ═══════════════════════════════════════════════════════
   FLOATING 3D GLASS STRUCTURE — organic shapes
   ═══════════════════════════════════════════════════════ */
const GlassOrb = ({
  size, top, left, color = "green", delay = 0, blur = 0.4
}: {
  size: number; top: string; left: string; color?: "green" | "cyan" | "mixed"; delay?: number; blur?: number;
}) => {
  const gradient = color === "green"
    ? "radial-gradient(circle, rgba(0,255,135,0.15) 0%, rgba(0,255,135,0.02) 50%, transparent 70%)"
    : color === "cyan"
    ? "radial-gradient(circle, rgba(96,239,255,0.12) 0%, rgba(96,239,255,0.02) 50%, transparent 70%)"
    : "radial-gradient(circle, rgba(0,255,135,0.1) 0%, rgba(96,239,255,0.08) 30%, transparent 70%)";

  return (
    <div
      className="absolute rounded-full pointer-events-none animate-float-slow"
      style={{
        width: size, height: size, top, left,
        background: gradient,
        filter: `blur(${size * blur}px)`,
        animationDelay: `${delay}s`,
      }}
    />
  );
};

/* ═══════════════════════════════════════════════════════
   GLASS CARD — glassmorphism + liquid hover
   ═══════════════════════════════════════════════════════ */
const GlassCard = ({
  children, className = "", aurora = false, span = "", style
}: {
  children: React.ReactNode; className?: string; aurora?: boolean; span?: string; style?: React.CSSProperties;
}) => (
  <div className={`
    ${aurora ? "glass-card-aurora" : "glass-card"} rounded-3xl p-7 lg:p-8
    liquid-hover cursor-default
    ${span} ${className}
  `} style={style}>
    {children}
  </div>
);

/* ═══════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════ */
const LandingPage = () => {
  const heroParallax = useParallax(0.08);

  return (
    <div className="min-h-screen bg-landing-base text-landing-text overflow-x-hidden grain-overlay">

      {/* ─────────────── NAVIGATION ─────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-card-strong border-b border-landing-border/40">
        <div className="mx-auto flex h-[60px] max-w-[1400px] items-center justify-between px-6 lg:px-12">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-landing-surface-2 border border-landing-border">
              <Shield className="h-4 w-4 aurora-gradient-text" style={{ WebkitTextFillColor: "unset", color: "#00FF87" }} />
            </div>
            <span className="text-[13px] font-bold tracking-[0.02em] text-landing-text font-grotesk">
              CSIDC
            </span>
            <span className="hidden sm:inline rounded-full border border-landing-border px-2 py-0.5 text-[8px] font-bold text-landing-text-dim uppercase tracking-[0.18em] font-mono">
              v1.0
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-10 text-[12px] font-semibold text-landing-text-muted uppercase tracking-[0.12em] font-grotesk">
            <a href="#challenge" className="hover:text-aurora-green transition-colors duration-200">Challenge</a>
            <a href="#system" className="hover:text-aurora-green transition-colors duration-200">System</a>
            <a href="#capabilities" className="hover:text-aurora-green transition-colors duration-200">Capabilities</a>
          </nav>

          <Link
            to="/auth"
            className="aurora-glow aurora-gradient inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-[12px] font-bold text-landing-base uppercase tracking-[0.06em] font-grotesk transition-all duration-200 active:scale-[0.96]"
          >
            Access
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* ─────────────── HERO — DIGITAL SURREALISM ─────────────── */}
      <div className="relative min-h-screen flex items-center pt-[60px] overflow-hidden" ref={heroParallax.ref}>

        {/* Background text — decorative serif behind content */}
        <div className="bg-text text-[18vw] top-[15%] left-[-5%] leading-none">
          MONITOR
        </div>
        <div className="bg-text text-[12vw] bottom-[10%] right-[-3%] leading-none">
          COMPLY
        </div>

        {/* Floating 3D glass orbs */}
        <GlassOrb size={700} top="-15%" left="-8%" color="green" delay={0} />
        <GlassOrb size={500} top="35%" left="65%" color="cyan" delay={2} />
        <GlassOrb size={350} top="65%" left="15%" color="mixed" delay={4} />
        <GlassOrb size={200} top="10%" left="80%" color="green" delay={1} blur={0.6} />

        {/* Fine grid — structure beneath chaos */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Diagonal aurora line */}
        <div
          className="absolute top-0 left-0 w-[200%] h-px opacity-20"
          style={{
            background: "linear-gradient(90deg, transparent, #00FF87, #60EFFF, transparent)",
            transform: "rotate(-15deg) translateY(40vh)",
            transformOrigin: "left center",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12 py-20 lg:py-0 w-full">
          <div className="grid gap-12 lg:grid-cols-[1.618fr,1fr] lg:gap-20 items-center">

            {/* Left — Kinetic typography with extreme scale */}
            <div style={{ transform: `translateY(${heroParallax.y * 0.3}px)` }}>
              {/* Tiny precise metadata */}
              <div className="flex items-center gap-4 mb-10">
                <div className="h-px w-10 aurora-gradient" />
                <span className="text-[9px] font-mono font-bold uppercase tracking-[0.25em] text-landing-text-muted">
                  Chhattisgarh · Industrial Development Corporation
                </span>
              </div>

              {/* Minimal sans heading */}
              <h1 className="font-grotesk text-display-hero text-landing-text font-extrabold tracking-tighter">
                <span className="block">Automated</span>
                <span className="block">
                  <span className="aurora-gradient-text">Industrial</span>
                </span>
                <span className="block">Land Compliance</span>
              </h1>

              {/* Geometric sans body — precision contrast */}
              <p className="mt-10 text-[15px] leading-[1.9] text-landing-text-muted max-w-[460px]" style={{ fontFamily: "'Inter', sans-serif" }}>
                Satellite-driven compliance monitoring replacing expensive drone surveys.
                Built for government authorities managing industrial land allotments.
              </p>

              {/* CTAs — Aurora gradient with Gaussian glow */}
              <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  to="/auth"
                  className="aurora-glow group aurora-gradient-animated inline-flex items-center justify-center gap-3 rounded-3xl px-9 py-[18px] text-[13px] font-bold text-landing-base font-grotesk tracking-[0.02em] transition-all duration-300 active:scale-[0.96]"
                >
                  Access Monitoring Dashboard
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <a
                  href="#system"
                  className="glass-card inline-flex items-center justify-center gap-2 rounded-3xl px-7 py-[18px] text-[13px] font-medium text-landing-text-muted font-grotesk transition-all duration-300 hover:bg-landing-surface hover:text-landing-text"
                >
                  How It Works
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Metric counters — monospace, heavy */}
              <div className="mt-16 flex gap-14 items-end">
                {[
                  { end: 4, label: "Regions" },
                  { end: 12, label: "Plots" },
                  { end: 40, suffix: "%", label: "Cost Saved", highlight: true },
                ].map((m, i) => (
                  <div key={i}>
                    <p className={`text-[2.5rem] font-black font-mono tracking-tighter leading-none ${m.highlight ? "aurora-gradient-text" : "text-landing-text"}`}>
                      <AnimatedCounter end={m.end} suffix={m.suffix || ""} prefix={m.highlight ? "~" : ""} />
                    </p>
                    <p className="mt-2 text-[9px] font-mono uppercase tracking-[0.2em] text-landing-text-dim">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — 3D floating dashboard with parallax */}
            <div className="relative" style={{ transform: `translateY(${heroParallax.y * -0.5}px)` }}>
              {/* Main dashboard card */}
              <div className="animate-float relative">
                <div className="glass-card-strong rounded-3xl overflow-hidden shadow-brutal animate-pulse-glow">
                  <div className="flex items-center gap-2 border-b border-landing-border/20 px-5 py-3 bg-landing-surface/30">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: "#FF605C" }} />
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: "#FFBD44" }} />
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: "#00CA4E" }} />
                    <span className="ml-4 text-[9px] text-landing-text-dim font-mono tracking-wider">
                      monitor.csidc.gov.in
                    </span>
                  </div>
                  <img
                    src={dashboardPreview}
                    alt="CSIDC monitoring dashboard with satellite map and compliance status"
                    className="w-full opacity-85"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Overlapping status card — breaks the grid */}
              <div className="absolute -bottom-8 -left-8 glass-card-aurora rounded-2xl px-5 py-4 shadow-glow-aurora iridescent-border z-20">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "rgba(0,255,135,0.1)" }}>
                    <Activity className="h-4 w-4" style={{ color: "#00FF87" }} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-landing-text font-grotesk">Live Feed Active</p>
                    <p className="text-[9px] text-landing-text-dim font-mono tracking-wider">72h REFRESH</p>
                  </div>
                </div>
              </div>

              {/* Floating scan badge — top right, organic position */}
              <div className="absolute -top-5 -right-5 glass-card rounded-xl px-4 py-2.5 shadow-glow-aurora z-20 hidden lg:flex items-center gap-2 animate-float-reverse">
                <ScanLine className="h-3.5 w-3.5" style={{ color: "#60EFFF" }} />
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider" style={{ color: "#60EFFF" }}>
                  Scanning
                </span>
              </div>

              {/* Orbiting dot */}
              <div className="absolute top-1/2 left-1/2 hidden lg:block" style={{ "--orbit-radius": "160px" } as React.CSSProperties}>
                <div className="animate-orbit">
                  <div className="h-2 w-2 rounded-full aurora-gradient shadow-glow-aurora" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────── THE CHALLENGE — ASYMMETRIC BENTO ─────────────── */}
      <Reveal id="challenge" className="py-28 lg:py-40 relative">
        <GlassOrb size={400} top="5%" left="85%" color="cyan" delay={1} />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
          {/* Background text */}
          <div className="bg-text text-[14vw] top-0 right-[-5%]">SCALE</div>

          {/* Section header — extreme scale contrast */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12" style={{ background: "linear-gradient(90deg, #60EFFF, transparent)" }} />
              <span className="text-[9px] font-mono font-bold uppercase tracking-[0.25em] text-landing-text-dim">
                01 — The Administrative Challenge
              </span>
            </div>
            <h2 className="font-grotesk text-display-xl text-landing-text font-extrabold tracking-tight max-w-[700px]">
              Manual Inspections{" "}
              <span style={{ color: "#60EFFF" }}>Cannot</span>{" "}
              Scale
            </h2>
            <p className="mt-6 text-[15px] leading-[1.9] text-landing-text-muted max-w-[540px]" style={{ fontFamily: "'Inter', sans-serif" }}>
              Thousands of industrial land allotments across Chhattisgarh. Physical inspections
              and periodic drone surveys are too expensive, too slow, and too late.
            </p>
          </div>

          {/* Bento grid — golden ratio asymmetry, 48px gutters */}
          <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-12 auto-rows-[200px]">
            {/* Large feature card — spans golden ratio */}
            <GlassCard aurora span="lg:col-span-7 lg:row-span-2 flex flex-col justify-between">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl mb-6" style={{ background: "rgba(255,189,68,0.08)" }}>
                  <Clock className="h-6 w-6" style={{ color: "#FFBD44" }} />
                </div>
                <h3 className="text-xl font-bold font-grotesk text-landing-text">Delayed Detection</h3>
                <p className="mt-4 text-sm leading-[1.8] text-landing-text-muted" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Violations remain invisible for months between scheduled inspections.
                  By the time they're discovered, encroachments are deeply established
                  and legal remediation becomes exponentially more complex and expensive.
                </p>
              </div>
              <div className="flex items-center gap-3 mt-8">
                <div className="h-2 w-2 rounded-full animate-pulse" style={{ background: "#FFBD44" }} />
                <span className="text-[9px] font-mono font-bold uppercase tracking-[0.2em]" style={{ color: "#FFBD44" }}>
                  Critical Impact
                </span>
              </div>
            </GlassCard>

            {/* Stacked right cards */}
            <GlassCard span="lg:col-span-5 flex items-center gap-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl" style={{ background: "rgba(255,96,92,0.08)" }}>
                <TrendingDown className="h-5 w-5" style={{ color: "#FF605C" }} />
              </div>
              <div className="flex-1">
                <h3 className="text-[14px] font-bold font-grotesk text-landing-text">High Survey Costs</h3>
                <p className="mt-1 text-xs text-landing-text-muted" style={{ fontFamily: "'Inter', sans-serif" }}>
                  ₹15–25 lakh per region per assessment cycle.
                </p>
              </div>
              <span className="text-3xl font-black font-mono text-landing-text-dim hidden sm:block">₹25L</span>
            </GlassCard>

            <GlassCard span="lg:col-span-3 flex flex-col justify-center items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl mb-4" style={{ background: "rgba(96,239,255,0.08)" }}>
                <AlertTriangle className="h-5 w-5" style={{ color: "#60EFFF" }} />
              </div>
              <h3 className="text-[14px] font-bold font-grotesk text-landing-text">Inconsistent</h3>
              <p className="mt-1 text-[11px] text-landing-text-muted" style={{ fontFamily: "'Inter', sans-serif" }}>
                Manual records vs. actual land-use
              </p>
            </GlassCard>

            <GlassCard span="lg:col-span-2 flex flex-col justify-center items-center text-center">
              <p className="text-4xl font-black font-mono aurora-gradient-text leading-none">8</p>
              <p className="mt-2 text-[9px] font-mono uppercase tracking-[0.2em] text-landing-text-dim">
                Plots / Day
              </p>
              <p className="text-[10px] text-landing-text-dim mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>per officer</p>
            </GlassCard>
          </div>
        </div>
      </Reveal>

      {/* ─────────────── HOW IT WORKS — PIPELINE ─────────────── */}
      <Reveal id="system" className="py-28 lg:py-40 relative border-t border-landing-border/20">
        <GlassOrb size={600} top="10%" left="-12%" color="green" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
          <div className="bg-text text-[16vw] bottom-[5%] left-[-8%]">SYSTEM</div>

          <div className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 aurora-gradient" />
              <span className="text-[9px] font-mono font-bold uppercase tracking-[0.25em] text-landing-text-dim">
                02 — System Architecture
              </span>
            </div>
            <h2 className="font-grotesk text-display-xl text-landing-text font-extrabold tracking-tight max-w-[600px]">
              How the Platform{" "}
              <span className="aurora-gradient-text">Works</span>
            </h2>
          </div>

          {/* Pipeline steps */}
          <div className="grid gap-5 lg:grid-cols-4 relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-[52px] left-[12%] right-[12%] h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,255,135,0.2), rgba(96,239,255,0.2), transparent)" }} />

            {([
              { step: "01", icon: Database, title: "Data Ingestion", desc: "Official allotment records, plot boundaries, and sanctioned categories loaded.", active: true },
              { step: "02", icon: Satellite, title: "Imagery Acquisition", desc: "High-resolution satellite imagery acquired at regular intervals per region." },
              { step: "03", icon: Layers, title: "Automated Comparison", desc: "Area deviations computed between allotted boundaries and detected land-use." },
              { step: "04", icon: FileCheck, title: "Compliance Reporting", desc: "Officers receive prioritized alerts with explainability reports." },
            ] as const).map((item, i) => (
              <GlassCard key={i} aurora={'active' in item} className="relative">
                {/* Step number */}
                <div className={`
                  flex h-11 w-11 items-center justify-center rounded-xl font-mono text-sm font-bold mb-5
                  ${'active' in item
                    ? "aurora-gradient text-landing-base shadow-glow-aurora"
                    : "bg-landing-surface-2 text-landing-text-dim border border-landing-border"
                  }
                `}>
                  {item.step}
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-landing-surface-2 mb-4">
                  <item.icon className="h-5 w-5 text-landing-text-muted" />
                </div>
                <h3 className="text-[14px] font-bold font-grotesk text-landing-text">{item.title}</h3>
                <p className="mt-2 text-xs leading-[1.7] text-landing-text-muted" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</p>

                {i < 3 && (
                  <div className="hidden lg:flex absolute -right-3 top-[52px] z-20">
                    <ChevronRight className="h-4 w-4 text-landing-border" />
                  </div>
                )}
              </GlassCard>
            ))}
          </div>

          {/* Satellite imagery — full width with overlapping type */}
          <div className="mt-20 relative rounded-3xl overflow-hidden">
            <img
              src={satelliteOverlay}
              alt="Satellite view of Siltara Industrial Area"
              className="w-full object-cover"
              style={{ maxHeight: 440 }}
              loading="lazy"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, hsl(0 0% 2%) 0%, hsl(0 0% 2% / 0.4) 40%, transparent 70%)" }} />

            {/* Overlapping serif typography on image */}
            <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-14">
              <div className="flex items-end justify-between gap-8">
                <div>
              <p className="font-grotesk text-3xl lg:text-5xl text-landing-text font-extrabold tracking-tight leading-[0.95]">
                    Siltara Industrial Area
                  </p>
                  <p className="mt-3 text-[10px] text-landing-text-dim font-mono uppercase tracking-[0.2em]">
                    Raipur District · Chhattisgarh · 21.3149° N, 81.6351° E
                  </p>
                </div>
                <div className="hidden lg:flex glass-card-aurora items-center gap-3 rounded-2xl px-5 py-3">
                  <Radar className="h-4 w-4" style={{ color: "#00FF87" }} />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider" style={{ color: "#00FF87" }}>Live</span>
                </div>
              </div>
            </div>

            {/* Aurora line across top */}
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 10%, #00FF87, #60EFFF, transparent 90%)" }} />
          </div>
        </div>
      </Reveal>

      {/* ─────────────── CAPABILITIES — GOLDEN RATIO SPLIT ─────────────── */}
      <Reveal id="capabilities" className="py-28 lg:py-40 relative border-t border-landing-border/20">
        <GlassOrb size={350} top="40%" left="90%" color="cyan" delay={3} />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
          <div className="grid gap-20 lg:grid-cols-[1fr,1.618fr] items-start">
            {/* Left — sticky, serif-heavy header */}
            <div className="lg:sticky lg:top-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12" style={{ background: "linear-gradient(90deg, #60EFFF, transparent)" }} />
                <span className="text-[9px] font-mono font-bold uppercase tracking-[0.25em] text-landing-text-dim">
                  03 — Officer Capabilities
                </span>
              </div>
              <h2 className="font-grotesk text-display-lg text-landing-text font-extrabold tracking-tight">
                What Officers<br />
                <span style={{ color: "#60EFFF" }}>Can Do</span>
              </h2>
              <p className="mt-6 text-sm leading-[1.8] text-landing-text-muted max-w-[360px]" style={{ fontFamily: "'Inter', sans-serif" }}>
                Role-based workflows for administrators, monitoring officers, and field inspectors.
              </p>
              <Link
                to="/auth"
                className="mt-8 inline-flex items-center gap-2 text-[13px] font-bold font-grotesk transition-colors duration-200 aurora-gradient-text hover:opacity-80"
              >
                View Dashboard
                <ExternalLink className="h-3.5 w-3.5" style={{ color: "#00FF87" }} />
              </Link>
            </div>

            {/* Right — capability cards with left-border accents */}
            <div className="grid gap-4 sm:grid-cols-2">
              {([
                { icon: Eye, title: "Identify Violations", desc: "Detect encroachments, unauthorized constructions, and boundary deviations through automated satellite comparison.", borderColor: "#FF605C", tag: "Detection" },
                { icon: TrendingDown, title: "Reduce Inspections", desc: "Prioritize physical inspections only for high-risk plots, reducing survey costs by ~40%.", borderColor: "#00FF87", tag: "Efficiency" },
                { icon: BarChart3, title: "Track Compliance", desc: "Monitor compliance rates across regions with structured dashboards and exportable reports.", borderColor: "#60EFFF", tag: "Analytics" },
                { icon: AlertTriangle, title: "Manage Grievances", desc: "File complaints linked to specific plots with full lifecycle tracking from submission to resolution.", borderColor: "#FFBD44", tag: "Workflow" },
              ] as const).map((item, i) => (
                <GlassCard key={i} className="!border-l-2" style={{ borderLeftColor: item.borderColor } as React.CSSProperties}>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-landing-surface-2">
                      <item.icon className="h-[18px] w-[18px] text-landing-text-muted" />
                    </div>
                    <span className="text-[8px] font-mono font-bold uppercase tracking-[0.2em] text-landing-text-dim">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-[14px] font-bold font-grotesk text-landing-text">{item.title}</h3>
                  <p className="mt-2 text-xs leading-[1.7] text-landing-text-muted" style={{ fontFamily: "'Inter', sans-serif" }}>{item.desc}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* ─────────────── CREDENTIALS ─────────────── */}
      <Reveal className="py-28 lg:py-40 relative border-t border-landing-border/20">
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1))" }} />
              <span className="text-[9px] font-mono font-bold uppercase tracking-[0.25em] text-landing-text-dim">
                04 — System Credentials
              </span>
              <div className="h-px w-10" style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.1), transparent)" }} />
            </div>
            <h2 className="font-grotesk text-display-lg text-landing-text font-extrabold tracking-tight">
              Built for{" "}
              <span className="aurora-gradient-text">Government</span>{" "}
              Scale
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {([
              { title: "Data Sources", icon: Database, items: ["Google Maps Satellite Imagery", "Sentinel-2 Multispectral Data", "Official CSIDC Allotment Records", "Revenue Dept. Cadastral Maps"] },
              { title: "Security", icon: Shield, items: ["Role-based access control (RBAC)", "Audit trail for all officer actions", "Encrypted data at rest & in transit", "Pilot-ready deployment"] },
              { title: "Compliance", icon: FileCheck, items: ["Govt. of India IT guidelines", "National Data Sharing Policy", "Geospatial standards (OGC)", "NIC infrastructure compatible"] },
            ] as const).map((col, ci) => (
              <GlassCard key={ci}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-landing-surface-2">
                    <col.icon className="h-4 w-4" style={{ color: "#00FF87" }} />
                  </div>
                  <h3 className="text-[14px] font-bold font-grotesk text-landing-text">{col.title}</h3>
                </div>
                <ul className="space-y-3.5">
                  {col.items.map((item, ii) => (
                    <li key={ii} className="flex items-start gap-3 text-xs text-landing-text-muted leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" style={{ color: "rgba(0,255,135,0.5)" }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ─────────────── CTA — GLASS CARD WITH AURORA GLOW ─────────────── */}
      <Reveal className="py-24 lg:py-36 relative border-t border-landing-border/20 overflow-hidden">
        <GlassOrb size={500} top="-30%" left="25%" color="green" />
        <GlassOrb size={350} top="30%" left="75%" color="cyan" delay={2} />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
          <div className="glass-card-strong rounded-[2rem] p-12 lg:p-20 text-center relative overflow-hidden">
            {/* Aurora edge */}
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 15%, #00FF87, #60EFFF, transparent 85%)" }} />
            <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 25%, rgba(0,255,135,0.15), transparent 75%)" }} />

            <h2 className="font-grotesk text-display-lg text-landing-text font-extrabold tracking-tight">
              Ready to <span className="aurora-gradient-text">Access</span> the System?
            </h2>
            <p className="mt-5 text-sm text-landing-text-muted max-w-lg mx-auto leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              Authorized government officers can log in to access the compliance dashboard,
              violation register, and spatial analysis tools.
            </p>
            <Link
              to="/auth"
              className="aurora-glow mt-10 inline-flex items-center gap-3 aurora-gradient-animated rounded-3xl px-10 py-5 text-[13px] font-bold text-landing-base font-grotesk tracking-[0.02em] transition-all duration-300 active:scale-[0.96]"
            >
              Access Monitoring Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Reveal>

      {/* ─────────────── FOOTER ─────────────── */}
      <footer className="border-t border-landing-border/20 py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-landing-surface-2 border border-landing-border">
                  <Shield className="h-3.5 w-3.5" style={{ color: "#00FF87" }} />
                </div>
                <span className="text-sm font-bold text-landing-text font-grotesk tracking-tight">
                  CSIDC Monitor
                </span>
              </div>
              <p className="text-xs text-landing-text-muted leading-relaxed max-w-[440px]" style={{ fontFamily: "'Inter', sans-serif" }}>
                An initiative of the Chhattisgarh State Industrial Development Corporation
                for automated land-use monitoring and compliance enforcement.
              </p>
            </div>
            <div className="sm:text-right space-y-2">
              <p className="text-[11px] text-landing-text-muted font-mono">v1.0.0 · Pilot</p>
              <p className="text-[10px] text-landing-text-dim" style={{ fontFamily: "'Inter', sans-serif" }}>
                IT Cell, CSIDC Raipur
              </p>
              <p className="text-[10px] text-landing-text-dim/50" style={{ fontFamily: "'Inter', sans-serif" }}>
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
