import { cn } from "@/lib/utils";
import { Activity, Cpu, Database, Wifi } from "lucide-react";

interface StatusItem {
  label: string;
  value: string;
  icon: React.ElementType;
  status: "online" | "warning" | "offline";
}

const statusItems: StatusItem[] = [
  {
    label: "AI Engine",
    value: "Active",
    icon: Cpu,
    status: "online",
  },
  {
    label: "Sensor Network",
    value: "142/144 Online",
    icon: Wifi,
    status: "warning",
  },
  {
    label: "Database",
    value: "Synced",
    icon: Database,
    status: "online",
  },
  {
    label: "Traffic API",
    value: "Healthy",
    icon: Activity,
    status: "online",
  },
];

const statusColors = {
  online: "bg-signal-green",
  warning: "bg-signal-yellow",
  offline: "bg-signal-red",
};

export const SystemStatus = () => {
  return (
    <div className="card-glow p-6 rounded-xl bg-card border-2 border-border/50 hover:border-primary/30 transition-all duration-300">
      <h2 className="text-xl font-display font-semibold text-foreground mb-4">
        System Status
      </h2>

      <div className="space-y-3">
        {statusItems.map((item, index) => (
          <div
            key={item.label}
            className={cn(
              "flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/30",
              "animate-fade-in"
            )}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-secondary">
                <item.icon className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">
                {item.label}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{item.value}</span>
              <div
                className={cn(
                  "w-2 h-2 rounded-full",
                  statusColors[item.status],
                  item.status === "online" && "animate-pulse-slow"
                )}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
