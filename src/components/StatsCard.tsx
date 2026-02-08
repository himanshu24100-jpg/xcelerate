import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "default" | "compliant" | "warning" | "violation";
}

const variantStyles = {
  default: "border-border",
  compliant: "border-l-4 border-l-status-compliant border-t-border border-r-border border-b-border",
  warning: "border-l-4 border-l-status-warning border-t-border border-r-border border-b-border",
  violation: "border-l-4 border-l-status-violation border-t-border border-r-border border-b-border",
};

const iconVariant = {
  default: "text-muted-foreground",
  compliant: "text-status-compliant",
  warning: "text-status-warning",
  violation: "text-status-violation",
};

export const StatsCard = ({ title, value, subtitle, icon: Icon, variant = "default" }: StatsCardProps) => {
  return (
    <div className={cn(
      "rounded-lg border bg-card p-5 animate-fade-in",
      variantStyles[variant]
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-card-foreground">{value}</p>
          {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        <div className={cn("rounded-md bg-secondary p-2", iconVariant[variant])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
};
