import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  accentColor?: "primary" | "green" | "yellow" | "red";
}

const accentStyles = {
  primary: "border-primary/30 hover:border-primary/50",
  green: "border-signal-green/30 hover:border-signal-green/50",
  yellow: "border-signal-yellow/30 hover:border-signal-yellow/50",
  red: "border-signal-red/30 hover:border-signal-red/50",
};

const iconBgStyles = {
  primary: "bg-primary/10 text-primary",
  green: "bg-signal-green/10 text-signal-green",
  yellow: "bg-signal-yellow/10 text-signal-yellow",
  red: "bg-signal-red/10 text-signal-red",
};

export const MetricCard = ({
  title,
  value,
  unit,
  icon: Icon,
  trend,
  className,
  accentColor = "primary",
}: MetricCardProps) => {
  return (
    <div
      className={cn(
        "card-glow p-6 rounded-xl bg-card border-2 transition-all duration-300",
        accentStyles[accentColor],
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            {title}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-bold text-foreground">
              {value}
            </span>
            {unit && (
              <span className="text-sm text-muted-foreground">{unit}</span>
            )}
          </div>
          {trend && (
            <div
              className={cn(
                "flex items-center gap-1 text-sm font-medium",
                trend.isPositive ? "text-signal-green" : "text-signal-red"
              )}
            >
              <span>{trend.isPositive ? "↑" : "↓"}</span>
              <span>{Math.abs(trend.value)}%</span>
              <span className="text-muted-foreground font-normal">vs last hour</span>
            </div>
          )}
        </div>
        <div className={cn("p-3 rounded-lg", iconBgStyles[accentColor])}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};
