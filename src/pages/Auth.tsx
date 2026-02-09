import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate, Link } from "react-router-dom";
import { Shield, Eye, EyeOff, LogIn, UserPlus, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const Auth = () => {
  const { session, loading } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { signIn, signUp } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground text-sm">Loading...</div>
      </div>
    );
  }

  if (session) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      if (mode === "login") {
        const { error } = await signIn(email, password);
        if (error) setError(error.message);
      } else {
        if (!fullName.trim()) {
          setError("Full name is required");
          setSubmitting(false);
          return;
        }
        const { error } = await signUp(email, password, fullName);
        if (error) {
          setError(error.message);
        } else {
          setSuccess("Account created! Please check your email for verification.");
        }
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    }
    setSubmitting(false);
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-[480px] flex-col justify-between bg-sidebar p-10">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sidebar-accent border border-sidebar-border">
              <Shield className="h-6 w-6 text-sidebar-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-sidebar-primary tracking-tight">CSIDC Monitor</h1>
              <p className="text-2xs text-sidebar-foreground/40 uppercase tracking-[0.16em]">
                Land Compliance System
              </p>
            </div>
          </div>

          <div className="space-y-4 mt-16">
            <h2 className="text-2xl font-bold text-sidebar-primary leading-tight">
              Automated Industrial<br />Land Monitoring System
            </h2>
            <p className="text-sm text-sidebar-foreground/50 leading-relaxed max-w-[360px]">
              Government-grade satellite monitoring platform for tracking compliance of industrial land allotments across Chhattisgarh.
            </p>
          </div>

          <div className="space-y-3 mt-8">
            <FeatureItem text="Real-time satellite imagery analysis" />
            <FeatureItem text="Automated encroachment detection" />
            <FeatureItem text="Violation tracking & compliance reports" />
            <FeatureItem text="Role-based access for government officers" />
          </div>
        </div>

        <div className="space-y-3">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-sidebar-foreground/40 hover:text-sidebar-foreground/70 transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
          <p className="text-2xs text-sidebar-foreground/25">
            © 2025 CSIDC · Chhattisgarh State Industrial Development Corporation
          </p>
          <p className="text-2xs text-sidebar-foreground/15">
            Powered by satellite data from Google Maps & Sentinel-2
          </p>
        </div>
      </div>

      {/* Right login form */}
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="w-full max-w-[400px] space-y-8">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-4">
            <Link to="/" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
          </div>
          <div className="lg:hidden flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Shield className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-foreground">CSIDC Monitor</h1>
              <p className="text-2xs text-muted-foreground">Land Compliance System</p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-foreground tracking-tight">
              {mode === "login" ? "Sign in to your account" : "Create new account"}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {mode === "login"
                ? "Access the monitoring dashboard with your credentials"
                : "Register as a new officer to access the system"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="e.g. Sh. Ramesh Kumar"
                  className="w-full h-10 rounded-lg border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring/30"
                  required
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="officer@csidc.cg.gov.in"
                className="w-full h-10 rounded-lg border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring/30"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-10 rounded-lg border bg-card px-3 pr-10 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring/30"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-lg border border-status-violation/15 bg-status-violation-bg px-3 py-2.5">
                <p className="text-xs text-status-violation font-medium">{error}</p>
              </div>
            )}

            {success && (
              <div className="rounded-lg border border-status-compliant/15 bg-status-compliant-bg px-3 py-2.5">
                <p className="text-xs text-status-compliant font-medium">{success}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 h-10 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-50 transition-colors"
            >
              {submitting ? (
                <span className="animate-pulse">Processing...</span>
              ) : mode === "login" ? (
                <>
                  <LogIn className="h-4 w-4" />
                  Sign In
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4" />
                  Create Account
                </>
              )}
            </button>
          </form>

          <div className="text-center">
            <button
              onClick={() => {
                setMode(mode === "login" ? "signup" : "login");
                setError("");
                setSuccess("");
              }}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {mode === "login"
                ? "Don't have an account? Create one"
                : "Already have an account? Sign in"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureItem = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3">
    <div className="h-1.5 w-1.5 rounded-full bg-status-compliant flex-shrink-0" />
    <span className="text-sm text-sidebar-foreground/60">{text}</span>
  </div>
);

export default Auth;
