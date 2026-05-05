import { cn } from "@/lib/utils";

type SignalState = "red" | "yellow" | "green";

interface TrafficSignalProps {
  state: SignalState;
  size?: "sm" | "md" | "lg";
  direction?: "vertical" | "horizontal";
  className?: string;
}

const sizeClasses = {
  sm: "w-3 h-3",
  md: "w-4 h-4",
  lg: "w-6 h-6",
};

const containerClasses = {
  vertical: "flex-col",
  horizontal: "flex-row",
};

export const TrafficSignal = ({
  state,
  size = "md",
  direction = "vertical",
  className,
}: TrafficSignalProps) => {
  return (
    <div
      className={cn(
        "flex gap-1.5 p-2 bg-secondary/50 rounded-lg border border-border/50",
        containerClasses[direction],
        className
      )}
    >
      <div
        className={cn(
          "signal-light",
          sizeClasses[size],
          state === "red" ? "active-red animate-signal-change" : "inactive"
        )}
      />
      <div
        className={cn(
          "signal-light",
          sizeClasses[size],
          state === "yellow" ? "active-yellow animate-signal-change" : "inactive"
        )}
      />
      <div
        className={cn(
          "signal-light",
          sizeClasses[size],
          state === "green" ? "active-green animate-signal-change" : "inactive"
        )}
      />
    </div>
  );
};
