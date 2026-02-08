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
    border: "",
    iconWrap: "bg-secondary text-muted-foreground",
    accent: "",
  },
  compliant: {
    border: "border-l-[3px] border-l-status-compliant",
    iconWrap: "bg-status-compliant-bg text-status-compliant",
    accent: "text-status-compliant",
  },
  warning: {
    border: "border-l-[3px] border-l-status-warning",
    iconWrap: "bg-status-warning-bg text-status-warning",
    accent: "text-status-warning",
  },
  violation: {
    border: "border-l-[3px] border-l-status-violation",
    iconWrap: "bg-status-violation-bg text-status-violation",
    accent: "text-status-violation",
  },
};

export const StatsCard = ({ title, value, subtitle, icon: Icon, variant = "default" }: StatsCardProps) => {
  const config = variantConfig[variant];

  return (
    <div className={cn(
      "group rounded-lg border bg-card p-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover",
      config.border
    )}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-2xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            {title}
          </p>
          <p className={cn(
            "text-2xl font-bold tracking-tight tabular-nums",
            config.accent || "text-card-foreground"
          )}>
            {value}
          </p>
          {subtitle && (
            <p className="text-2xs text-muted-foreground/70 leading-snug">{subtitle}</p>
          )}
        </div>
        <div className={cn(
          "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg",
          config.iconWrap
        )}>
          <Icon className="h-[18px] w-[18px]" />
        </div>
      </div>
    </div>
  );
};