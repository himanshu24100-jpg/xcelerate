import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "default" | "compliant" | "warning" | "violation";
}

const variantConfig = {
  default: {
    border: "border-border",
    iconBg: "bg-secondary",
    iconColor: "text-muted-foreground",
    valueSuffix: "",
  },
  compliant: {
    border: "border-l-[3px] border-l-status-compliant border-t-border border-r-border border-b-border",
    iconBg: "bg-status-compliant-bg",
    iconColor: "text-status-compliant",
    valueSuffix: "",
  },
  warning: {
    border: "border-l-[3px] border-l-status-warning border-t-border border-r-border border-b-border",
    iconBg: "bg-status-warning-bg",
    iconColor: "text-status-warning",
    valueSuffix: "",
  },
  violation: {
    border: "border-l-[3px] border-l-status-violation border-t-border border-r-border border-b-border",
    iconBg: "bg-status-violation-bg",
    iconColor: "text-status-violation",
    valueSuffix: "",
  },
};

export const StatsCard = ({ title, value, subtitle, icon: Icon, variant = "default" }: StatsCardProps) => {
  const config = variantConfig[variant];

  return (
    <div className={cn(
      "group rounded-lg border bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover animate-fade-in",
      config.border
    )}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground leading-tight">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-card-foreground tabular-nums">
            {value}
          </p>
          {subtitle && (
            <p className="mt-1 text-[11px] text-muted-foreground leading-snug">{subtitle}</p>
          )}
        </div>
        <div className={cn(
          "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg transition-colors",
          config.iconBg, config.iconColor
        )}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
};
