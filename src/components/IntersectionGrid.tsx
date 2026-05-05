import { useState, useEffect } from "react";
import { TrafficSignal } from "./TrafficSignal";
import { cn } from "@/lib/utils";
import { Car } from "lucide-react";

type SignalState = "red" | "yellow" | "green";

interface Intersection {
  id: string;
  name: string;
  north: SignalState;
  south: SignalState;
  east: SignalState;
  west: SignalState;
  vehicleCount: number;
  waitTime: number;
  isAdaptive: boolean;
}

const generateIntersections = (): Intersection[] => {
  const names = [
    "Main & 1st",
    "Oak & 2nd",
    "Park & 3rd",
    "Center & 4th",
    "Elm & 5th",
    "River & 6th",
  ];

  return names.map((name, index) => {
    const isNorthSouthGreen = Math.random() > 0.5;
    return {
      id: `intersection-${index}`,
      name,
      north: isNorthSouthGreen ? "green" : "red",
      south: isNorthSouthGreen ? "green" : "red",
      east: isNorthSouthGreen ? "red" : "green",
      west: isNorthSouthGreen ? "red" : "green",
      vehicleCount: Math.floor(Math.random() * 30) + 5,
      waitTime: Math.floor(Math.random() * 45) + 10,
      isAdaptive: Math.random() > 0.3,
    };
  });
};

export const IntersectionGrid = () => {
  const [intersections, setIntersections] = useState<Intersection[]>(
    generateIntersections()
  );
  const [selectedIntersection, setSelectedIntersection] =
    useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIntersections((prev) =>
        prev.map((intersection) => {
          // Simulate signal changes
          if (Math.random() > 0.7) {
            const cycle: SignalState[] = ["green", "yellow", "red"];
            const currentNorthIndex = cycle.indexOf(intersection.north);
            const nextNorthState = cycle[(currentNorthIndex + 1) % 3];
            const nextEastState =
              nextNorthState === "green"
                ? "red"
                : nextNorthState === "red"
                ? "green"
                : "yellow";

            return {
              ...intersection,
              north: nextNorthState,
              south: nextNorthState,
              east: nextEastState,
              west: nextEastState,
              vehicleCount: Math.max(
                0,
                intersection.vehicleCount + Math.floor(Math.random() * 10) - 5
              ),
              waitTime: Math.max(
                5,
                intersection.waitTime + Math.floor(Math.random() * 10) - 5
              ),
            };
          }
          return intersection;
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-display font-semibold text-foreground">
          Live Intersections
        </h2>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-signal-green animate-pulse-slow" />
            <span className="text-muted-foreground">Adaptive</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-muted" />
            <span className="text-muted-foreground">Fixed</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {intersections.map((intersection, index) => (
          <div
            key={intersection.id}
            onClick={() =>
              setSelectedIntersection(
                selectedIntersection === intersection.id
                  ? null
                  : intersection.id
              )
            }
            className={cn(
              "card-glow p-4 rounded-xl bg-card border-2 cursor-pointer transition-all duration-300",
              selectedIntersection === intersection.id
                ? "border-primary glow-primary"
                : "border-border/50 hover:border-primary/30",
              "animate-fade-in"
            )}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-semibold text-foreground">
                  {intersection.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <div
                    className={cn(
                      "w-2 h-2 rounded-full",
                      intersection.isAdaptive
                        ? "bg-signal-green animate-pulse-slow"
                        : "bg-muted"
                    )}
                  />
                  <span className="text-xs text-muted-foreground">
                    {intersection.isAdaptive ? "AI Adaptive" : "Fixed Timing"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Car className="w-4 h-4" />
                <span className="text-sm font-medium">
                  {intersection.vehicleCount}
                </span>
              </div>
            </div>

            {/* Intersection Visualization */}
            <div className="relative w-full aspect-square max-w-[140px] mx-auto">
              {/* Roads */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-8 bg-secondary/30 rounded" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-full bg-secondary/30 rounded" />
              </div>

              {/* Center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-secondary/50 rounded border border-border/50" />

              {/* Signals */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1">
                <TrafficSignal state={intersection.north} size="sm" />
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1">
                <TrafficSignal state={intersection.south} size="sm" />
              </div>
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1">
                <TrafficSignal
                  state={intersection.west}
                  size="sm"
                  direction="horizontal"
                />
              </div>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1">
                <TrafficSignal
                  state={intersection.east}
                  size="sm"
                  direction="horizontal"
                />
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border/30 flex justify-between text-sm">
              <span className="text-muted-foreground">Avg. Wait</span>
              <span className="font-medium text-foreground">
                {intersection.waitTime}s
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
