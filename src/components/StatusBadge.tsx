import { cn } from "@/lib/utils";
import { ShieldCheck, AlertTriangle, ShieldAlert } from "lucide-react";

type PlotStatus = "compliant" | "warning" | "violation";

const config: Record<PlotStatus, { label: string; icon: typeof ShieldCheck; className: string }> = {
  compliant: {
    label: "Compliant",
    icon: ShieldCheck,
    className: "bg-status-compliant-bg text-status-compliant border border-status-compliant/15",
  },
  warning: {
    label: "Warning",
    icon: AlertTriangle,
    className: "bg-status-warning-bg text-status-warning border border-status-warning/15",
  },
  violation: {
    label: "Violation",
    icon: ShieldAlert,
    className: "bg-status-violation-bg text-status-violation border border-status-violation/15",
  },
};

export const StatusBadge = ({ status, size = "sm" }: { status: PlotStatus; size?: "sm" | "lg" }) => {
  const c = config[status];
  const Icon = c.icon;
  return (
    <span className={cn(
      "inline-flex items-center gap-1 rounded-md font-semibold whitespace-nowrap",
      size === "sm" ? "px-2 py-0.5 text-2xs tracking-[0.08em] uppercase" : "px-2.5 py-1 text-xs",
      c.className
    )}>
      <Icon className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      {c.label}
    </span>
  );
};
