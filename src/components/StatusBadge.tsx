import { PlotStatus } from "@/data/types";
import { cn } from "@/lib/utils";
import { ShieldCheck, AlertTriangle, ShieldAlert } from "lucide-react";

const config: Record<PlotStatus, { label: string; icon: typeof ShieldCheck; className: string }> = {
  compliant: {
    label: "Compliant",
    icon: ShieldCheck,
    className: "bg-status-compliant-bg text-status-compliant",
  },
  warning: {
    label: "Warning",
    icon: AlertTriangle,
    className: "bg-status-warning-bg text-status-warning",
  },
  violation: {
    label: "Violation",
    icon: ShieldAlert,
    className: "bg-status-violation-bg text-status-violation",
  },
};

export const StatusBadge = ({ status, size = "sm" }: { status: PlotStatus; size?: "sm" | "lg" }) => {
  const c = config[status];
  const Icon = c.icon;
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full font-medium",
      size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm",
      c.className
    )}>
      <Icon className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />
      {c.label}
    </span>
  );
};
